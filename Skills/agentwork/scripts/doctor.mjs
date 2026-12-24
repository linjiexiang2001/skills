#!/usr/bin/env node
/**
 * agentwork doctor — Zero-dependency open-source purity, integrity & local health auditor.
 *
 * Default mode audits the agentwork skill package for open-source readiness:
 *   1. Structure, UTF-8 (no BOM), and SKILL.md YAML frontmatter completeness
 *   2. Zero broken internal Markdown relative links
 *   3. Open-source purity redline scan across all .md files and scripts/env-probe.mjs
 *   4. Regression test coverage (A-CK, >=89 scenarios)
 *   5. Read-only self-test of scripts/env-probe.mjs
 *
 * Optional --local flag additionally inspects local cross-host Junction / SSOT
 * reachability and optional external router / hook health (read-only).
 *
 * Usage:
 *   node scripts/doctor.mjs [--local] [--json]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const AGENTWORK_ROOT = path.resolve(__dirname, '..');

const REQUIRED_FILES = [
  'SKILL.md',
  'README.md',
  'references/1-routing-and-stages.md',
  'references/2-grill-and-approval.md',
  'references/3-capability-and-mcp.md',
  'references/4-quality-and-review.md',
  'references/5-orchestration-and-hosts.md',
  'references/skill-tests.md',
  'scripts/env-probe.mjs',
  'scripts/doctor.mjs',
];

// Public default rules intentionally omit private company/project names.
// Maintainers can add local-only rules via AGENTWORK_PURITY_EXTRA_RULES:
// a JSON array of { category, pattern, flags }.
const BASE_PURITY_RULES = [
  {
    category: 'company-or-private-project',
    regex: /@[\w.-]+\.(?:internal|corp|local)\b|\b(?:internal|private)-project\b/gi,
  },
  {
    category: 'concrete-model-or-vendor',
    regex: /\bglm53\b|\bglm-?5(?:\.\d+)?\b|\bmimo26\b|\bds-flash\b|\bhy4std\b|\bdeepseek\b|\bclaude\b|\bcodex\b|\bgpt(?:-[\w.]+)?\b|\bkimi\b|\bgemini\b|\bsonnet\b|\bopus\b/gi,
  },
  {
    category: 'personal-date-or-dialogue-patch',
    regex: /\b202\d-\d{2}-\d{2}\b|用户指令|用户硬规则|用户明确要求/g,
  },
  {
    category: 'hardcoded-local-tool-or-path',
    regex: /\/c\/Program Files|\bgraft\b|tmp-ledger(?:\.py)?|cross-review(?:\.mjs)?|\bask-matt\b|mattpocock|\bponytail\b|impeccable|ego-browser|oil-ui-pro|oil-art-landing|oil-motion-effect/gi,
  },
];

function buildPurityRules() {
  const rules = BASE_PURITY_RULES.map((rule) => ({ ...rule }));
  const raw = process.env.AGENTWORK_PURITY_EXTRA_RULES;
  if (!raw) return rules;
  try {
    const extra = JSON.parse(raw);
    if (!Array.isArray(extra)) return rules;
    for (const item of extra) {
      if (!item || typeof item.pattern !== 'string') continue;
      try {
        rules.push({
          category: typeof item.category === 'string' ? item.category : 'private-project',
          regex: new RegExp(item.pattern, typeof item.flags === 'string' ? item.flags : 'gi'),
        });
      } catch {
        // Ignore malformed local rule entries.
      }
    }
  } catch {
    // Ignore malformed local rule JSON.
  }
  return rules;
}

function parseArgs(argv) {
  const opts = { local: false, json: false, help: false };
  for (const arg of argv) {
    if (arg === '--local') opts.local = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '-h' || arg === '--help') opts.help = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return opts;
}

function collectFiles(dir, extFilter, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, extFilter, out);
    } else if (entry.isFile() && (!extFilter || extFilter(entry.name))) {
      out.push(full);
    }
  }
  return out.sort();
}

function hasUtf8Bom(filePath) {
  const fd = fs.openSync(filePath, 'r');
  try {
    const buf = Buffer.alloc(3);
    const bytesRead = fs.readSync(fd, buf, 0, 3, 0);
    return bytesRead === 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
  } finally {
    fs.closeSync(fd);
  }
}

function normalizeForCompare(p) {
  const resolved = path.resolve(p);
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
}

function checkStructureAndBom(errors) {
  for (const rel of REQUIRED_FILES) {
    const full = path.join(AGENTWORK_ROOT, rel);
    if (!fs.existsSync(full)) {
      errors.push(`[structure] Missing required file: ${rel}`);
    }
  }
  const allFiles = collectFiles(
    AGENTWORK_ROOT,
    (name) => name.endsWith('.md') || name.endsWith('.mjs')
  );
  for (const file of allFiles) {
    if (hasUtf8Bom(file)) {
      const rel = path.relative(AGENTWORK_ROOT, file).replaceAll('\\', '/');
      errors.push(`[encoding] UTF-8 BOM detected in ${rel}`);
    }
  }
}

function checkFrontmatter(errors, warnings) {
  const skillPath = path.join(AGENTWORK_ROOT, 'SKILL.md');
  if (!fs.existsSync(skillPath)) return;
  const content = fs.readFileSync(skillPath, 'utf8');
  const lines = content.split(/\r?\n/);
  if (lines.length > 95) {
    warnings.push(`[frontmatter] SKILL.md has ${lines.length} lines (recommended <= 90)`);
  }

  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push('[frontmatter] SKILL.md is missing YAML frontmatter block');
    return;
  }
  const fm = match[1];
  const requiredPatterns = [
    { key: 'name', re: /^name:\s*agentwork\s*$/m },
    { key: 'description', re: /^description:\s*\S+/m },
    { key: 'metadata.version', re: /^\s+version:\s*["']?\d+\.\d+\.\d+["']?\s*$/m },
    { key: 'metadata.revision', re: /^\s+revision:\s*["']?[\w-]+["']?\s*$/m },
    { key: 'metadata.workflow-contract', re: /^\s+workflow-contract:\s*["']?agentwork-stages-v3["']?\s*$/m },
  ];
  for (const item of requiredPatterns) {
    if (!item.re.test(fm)) {
      errors.push(`[frontmatter] SKILL.md missing or invalid field: ${item.key}`);
    }
  }
}

function checkMarkdownLinks(mdFiles, errors) {
  let checkedCount = 0;
  for (const file of mdFiles) {
    const relFile = path.relative(AGENTWORK_ROOT, file).replaceAll('\\', '/');
    const raw = fs.readFileSync(file, 'utf8');
    // Mask fenced code blocks while preserving line numbers.
    let inFence = false;
    const lines = raw.split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx += 1) {
      const line = lines[idx];
      if (/^\s*```/.test(line)) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      // Strip inline code spans before scanning links.
      const withoutCode = line.replace(/`[^`]*`/g, '');
      const linkRe = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
      let m;
      while ((m = linkRe.exec(withoutCode)) !== null) {
        const target = m[1];
        if (
          target.startsWith('http://') ||
          target.startsWith('https://') ||
          target.startsWith('mailto:') ||
          target.startsWith('file://') ||
          target.startsWith('#')
        ) {
          continue;
        }
        const filePart = target.split('#')[0];
        if (!filePart) continue;
        checkedCount += 1;
        const resolved = path.resolve(path.dirname(file), filePart);
        if (!fs.existsSync(resolved)) {
          errors.push(`[links] Broken relative link in ${relFile}:${idx + 1} -> ${target}`);
        }
      }
    }
  }
  return checkedCount;
}

function checkOpenSourcePurity(files, errors) {
  const purityRules = buildPurityRules();
  let scannedLines = 0;
  for (const file of files) {
    const relFile = path.relative(AGENTWORK_ROOT, file).replaceAll('\\', '/');
    const isProbeScript = relFile === 'scripts/env-probe.mjs';
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx += 1) {
      scannedLines += 1;
      // In scripts/env-probe.mjs, narrowly exclude only the two standard filesystem
      // convention probe literals ('CLAUDE.md' and '.claude') required to detect repo
      // instruction files and broken .claude/skills/openspec-* symlinks, while still
      // enforcing all purity redlines (company, model, date, local tool/path leaks).
      const line = isProbeScript
        ? lines[idx].replace(/CLAUDE\.md|\.claude(?:\/skills)?/g, '')
        : lines[idx];
      for (const rule of purityRules) {
        rule.regex.lastIndex = 0;
        let m;
        while ((m = rule.regex.exec(line)) !== null) {
          errors.push(
            `[purity:${rule.category}] ${relFile}:${idx + 1} matched "${m[0]}"`
          );
        }
      }
    }
  }
  return scannedLines;
}

function checkRegressionTests(errors) {
  const testsPath = path.join(AGENTWORK_ROOT, 'references', 'skill-tests.md');
  if (!fs.existsSync(testsPath)) return 0;
  const content = fs.readFileSync(testsPath, 'utf8');
  const ids = new Set();
  for (const line of content.split(/\r?\n/)) {
    const m = line.match(/^\|\s*([A-Z]{1,2})\s*\|/);
    if (m && m[1] !== 'ID') {
      ids.add(m[1]);
    }
  }
  if (ids.size < 89) {
    errors.push(`[tests] Expected >= 89 regression scenarios (A-CK), found ${ids.size}`);
  }
  for (const reqId of ['A', 'CC', 'CD', 'CE', 'CF', 'CG', 'CH', 'CI', 'CJ', 'CK']) {
    if (!ids.has(reqId)) {
      errors.push(`[tests] Missing required scenario ID: ${reqId}`);
    }
  }
  return ids.size;
}

function checkEnvProbeSelfTest(errors) {
  const probeScript = path.join(AGENTWORK_ROOT, 'scripts', 'env-probe.mjs');
  if (!fs.existsSync(probeScript)) return;
  try {
    const rawJson = execFileSync(
      process.execPath,
      [probeScript, '--cwd', AGENTWORK_ROOT, '--json'],
      { encoding: 'utf8', timeout: 8000, windowsHide: true }
    );
    const parsed = JSON.parse(rawJson);
    const requiredKeys = ['cwd', 'git', 'docs', 'spec', 'codeIntel', 'memory', 'router', 'clis', 'warnings'];
    for (const k of requiredKeys) {
      if (!(k in parsed)) {
        errors.push(`[env-probe] JSON output missing key: ${k}`);
      }
    }
    const rawText = execFileSync(
      process.execPath,
      [probeScript, '--cwd', AGENTWORK_ROOT],
      { encoding: 'utf8', timeout: 8000, windowsHide: true }
    ).trim();
    if (!rawText || rawText.length > 1600) {
      errors.push(`[env-probe] Unexpected text output length: ${rawText.length}`);
    }
  } catch (err) {
    errors.push(`[env-probe] Self-test execution failed: ${err.message}`);
  }
}

function expandHomePath(p, home) {
  if (p === '~') return home;
  if (p.startsWith('~/') || p.startsWith('~\\')) return path.join(home, p.slice(2));
  return p;
}

function parseLocalPathList(envName, home) {
  const raw = process.env[envName];
  if (!raw) return [];
  let values = null;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) values = parsed;
  } catch {
    // Not JSON; fall back to delimiter-separated paths.
  }
  if (!values) values = raw.split(path.delimiter);
  return values
    .filter((item) => typeof item === 'string' && item.trim())
    .map((item) => path.resolve(expandHomePath(item.trim(), home)));
}

function checkLocalHealth(errors, warnings, localSummary) {
  const home = os.homedir();
  const canonicalRoot = fs.realpathSync(AGENTWORK_ROOT);
  localSummary.canonicalRoot = canonicalRoot;

  // 1. Optional cross-host mirror reachability (configure via AGENTWORK_LOCAL_MIRRORS)
  const mirrors = parseLocalPathList('AGENTWORK_LOCAL_MIRRORS', home);
  localSummary.mirrors = [];
  for (const mirror of mirrors) {
    const parent = path.dirname(mirror);
    if (!fs.existsSync(parent)) {
      localSummary.mirrors.push({ path: mirror, status: 'skipped-no-host-dir' });
      continue;
    }
    if (!fs.existsSync(mirror)) {
      errors.push(`[local:ssot] Missing expected cross-host link: ${mirror}`);
      localSummary.mirrors.push({ path: mirror, status: 'missing' });
      continue;
    }
    try {
      const real = fs.realpathSync(mirror);
      const skillFile = path.join(mirror, 'SKILL.md');
      if (!fs.existsSync(skillFile)) {
        errors.push(`[local:ssot] Mirror missing SKILL.md: ${mirror}`);
        localSummary.mirrors.push({ path: mirror, status: 'broken-no-skill' });
        continue;
      }
      if (normalizeForCompare(real) !== normalizeForCompare(canonicalRoot)) {
        errors.push(
          `[local:ssot] Mirror realpath mismatch: ${mirror} -> ${real} (expected ${canonicalRoot})`
        );
        localSummary.mirrors.push({ path: mirror, status: 'mismatch', realpath: real });
      } else {
        localSummary.mirrors.push({ path: mirror, status: 'ok', realpath: real });
      }
    } catch (err) {
      errors.push(`[local:ssot] Unreadable mirror (${err.code || err.message}): ${mirror}`);
      localSummary.mirrors.push({ path: mirror, status: 'error', code: err.code });
    }
  }

  // Optional stale stub checks (configure via AGENTWORK_LOCAL_STALE_STUBS)
  const staleStubs = parseLocalPathList('AGENTWORK_LOCAL_STALE_STUBS', home);
  for (const staleStub of staleStubs) {
    if (!fs.existsSync(staleStub)) continue;
    const stubSkill = path.join(staleStub, 'SKILL.md');
    const stubRefs = path.join(staleStub, 'references');
    const size = fs.existsSync(stubSkill) ? fs.statSync(stubSkill).size : 0;
    if (!fs.existsSync(stubRefs) || size < 1500) {
      errors.push(`[local:stub] Stale redirect stub still exists at ${staleStub}`);
    } else {
      warnings.push(`[local:stub] Duplicate top-level directory exists at ${staleStub}`);
    }
  }

  // 2. Optional external router health (configure via AGENTWORK_ROUTER)
  const routerScript = process.env.AGENTWORK_ROUTER
    ? path.resolve(expandHomePath(process.env.AGENTWORK_ROUTER, home))
    : null;
  const hitsStaleStub = (out) =>
    staleStubs.some(
      (stub) =>
        out.includes(stub) ||
        out.includes(stub.replaceAll('\\', '/')) ||
        out.includes(stub.replaceAll('/', '\\'))
    );
  if (routerScript && fs.existsSync(routerScript)) {
    try {
      const out = execFileSync(
        process.execPath,
        [routerScript, 'search', 'agentwork', '--limit', '3', '--readonly'],
        { encoding: 'utf8', timeout: 10000, windowsHide: true }
      );
      if (hitsStaleStub(out)) {
        errors.push('[local:router] router still resolves agentwork to a removed stub path');
        localSummary.router = 'stub-hit';
      } else {
        localSummary.router = 'ok';
      }
    } catch (err) {
      // Fallback without --readonly in case an older router binary is installed
      try {
        const out = execFileSync(
          process.execPath,
          [routerScript, 'search', 'agentwork', '--limit', '3'],
          { encoding: 'utf8', timeout: 10000, windowsHide: true }
        );
        if (hitsStaleStub(out)) {
          errors.push('[local:router] router still resolves agentwork to a removed stub path');
          localSummary.router = 'stub-hit';
        } else {
          localSummary.router = 'ok';
        }
      } catch (err2) {
        errors.push(`[local:router] router health check failed: ${err2.message}`);
        localSummary.router = 'error';
      }
    }
  } else {
    localSummary.router = routerScript ? 'not-found' : 'not-configured';
  }

  // 3. Optional hook health (configure via AGENTWORK_PONYTAIL_HOOKS_DIR)
  const hooksDir = process.env.AGENTWORK_PONYTAIL_HOOKS_DIR
    ? path.resolve(expandHomePath(process.env.AGENTWORK_PONYTAIL_HOOKS_DIR, home))
    : null;
  if (!hooksDir) {
    localSummary.ponytail = 'not-configured';
  } else {
    const ponytailConfigPath = path.join(hooksDir, 'ponytail-config.js');
    const ponytailInstrPath = path.join(hooksDir, 'ponytail-instructions.js');
    if (!fs.existsSync(ponytailConfigPath) || !fs.existsSync(ponytailInstrPath)) {
      localSummary.ponytail = 'not-found';
    } else {
      try {
        const req = createRequire(import.meta.url);
        const cfg = req(ponytailConfigPath);
        const instr = req(ponytailInstrPath);
        const defaultMode = cfg.getDefaultMode();
        const rendered = instr.getPonytailInstructions(defaultMode);
        localSummary.ponytail = { defaultMode, healthy: true };
        if (defaultMode === 'ultra++') {
          const conflicting = [
            'lazy senior developer',
            'shortest working diff wins',
            'The best code is the code never written',
            '## The smallest complete change',
          ];
          for (const phrase of conflicting) {
            if (rendered.toLowerCase().includes(phrase.toLowerCase())) {
              errors.push(
                `[local:ponytail] ultra++ output contains conflicting minimal-diff phrase: "${phrase}"`
              );
              localSummary.ponytail.healthy = false;
            }
          }
        } else {
          warnings.push(`[local:ponytail] Default mode resolved to "${defaultMode}" (not ultra++)`);
        }
      } catch (err) {
        errors.push(`[local:ponytail] Failed to evaluate hooks: ${err.message}`);
        localSummary.ponytail = { healthy: false, error: err.message };
      }
    }
  }
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`[doctor] ${err.message}`);
    process.exit(2);
  }

  if (opts.help) {
    console.log('Usage: node scripts/doctor.mjs [--local] [--json]');
    process.exit(0);
  }

  const errors = [];
  const warnings = [];
  const mdFiles = collectFiles(AGENTWORK_ROOT, (name) => name.endsWith('.md'));
  const probeScript = path.join(AGENTWORK_ROOT, 'scripts', 'env-probe.mjs');
  const purityFiles = fs.existsSync(probeScript) ? [...mdFiles, probeScript] : mdFiles;

  checkStructureAndBom(errors);
  checkFrontmatter(errors, warnings);
  const linksChecked = checkMarkdownLinks(mdFiles, errors);
  const linesScanned = checkOpenSourcePurity(purityFiles, errors);
  const scenariosCount = checkRegressionTests(errors);
  checkEnvProbeSelfTest(errors);

  const localSummary = {};
  if (opts.local) {
    checkLocalHealth(errors, warnings, localSummary);
  }

  const result = {
    ok: errors.length === 0,
    root: AGENTWORK_ROOT,
    mode: opts.local ? 'open-core+local' : 'open-core',
    stats: {
      mdFiles: mdFiles.length,
      purityFiles: purityFiles.length,
      linksChecked,
      linesScanned,
      scenariosCount,
    },
    ...(opts.local ? { local: localSummary } : {}),
    warnings,
    errors,
  };

  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(
      `[agentwork doctor] mode=${result.mode} root=${result.root}`
    );
    console.log(
      `checked: ${mdFiles.length} md + ${purityFiles.length - mdFiles.length} probe files (${linesScanned} lines), ${linksChecked} links, ${scenariosCount} scenarios, env-probe self-test`
    );
    if (opts.local) {
      const okMirrors = (localSummary.mirrors || []).filter((m) => m.status === 'ok').length;
      const totalMirrors = (localSummary.mirrors || []).length;
      console.log(
        `local: mirrors=${okMirrors}/${totalMirrors} ok, router=${localSummary.router}, ponytail=${
          typeof localSummary.ponytail === 'string'
            ? localSummary.ponytail
            : `${localSummary.ponytail.defaultMode}(${localSummary.ponytail.healthy ? 'ok' : 'conflict'})`
        }`
      );
    }
    for (const w of warnings) console.log(`WARN: ${w}`);
    for (const e of errors) console.log(`ERR:  ${e}`);
    console.log(`result: ${result.ok ? 'PASS (0 errors)' : `FAIL (${errors.length} error(s))`}`);
  }

  process.exit(result.ok ? 0 : 1);
}

main();
