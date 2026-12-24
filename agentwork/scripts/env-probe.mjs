#!/usr/bin/env node
/**
 * agentwork env-probe — Zero-dependency, strictly read-only environment probe.
 *
 * Inspects a target repository and local host for abstract agentwork capability
 * slots (spec, code-intel, memory, external router, generic CLIs) without
 * modifying any files, probing undocumented services, or reading credentials.
 *
 * Usage:
 *   node scripts/env-probe.mjs [--cwd <dir>] [--json]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

function parseArgs(argv) {
  const opts = { cwd: process.cwd(), json: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--json') {
      opts.json = true;
    } else if (arg === '-h' || arg === '--help') {
      opts.help = true;
    } else if (arg === '--cwd') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        throw new Error('Missing value for --cwd');
      }
      opts.cwd = next;
      i += 1;
    } else if (arg.startsWith('--cwd=')) {
      opts.cwd = arg.slice('--cwd='.length);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
}

function safeStat(targetPath) {
  try {
    return fs.statSync(targetPath);
  } catch {
    return null;
  }
}

function isDir(targetPath) {
  const st = safeStat(targetPath);
  return Boolean(st && st.isDirectory());
}

function isFile(targetPath) {
  const st = safeStat(targetPath);
  return Boolean(st && st.isFile());
}

function shortenHome(fullPath) {
  if (!fullPath) return fullPath;
  const home = os.homedir();
  const normalizedFull = path.resolve(fullPath);
  const normalizedHome = path.resolve(home);
  if (
    process.platform === 'win32'
      ? normalizedFull.toLowerCase().startsWith(normalizedHome.toLowerCase() + path.sep)
      : normalizedFull.startsWith(normalizedHome + path.sep)
  ) {
    return '~' + normalizedFull.slice(normalizedHome.length).replaceAll('\\', '/');
  }
  return normalizedFull;
}

function findCliOnPath(name) {
  const pathEnv = process.env.PATH || process.env.Path || '';
  if (!pathEnv) return null;
  const dirs = pathEnv.split(path.delimiter).filter(Boolean);
  // On Windows, prefer runnable executables (.exe/.cmd/.bat) and skip .ps1
  // so callers are not tripped by PowerShell execution policy.
  const exts = process.platform === 'win32' ? ['.exe', '.cmd', '.bat'] : [''];

  for (const dir of dirs) {
    for (const ext of exts) {
      const candidate = path.join(dir, name + ext);
      try {
        const st = fs.statSync(candidate);
        if (!st.isFile()) continue;
        if (process.platform !== 'win32') {
          fs.accessSync(candidate, fs.constants.X_OK);
        }
        return candidate;
      } catch {
        // continue
      }
    }
  }
  return null;
}

function normalizeForCompare(p) {
  const resolved = path.resolve(p);
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
}

function samePath(a, b) {
  return normalizeForCompare(a) === normalizeForCompare(b);
}

function probeGit(cwd, gitBin) {
  if (!gitBin) {
    return { isRepo: false, repoRoot: null, branch: null, dirty: 0 };
  }
  try {
    const inside = execFileSync(gitBin, ['-C', cwd, 'rev-parse', '--is-inside-work-tree'], {
      encoding: 'utf8',
      timeout: 2500,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (inside !== 'true') {
      return { isRepo: false, repoRoot: null, branch: null, dirty: 0 };
    }
    let repoRoot = cwd;
    try {
      const top = execFileSync(gitBin, ['-C', cwd, 'rev-parse', '--show-toplevel'], {
        encoding: 'utf8',
        timeout: 2500,
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
      if (top) {
        repoRoot = path.resolve(top);
      }
    } catch {
      repoRoot = cwd;
    }
    let branch = null;
    try {
      branch = execFileSync(gitBin, ['-C', cwd, 'rev-parse', '--abbrev-ref', 'HEAD'], {
        encoding: 'utf8',
        timeout: 2500,
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
    } catch {
      branch = 'HEAD';
    }
    let dirty = 0;
    try {
      const porcelain = execFileSync(gitBin, ['-C', cwd, 'status', '--porcelain'], {
        encoding: 'utf8',
        timeout: 3000,
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      dirty = porcelain
        .split(/\r?\n/)
        .filter((line) => line.trim().length > 0).length;
    } catch {
      dirty = 0;
    }
    return { isRepo: true, repoRoot, branch, dirty };
  } catch {
    return { isRepo: false, repoRoot: null, branch: null, dirty: 0 };
  }
}

function probeDocs(baseRoot, cwd) {
  const candidates = ['AGENTS.md', 'CLAUDE.md', 'DESIGN.md', 'PRODUCT.md', 'components.json'];
  const found = [];
  const seen = new Set();

  for (const file of candidates) {
    const full = path.join(baseRoot, file);
    if (isFile(full)) {
      const key = normalizeForCompare(full);
      if (!seen.has(key)) {
        seen.add(key);
        found.push(file);
      }
    }
  }

  if (!samePath(baseRoot, cwd)) {
    const relSub = path.relative(baseRoot, cwd).replaceAll('\\', '/');
    for (const file of candidates) {
      const full = path.join(cwd, file);
      if (isFile(full)) {
        const key = normalizeForCompare(full);
        if (!seen.has(key)) {
          seen.add(key);
          found.push(relSub && !relSub.startsWith('..') ? `${relSub}/${file}` : file);
        }
      }
    }
  }

  return found;
}

function probeBrokenOpenspecLinksInRoot(searchRoot, displayPrefix, seenKeys, broken) {
  const skillRoots = [
    path.join('.claude', 'skills'),
    path.join('.agents', 'skills'),
  ];

  for (const relRoot of skillRoots) {
    const absRoot = path.join(searchRoot, relRoot);
    if (!isDir(absRoot)) continue;
    let entries = [];
    try {
      entries = fs.readdirSync(absRoot);
    } catch {
      continue;
    }
    const dirLabel = displayPrefix
      ? `${displayPrefix}/${relRoot.replaceAll('\\', '/')}`
      : relRoot.replaceAll('\\', '/');

    for (const entry of entries) {
      if (!entry.startsWith('openspec-')) continue;
      const full = path.join(absRoot, entry);
      const key = normalizeForCompare(full);
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      let isSym = false;
      try {
        isSym = fs.lstatSync(full).isSymbolicLink();
      } catch (err) {
        broken.push({
          dir: dirLabel,
          name: entry,
          code: err?.code || 'LSTAT_ERR',
          isSymbolicLink: false,
        });
        continue;
      }
      try {
        const st = fs.statSync(full);
        if (!st.isDirectory()) {
          broken.push({
            dir: dirLabel,
            name: entry,
            code: 'NOT_DIR',
            isSymbolicLink: isSym,
          });
          continue;
        }
        fs.readdirSync(full);
      } catch (err) {
        broken.push({
          dir: dirLabel,
          name: entry,
          code: err?.code || 'STAT_ERR',
          isSymbolicLink: isSym,
        });
      }
    }
  }
}

function probeBrokenOpenspecLinks(baseRoot, cwd) {
  const broken = [];
  const seenKeys = new Set();
  probeBrokenOpenspecLinksInRoot(baseRoot, '', seenKeys, broken);
  if (!samePath(baseRoot, cwd)) {
    const relSub = path.relative(baseRoot, cwd).replaceAll('\\', '/');
    const prefix = relSub && !relSub.startsWith('..') ? relSub : '';
    probeBrokenOpenspecLinksInRoot(cwd, prefix, seenKeys, broken);
  }
  return broken;
}

function probeSpec(baseRoot, cwd, warnings) {
  const openspecDir = path.join(baseRoot, 'openspec');
  const hasDir = isDir(openspecDir);
  const hasConfig = isFile(path.join(openspecDir, 'config.yaml'));
  const hasSpecs = isDir(path.join(openspecDir, 'specs'));
  const changesDir = path.join(openspecDir, 'changes');

  let activeChanges = 0;
  if (isDir(changesDir)) {
    try {
      const entries = fs.readdirSync(changesDir, { withFileTypes: true });
      activeChanges = entries.filter(
        (d) => d.isDirectory() && d.name !== 'archive' && !d.name.startsWith('.')
      ).length;
    } catch {
      activeChanges = 0;
    }
  }

  const brokenLinks = probeBrokenOpenspecLinks(baseRoot, cwd);
  if (brokenLinks.length > 0) {
    const byDir = new Map();
    for (const item of brokenLinks) {
      if (!byDir.has(item.dir)) byDir.set(item.dir, []);
      byDir.get(item.dir).push(`${item.name}(${item.code})`);
    }
    for (const [dir, items] of byDir.entries()) {
      const hasAgentsAlternative = isDir(path.join(baseRoot, '.agents', 'skills'));
      const hint = hasAgentsAlternative && dir.endsWith('.claude/skills')
        ? ' -> prefer .agents/skills/openspec-* or rebuild Windows junctions'
        : ' -> repair broken directory links';
      warnings.push(
        `${dir} has ${items.length} unreadable openspec-* link(s): ${items.join(', ')}${hint}`
      );
    }
  }

  return {
    mode: hasDir || hasConfig ? 'openspec' : 'lightweight-contract',
    hasDir,
    hasConfig,
    hasSpecs,
    activeChanges,
    brokenLinks,
  };
}

function isHomeDir(targetPath) {
  return samePath(targetPath, os.homedir());
}

function probeCodeIntel(baseRoot) {
  const markers = [];
  const inHome = isHomeDir(baseRoot);
  // Avoid misreporting user-level global dotfiles (~/.codegraph, ~/.trail, ~/.serena)
  // as repository-level code intelligence indexes when baseRoot is the user's home dir.
  if (isDir(path.join(baseRoot, '.codegraph')) && (!inHome || isFile(path.join(baseRoot, '.codegraph', 'codegraph.db')))) {
    markers.push('.codegraph');
  }
  if (
    isDir(path.join(baseRoot, '.trail')) &&
    (!inHome || isFile(path.join(baseRoot, '.trail', 'workspace.json')) || isDir(path.join(baseRoot, '.trail', 'learnings')))
  ) {
    markers.push('.trail');
  }
  if (isDir(path.join(baseRoot, '.serena')) && (!inHome || isFile(path.join(baseRoot, '.serena', 'project.yml')))) {
    markers.push('.serena');
  }
  return markers;
}

function probeMemory(baseRoot, cwd) {
  const markers = [];
  const seen = new Set();
  const add = (label, fullPath) => {
    const key = normalizeForCompare(fullPath);
    if (!seen.has(key)) {
      seen.add(key);
      markers.push(label);
    }
  };

  if (isDir(path.join(baseRoot, '.agents', 'memory'))) {
    add('.agents/memory', path.join(baseRoot, '.agents', 'memory'));
  }
  if (isDir(path.join(baseRoot, '.trail', 'learnings'))) {
    add('.trail/learnings', path.join(baseRoot, '.trail', 'learnings'));
  }
  if (isDir(path.join(baseRoot, 'openspec', 'specs'))) {
    add('openspec/specs', path.join(baseRoot, 'openspec', 'specs'));
  }
  if (!samePath(baseRoot, cwd)) {
    const relSub = path.relative(baseRoot, cwd).replaceAll('\\', '/');
    const subMem = path.join(cwd, '.agents', 'memory');
    if (isDir(subMem)) {
      const label = relSub && !relSub.startsWith('..') ? `${relSub}/.agents/memory` : '.agents/memory';
      add(label, subMem);
    }
  }
  return markers;
}

function probeRouter() {
  const candidates = [];
  if (process.env.AGENTWORK_ROUTER) {
    candidates.push(path.resolve(process.env.AGENTWORK_ROUTER));
  }
  candidates.push(
    path.join(os.homedir(), '.agents', 'scripts', 'skill-catalog', 'skill-catalog.mjs')
  );
  for (const candidate of candidates) {
    if (isFile(candidate)) {
      return { present: true, path: candidate };
    }
  }
  return { present: false, path: null };
}

function formatText(report) {
  const lines = [];
  const repoSuffix =
    report.git.isRepo && report.git.repoRoot && !samePath(report.git.repoRoot, report.cwd)
      ? ` (repo=${report.git.repoRoot})`
      : '';
  lines.push(`[agentwork env-probe] cwd=${report.cwd}${repoSuffix}`);
  lines.push(
    report.git.isRepo
      ? `git: yes (branch=${report.git.branch}, dirty=${report.git.dirty})`
      : 'git: no'
  );
  lines.push(`docs: ${report.docs.length > 0 ? report.docs.join(', ') : 'none'}`);

  if (report.spec.mode === 'openspec') {
    const details = [];
    if (report.spec.hasConfig) details.push('config.yaml');
    if (report.spec.hasSpecs) details.push('specs');
    details.push(`active-changes=${report.spec.activeChanges}`);
    lines.push(`spec: openspec (${details.join(', ')})`);
  } else {
    lines.push('spec: lightweight-contract (no openspec/)');
  }

  lines.push(
    `code-intel: ${report.codeIntel.length > 0 ? report.codeIntel.join(', ') : 'none'}`
  );
  lines.push(`memory: ${report.memory.length > 0 ? report.memory.join(', ') : 'none'}`);
  lines.push(
    `router: ${report.router.present ? shortenHome(report.router.path) : 'none (fallback to host skill list)'}`
  );

  const cliNames = Object.entries(report.clis)
    .filter(([, present]) => present)
    .map(([name]) => name);
  lines.push(`clis: ${cliNames.length > 0 ? cliNames.join(', ') : 'none'}`);

  for (const warn of report.warnings) {
    lines.push(`warn: ${warn}`);
  }
  return lines.join('\n');
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`[env-probe] ${err.message}`);
    process.exit(2);
  }

  if (opts.help) {
    console.log('Usage: node <agentwork-dir>/scripts/env-probe.mjs [--cwd <dir>] [--json]');
    process.exit(0);
  }

  const cwd = path.resolve(opts.cwd);
  if (!isDir(cwd)) {
    console.error(`[env-probe] Not a directory: ${cwd}`);
    process.exit(1);
  }

  const gitBin = findCliOnPath('git');
  const openspecBin = findCliOnPath('openspec');
  const ocrBin = findCliOnPath('ocr');

  const warnings = [];
  const git = probeGit(cwd, gitBin);
  const baseRoot = git.isRepo && git.repoRoot ? git.repoRoot : cwd;

  const report = {
    cwd,
    git,
    docs: probeDocs(baseRoot, cwd),
    spec: probeSpec(baseRoot, cwd, warnings),
    codeIntel: probeCodeIntel(baseRoot),
    memory: probeMemory(baseRoot, cwd),
    router: probeRouter(),
    clis: {
      git: Boolean(gitBin),
      openspec: Boolean(openspecBin),
      ocr: Boolean(ocrBin),
    },
    warnings,
  };

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(formatText(report));
  }
}

main();
