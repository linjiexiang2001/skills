# Real Videos Manifest 鈥?璐圭焊寮?(feizhizhang) research intake

- **Generated**: 2026-12-23 (UTC)
- **Videos directory**: `scratch/real_videos/`
- **Probe tool**: `ffprobe` 9.1 (Gyan full build) 鈥?`-select_streams v:0 -show_entries stream=codec_name,width,height,duration:format=duration,size`
- **Intake result**: **13 / 13 expected mp4 files present** (7 already downloaded + 6 new batch). **0 missing.**
- **Local transcripts (pre-existing, 15 IDs)**: `references/references/sources/transcripts/`
- **New transcripts (10 videos in this batch)**: all 10 landed and copied to `references/sources/transcripts/real_<id>.md` (2026-12-23 update).

## Downloaded real videos (13 mp4s)

Sorted by ascending video ID (= chronological publish order). `duration_s` is the container/format duration reported by ffprobe (seconds).

| id | file | duration_s | resolution | codec | bytes | has_local_transcript | title | notes |
| :--- | :--- | ---: | :--- | :--- | ---: | :--- | :--- | :--- |
| 7700517123486944548 | 7700517123486944548.mp4 | 25.002 | 1440x2560 | hevc | 842472 | yes | 涓€娈垫彁绀鸿瘝璁?AI 璁捐鍑虹簿鑷寸殑渚ц竟鏍?| transcript `03-refined-sidebar-prompt.md` (old set, pinned) |
| 7703624707744091446 | 7703624707744091446.mp4 | 32.000 | 1440x2560 | hevc | 1152855 | yes | 鍥涙潯瑙勫垯鍘绘帀璁捐閲岀殑 AI 鍛冲効 | transcript `06-remove-ai-slop-4-rules.md` (old set) |
| 7705096796250361124 | 7705096796250361124.mp4 | 20.010 | 1440x2560 | hevc | 3874816 | no | 涓夋潯瑙勫垯锛岀湅鎳傛€庝箞瀹炵幇璺熸墜绾圭悊鍔ㄦ晥 | new batch; transcript worker: transcribe-a |
| 7707313403055852800 | 7707313403055852800.mp4 | 28.266 | 1080x1920 | h264 | 1840408 | no | Agent 鐪侀挶鎸囧崡锛氳寰楁彁鍓嶅帇缂╀笂涓嬫枃 | new batch; transcript worker: transcribe-a |
| 7708034230546173199 | 7708034230546173199.mp4 | 29.033 | 1080x1920 | h264 | 959795 | no | AI 鍋氱殑鍗＄墖锛岃繖鏍锋敼灏卞ソ鐪嬪浜?| new batch; transcript worker: transcribe-a |
| 7708406991009500458 | 7708406991009500458.mp4 | 38.506 | 1440x2560 | hevc | 1792557 | no | 涓€娈垫彁绀鸿瘝锛岃 AI 鍋氬嚭娴佺晠鐨勫崱鐗囨粴鍔ㄦ晥鏋?| new batch; transcript worker: transcribe-b |
| 7714723097256971563 | 7714723097256971563.mp4 | 47.509 | 1080x1920 | h264 | 2247872 | no | 6 姝ユ惌鍑烘竻鏅板ソ鐢ㄧ殑寮圭獥 | new batch; transcript worker: transcribe-b |
| 7715484318881074466 | 7715484318881074466.mp4 | 31.018 | 1440x2560 | hevc | 1476578 | no | 浜旀潯璁捐鍘熷垯璁╃湅鏉挎洿娓呯埥銆佹嫋鍔ㄦ洿鏈夊眰娆?| new batch; transcript worker: transcribe-c |
| 7716189345782320426 | 7716189345782320426.mp4 | 96.448 | 1440x2560 | hevc | 2707568 | yes | 鍥涗釜缁勪欢锛屾惌濂戒竴涓华琛ㄧ洏 Dashboard 鍗＄墖 | transcript `01-dashboard-4-components.md` (old set) |
| 7717704660944964891 | 7717704660944964891.mp4 | 34.233 | 1080x1920 | h264 | 1418619 | no | 鍥哄畾渚ф爮鎸夐挳锛屽紑鍏充笉鍐嶇偣閿?| new batch; transcript worker: transcribe-c |
| 7718457213441903881 | 7718457213441903881.mp4 | 47.033 | 1920x1080 | h264 | 11813178 | no | 濡備綍鍦ㄤ簩缁村钩闈笂锛屽垱閫犱笁缁寸┖闂存劅锛?| new batch; transcript worker: transcribe-d |
| 7719180390040128768 | 7719180390040128768.mp4 | 60.501 | 1920x1080 | h264 | 2467603 | no | 浠庨浂鎼缓鏃ュ巻鍛ㄨ鍥撅細涓€涓叕寮忔悶瀹氭棩绋嬪畾浣?| new batch; transcript worker: transcribe-d |
| 7719925985403096374 | 7719925985403096374.mp4 | 82.581 | 1080x1440 | hevc | 2145246 | no | Codemode锛氳宸ュ叿璋冪敤鍗犵敤鏇村皯鐨勪笂涓嬫枃绐楀彛 | new batch; transcript worker: transcribe-d |

### Intake summary

- **Present / expected**: 13 / 13. None of the 6 new-batch IDs (`7714723097256971563`, `7715484318881074466`, `7717704660944964891`, `7718457213441903881`, `7719180390040128768`, `7719925985403096374`) was missing; no wait/recheck needed.
- **Duration range**: 20.010 s 鈥?96.448 s (all short-form vertical/landscape clips; no long-form/full versions found locally).
- **Orientations**:
  - Vertical 9:16: 10 files (`1440x2560` 脳 6, `1080x1920` 脳 4)
  - Landscape 16:9: 2 files (`1920x1080`: 7718457213441903881, 7719180390040128768)
  - Vertical 3:4: 1 file (`1080x1440`: 7719925985403096374)
- **Codecs**: `hevc` 脳 7, `h264` 脳 6.
- **Total size**: 34,739,567 bytes (~33.13 MiB).
- **Streams**: all 13 files contain both a video stream and an `aac` audio stream.
- **Local-transcript coverage of downloaded videos**: 3 / 13 have pre-existing transcripts (`7700517123486944548`, `7703624707744091446`, `7716189345782320426`); the other 10 are new-batch videos with transcripts being produced into `scratch/transcripts_real/`.
- **Cross-check vs. earlier metadata**: native durations are 20鈥?6 s (e.g. `03` = 25.0 s, `06` = 32.0 s, `01` = 96.4 s), confirming the short-form native clips rather than extended cuts.

### Publish time (Snowflake `id >> 32`, UTC+8)

| id | published_utc8 |
| :--- | :--- |
| 7700517123486944548 | 2026-10-25 16:19:18 |
| 7703624707744091446 | 2026-11-03 01:18:19 |
| 7705096796250361124 | 2026-11-07 00:30:46 |
| 7707313403055852800 | 2026-11-12 23:52:20 |
| 7708034230546173199 | 2026-11-14 22:29:31 |
| 7708406991009500458 | 2026-11-15 22:36:01 |
| 7714723097256971563 | 2026-12-02 23:05:44 |
| 7715484318881074466 | 2026-12-05 00:19:40 |
| 7716189345782320426 | 2026-12-06 21:55:31 |
| 7717704660944964891 | 2026-12-10 23:55:43 |
| 7718457213441903881 | 2026-12-13 00:36:01 |
| 7719180390040128768 | 2026-12-14 23:22:18 |
| 7719925985403096374 | 2026-12-16 23:35:36 |

## Pre-existing local transcripts without an mp4 in `real_videos/` (12 IDs)

These 12 IDs belong to the 15-ID local transcript set (`references/sources/transcripts/`), but have no mp4 downloaded in `scratch/real_videos/` (older Douyin works or not included in the DLPanda batches). Their metadata is listed from the transcript files / creator profile snapshot; no ffprobe data available.

| id | transcript_file | has_local_transcript | title | notes |
| :--- | :--- | :--- | :--- | :--- |
| 7709533473693879587 | 02-prediction-cone-menu.md | yes | 鐢ㄩ娴嬮敟鎻愮ず璇嶏紝璁?AI 浼樺寲鑿滃崟鍒囨崲浜や簰缁嗚妭 | pinned; in 19-post public profile scrape |
| 7702873595030113576 | 04-settings-page-layout.md | yes | AI 鍋氱殑璁剧疆椤靛お涔憋紵涓夋鎺掔増娓呮 | older work; not in 19-post public scrape (login wall) |
| 7710485037929565503 | 05-sidebar-collapse-anim.md | yes | 涓ょ鎬濊矾鍋氬嚭娓呮櫚鏁存磥鐨勪晶杈规爮鏀惰捣鍔ㄧ敾 | in 19-post public profile scrape |
| 7712479108239838474 | 07-sidebar-two-align-lines.md | yes | 渚ц竟鏍忔洿鏁撮綈锛屽彧闇€涓ゆ潯瀵归綈绾?| in 19-post public profile scrape |
| 7706616700044594470 | 08-sidebar-view-transition.md | yes | 涓€鍙ユ彁绀鸿瘝璁?AI 鐢熸垚鐨勪晶杈规爮鍔ㄧ敾鍏呮弧缁嗚妭 | in 19-post public profile scrape |
| 7711003616919735588 | 09-dark-mode-4-steps.md | yes | 鍥涙鍋氬ソ涓嶅埡鐪肩殑娣辫壊妯″紡 | in 19-post public profile scrape |
| 7713970970775653668 | 10-ui-polish-4-adjustments.md | yes | 4 涓皟鏁达紝璁?UI 鏇存湁楂樼骇鎰?| in 19-post public profile scrape |
| 7701740638802300160 | 11-apple-hig-design-md.md | yes | 涓€鍒嗛挓鐪嬫噦鑻规灉璁捐瑙勮寖 HIG 鍐欒繘 DESIGN.md | older work; not in 19-post public scrape (login wall) |
| 7704319936281201955 | 12-optical-alignment-4-tips.md | yes | 4 涓瑙夊榻愭妧宸ц鐣岄潰鏇村崗璋?| in 19-post public profile scrape |
| 7713263798831877426 | 13-ai-chatbox-spacing.md | yes | 鏁欎綘璁捐 AI 鑱婂ぉ妗嗭紝闂磋窛娓呮銆佸浘鏍囧榻?| in 19-post public profile scrape |
| 7705815093799324947 | 14-ten-selection-controls.md | yes | 鍗佺閫夋嫨鎺т欢锛屽崐鍒嗛挓鍒嗘竻鐢ㄦ硶 | older work; not in 19-post public scrape (login wall) |
| 7701008390180424987 | 15-four-motion-tips.md | yes | 鍥涗釜鎶€宸ц AI 鍋氱殑鍔ㄦ晥鏇磋嚜鐒?| older work; not in 19-post public scrape (login wall) |

## Missing older videos behind Douyin login wall

- Public creator profile scrape (`scratch/douyin-posts.json`, unauthenticated) reports **浣滃搧 34** total and only **19** posts loaded, with hint `鐧诲綍鍚庢煡鐪嬫洿澶氫綔鍝乣 鈫?**15 older works hidden behind the login wall**.
- Accounted for among those 15: **5** have pre-existing local transcripts (`7702873595030113576`, `7703624707744091446`, `7701740638802300160`, `7705815093799324947`, `7701008390180424987`).
- Remaining **10 older works** have no known ID/title/transcript in local data and could not be fetched without Douyin login. See `scratch/research_rescan.md` for online rescan attempts and results.

