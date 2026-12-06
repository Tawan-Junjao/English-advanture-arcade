# รอบที่ 7 — โหลด Phaser/ภาพและเปิดเกมใหม่ออฟไลน์

6 ธันวาคม 2026 (Asia/Bangkok) • English Adventure Arcade V11.5.3 + รอบที่1–7 ในเครื่อง • ยังไม่ commit/push/deploy

เกมใช้ Phaser3.90.0 ที่รวมมาในโปรเจกต์แล้ว มีข้อความโหลด/ข้อผิดพลาดพร้อมลองใหม่ และรองรับปิดแท็บแล้วเปิดเกมใหม่จากแคชหลังเตรียมออนไลน์ครบ **61ไฟล์** ทดสอบอัตโนมัติผ่าน **230/230** และเปิดแท็บใหม่/Continue/reload ได้จริงหลังหยุดเซิร์ฟเวอร์localhost เซฟfixtureก่อน–หลังตรงทุกbyte

## ฐานและสิ่งที่เปลี่ยน

Repositoryคือ Tawan-Junjao/English-advanture-arcade เท่านั้น HEAD/mainยังเป็น f98e2d8d7b36a6920cde805f128e75395557134f ตรวจlocalและGitHubconnectorก่อนเริ่ม รอบนี้ต่อจาก outputs/round6/arcade ไม่ได้เริ่มเกมใหม่ ไม่อ่านหรือแก้พื้นที่V8

| กลุ่ม | การเปลี่ยน |
| --- | --- |
| Phaser | เพิ่ม vendor/phaser-3.90.0.min.js จาก npm registryรุ่นเดิม พร้อม PHASER-LICENSE.md และ phaser-provenance.json; เลิกพึ่งCDNตอนเปิดเกม |
| เริ่มเกม | เพิ่ม boot-loader.js; index.htmlแสดงหน้ารอและปุ่มลองใหม่ไว้ก่อน รอCSS/dependencies/ภาพ10ไฟล์แล้วจึงเริ่มmain มีtimeoutและตรวจPhaser.VERSION |
| ภาพในด่าน | เพิ่ม scene-loader.js จับloaderror/progress/complete/timeout ตรวจtextureก่อนcreateทั้ง4ด่าน; main.jsเพิ่มguardและไม่updateถ้าhero/keysไม่พร้อม รวมpreviewerror/ready signal |
| ออฟไลน์ | เพิ่ม offline-client.js, service-worker.js, offline-manifest.json; ปุ่มเตรียมเกมและข้อความพร้อม/ไม่ครบในSettings |
| สร้างแคช | เพิ่ม tools/build-offline.cjs และ tools/service-worker-template.js เพื่อสร้างรายการhashและworkerจากไฟล์จริง |
| ทดสอบ | เพิ่ม tests/offline-game.test.cjs, boot-offline-client.test.cjs, offline-round7-manual.html/.js และ serve-offline.cjs; ปรับhelpers/game-harness.cjsให้จำลองloaderและaudio-assets.test.cjsให้ตรวจqueryใหม่ |
| เอกสาร | อัปเดต AGENTS.md, PROJECT_CONTEXT.md, CHANGELOG.md, AUDIT_REPORT.md, TEST_PLAN.md, VOCABULARY.md, audio/README.md; เพิ่ม OFFLINE_GUIDE.md และรายงานนี้ |

ไฟล์ป้องกัน57ไฟล์ตรงhashรอบ6 ได้แก่save-store.js, audio-controller.js, audio-manifest.js, style.css, MP3ทั้ง41, audio JSON2 และPNG10ไฟล์ ไม่มีการเปลี่ยนคำศัพท์/เสียงจังหวะช้า/สูตรสถิติ/ตำแหน่งด่าน/รางวัล/replay/การควบคุม Nodeตรวจว่าmainเปลี่ยนเฉพาะส่วนโหลดที่ระบุ ไม่มีการเปลี่ยนkey englishAdventureV11 หรือschemaVersion1

## Phaser และความครบของไฟล์

ดาวน์โหลดแพ็กเกจ Phaser3.90.0 จาก https://registry.npmjs.org/phaser/-/phaser-3.90.0.tgz แล้วตรวจSHA512ตรงค่าintegrityของmetadata npm ก่อนคัดลอกdist/phaser.min.jsโดยไม่แก้byte มีMITlicenseอยู่ในZIP ไม่รวมruntime/โค้ดV8

- Phaserขนาด1,196,122bytes, SHA256 e92ddef111ba42e92d316979c732311757093688ea1810591cb7aa2858eba7a7
- BUILD/queryหน้าเกม 1153-r7; releaseแคช 1153-r7-da2bf4ef17195327
- ไฟล์ออฟไลน์61รายการรวม1,722,005bytes: HTML/CSS/JS/Phaser10 + PNG10 + MP3 41
- ไฟล์service-worker.jsลงทะเบียนและเก็บโดยbrowserเป็นworkerเอง ไม่รวมใน61รายการresource; offline-manifest.jsonเป็นข้อมูลตรวจ/สร้าง ไม่ใช่dependencyตอนเล่น
- รายการURL/hash/ขนาดอยู่ offline-manifest.json รวมเสียงทุกคำและA–Zจากรอบ6เดิม

## พฤติกรรมโหลดและกู้คืน

ถ้าPhaser/สคริปต์จำเป็น/ภาพเริ่มต้นโหลดไม่สำเร็จ จะไม่เปิดเมนูที่ใช้งานต่อไม่ได้ แต่แสดงข้อความภาษาไทยและปุ่ม “ลองเปิดใหม่” หน้าพื้นฐานอยู่ในHTMLและมีstyleขั้นต่ำ จึงยังมีปุ่มลองใหม่เมื่อboot scriptหรือCSSโหลดไม่ได้ การโหลดสคริปต์/ภาพมีtimeout25วินาที

ก่อนสร้างแต่ละsceneจะตรวจว่าภาพครบ จับloaderrorและtimeout30วินาที ไม่ปล่อยให้sceneสร้างวัตถุด้วยtextureที่ขาด หากผิดพลาดให้เชื่อมต่อและลองเปิดใหม่ Continueยังอ่านด่านล่าสุดจากเซฟ ไม่ล้างข้อมูลเพื่อแก้การโหลด

เหตุการณ์loaderอ้างอิง APIรุ่นที่ใช้จริง [Phaser3.90.0 Loader.Events](https://docs.phaser.io/api-documentation/3.90.0/event/loader-events) การทดสอบscene guardsด้วยNodeแยกจากการเปิดภาพจริงในbrowserด้านล่าง

## แคช อัปเดต และเซฟ

Service Workerลงทะเบียน ./service-worker.js ด้วยscope ./ จึงอยู่ในโฟลเดอร์เกม เช่น /English-advanture-arcade/ ชื่อแคชแยกด้วยprefix englishAdventureArcade-shell: ตามpathnameและreleasehash ไม่จัดการURLของเกมอื่น/test pagesหรือไฟล์คนละquery/version

ตอนinstallและprepareตรวจstatusHTTP/MIME/SHA256ครบทุกไฟล์ก่อนยืนยันพร้อม ถ้าขาดไฟล์จะไม่activateworkerใหม่ เก็บไฟล์ดีไว้สำหรับซ่อมภายหลัง แคช60/61ไม่ใช้แทนสถานะ61/61 การอ่านจากแคชตรวจhashอีกครั้ง ถ้าผิดหรือหายจะพยายามดาวน์โหลดซ่อม ถ้าออนไลน์ได้แต่quotaทำให้เขียนแคชไม่ได้ยังคืนresourceที่ถูกต้องให้เล่นออนไลน์ โดยไม่รายงานออฟไลน์พร้อม

navigationที่pathโฟลเดอร์เกมหรือindex.htmlรวมqueryใช้HTMLของreleaseเดียวกับassets แคชรองรับMP3 Range responsesด้วย อัปเดตไม่เรียกskipWaitingหรือreloadกลางเกม รุ่นใหม่รอให้ปิดแท็บที่ใช้รุ่นเดิมก่อน ตาม [วงจรService Worker install/update](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)

ไม่มีการลบแคชเก่าหรือlocalStorage เก็บเสียงเดิม41ไฟล์/ชื่อแคชเสียงรอบ6ไว้ เซฟเก่าrate=.72, mode=auto, progress, mastery, cursor, rewardIDsและunknown fieldsไม่ถูกเปลี่ยนเพียงเพราะเปิดเกม/เตรียมออฟไลน์ การเก็บแคชรุ่นก่อนอาจใช้พื้นที่เพิ่มในอนาคต แต่ไม่มีการล้างอัตโนมัติที่เสี่ยงรบกวนแท็บเดิม

## ทดสอบจริง: อัตโนมัติและตรวจไฟล์

Windows / Nodev24.22.3: **230/230ผ่าน, 0fail, 0skip**, ประมาณ4.74วินาที Syntax12ไฟล์และgitdiffcheckผ่าน เพิ่ม31กรณีจาก199เดิม

| ชุด | ผล/สิ่งที่ตรวจ |
| --- | --- |
| Regressionเดิม199 | เซฟ/review/Monster/timer/cursor/Dashboard/Gate/Stage1–4/reward/replay/เสียง/แคชเสียงยังผ่าน |
| Offlineและscene19 | manifest61/hash, vendor, installครบก่อนactivate, fresh workerอ่าน61ไฟล์โดยnetworkล้มเหลว, root/index/query, scope isolation,404/MIMEผิด/hashผิด, retryเฉพาะไฟล์ขาด, updateใหม่เสียคงcacheเก่า, cachecorruption/eviction, quota, MP3range,การเตรียมพร้อมกัน,sceneerror/timeout/texture/cleanup |
| Boot/client12 | โหลดปกติและล้มเหลว, Phaserผิดรุ่น, mainไม่พร้อม, retry, securecontext/registrationfail,partial,workerคนละbuild,waitingupdateไม่forceactivate, ไม่เข้าถึงเซฟ |
| ไฟล์คงเดิม | hash57ไฟล์ตรงรอบ6; ตรวจmainยกเว้นloaderguardsแล้วเนื้อหาตรงเดิม; ZIPรอบ6ไม่เปลี่ยน |

Nodeใช้APIจำลองสำหรับnetwork/Phaser/cacheและเหตุการณ์ แต่ตรวจSHA256กับไฟล์จริง หลักฐานอยู่ evidence/tests.tap, verification.json และvendor/phaser-provenance.json

## ทดสอบจริง: BrowserบนWindows

ใช้browserในแอปบนoriginทดสอบlocalhost8770/8771 ที่mountเกมใต้ /arcade/ เพื่อทดสอบscopeแบบโฟลเดอร์ ทั้งPhaser, Service Worker, Cache Storage, WebCrypto, image decoderและaudio decoderเป็นของbrowserจริง

| กรณี | ผลที่สังเกตจริง |
| --- | --- |
| เตรียมเกม | UIพร้อม61ไฟล์, workerควบคุมหน้า, hashจากCache Storageตรง61/61 |
| ภาพและเสียง | decodePNG10/10และMP3 41/41จากแคช, minRMS .07394594 |
| ด่าน | Continueด้วยfixtureStage1/2/3/4แล้วภาพrenderจริงครบ:ฉาก ตัวละครเด็กหญิง เหรียญและแท่น แต่ไม่ได้เดินจบทุกด่าน |
| Phaserโหลดไม่ได้ | origin8771ตอบ503เฉพาะPhaserก่อนมีworker แสดงข้อความส่วนประกอบโหลดไม่สำเร็จพร้อมลองใหม่ |
| ภาพตอนbootโหลดไม่ได้ | เปลี่ยนfaultให้heroes.pngตอบ503 แสดงข้อความโหลดภาพไม่สำเร็จ mainยังไม่เปิด เซฟfixtureไม่เปลี่ยน |
| ภาพหายตอนเข้าด่าน | หลังเกมเปิด ลบheroes.pngหนึ่งentryเฉพาะแคชทดสอบและให้serverตอบ503 ContinueStage4แสดงภาพในด่านไม่ครบ; cache60/61และready=false |
| กู้คืน | คืนserverปกติ กดซ่อมได้61/61 กดลองเปิดใหม่แล้วเข้าCastle Pathได้; bootfaultอีกoriginกู้คืนเข้าStone Caveได้ |
| เปิดเกมใหม่เมื่อserverหยุด | ปิดแท็บเกมและหน้าทดสอบทั้งหมด หยุดprocessserver8770จริง แล้วเปิดแท็บใหม่ที่ /arcade/ เมนู/Settingsพร้อม61และContinueCastle Pathได้ ภาพrenderครบ จากนั้นreloadขณะserverยังหยุดได้อีกครั้ง |
| Dashboardขณะserverหยุด | 137เหรียญ42ดาวwords14และReview80%ตรงfixture; กดฟังAPPLEได้ แต่ไม่ได้instrumentcompletion/ฟังโดยมนุษย์ในproductionpage |
| เซฟหลังfault/coldstart/reload | เปิดserverใหม่เพื่ออ่านraw:ตรงก่อนทดสอบทุกbyte รวมstage4,rate.72,mastery,cursor,ledgerและunknown fields |
| ขนาดมือถือ | viewportร้องขอ375×667, clientWidth/scrollWidth360เท่ากันเพราะscrollbar,ปุ่มเตรียมสูง53.33px เลื่อนถึงสถานะพร้อม61ได้และคงrate.72 |
| Consoleที่อ่าน | ไม่พบerror/warnจากAPIlogในแท็บcoldstart/faultที่ตรวจ ไม่ใช้ผลนี้แทนการยืนยันว่าไม่มีHTTP503ที่ตั้งใจจำลอง |

หลักฐานถอดจากDOM/UIและภาพหน้าจอที่ดูจริงอยู่ evidence/browser-results.json การจำลองคือserver503/ลบแคชfixture/เซฟfixture ส่วนการเปิดใหม่หลังหยุดserverเป็นการหยุดprocessจริง ไม่ใช่ปิดเฉพาะตัวโหลดเสียงแบบรอบก่อน

## ข้อจำกัดที่ยังไม่ได้ทดสอบ

- ยังไม่ได้ทดสอบSafari/iPhone/iPadจริง ปิดWi-Fi/airplane modeจริง หรือปิดเปิดแอปbrowser/OS การทดสอบcoldstartรอบนี้คือเปิดแท็บใหม่หลังปิดแท็บทั้งหมด โดยแอปbrowserยังทำงานและserveroriginหยุดแล้ว
- ยังไม่ได้ฟังคุณภาพเสียงโดยมนุษย์ เล่นphysicsจบทุกด่าน หรือmulti-touch/toolbar/lockscreenบนอุปกรณ์จริง
- ใช้เซฟfixtureแยกorigin ไม่แตะเซฟผู้เล่นจริง ยังไม่ทดสอบupgradeบนpublicGitHubPages หรือสองรุ่นจริงที่เปิดแท็บค้างพร้อมกัน (วงจรupdateทดสอบอัตโนมัติจำลอง)
- ต้องเคยเปิดออนไลน์และเตรียมครบก่อนครั้งแรก ต้องใช้HTTPSหรือlocalhost ไม่รองรับfile:// การเปลี่ยนoriginไม่ย้ายlocalStorageอัตโนมัติ
- Browserอาจล้างstorageเมื่อพื้นที่ไม่พอ/ตามนโยบาย หรือโหมดส่วนตัวอาจเก็บไม่ถาวร ยังไม่ได้ทดสอบevictionจริงบนiOS ข้อจำกัดอ้างอิง [WebKit Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)

## ชุดส่งมอบและการตรวจต่อ

ZIPรวมโฟลเดอร์arcadeครบทั้งเกมและงานรอบ1–7 พร้อมรายงาน/diff/evidence ไม่ต้องนำpatchหลายรอบมารวม เปิดตาม OFFLINE_GUIDE.md: รัน node tools/serve.cjs 8770 ในโฟลเดอร์arcade เปิดlocalhost รอพร้อม61ไฟล์ แล้วทดสอบปิดแท็บ/หยุดserver/เปิดURLเดิมอีกครั้ง

evidence/package-manifest.jsonแจกแจงทุกไฟล์/hashและสถานะเทียบรอบ6; round7-code.diffแสดงการแก้ข้อความโค้ด ยกเว้นvendorที่เป็นไฟล์แจกจ่ายสำเร็จใช้hash/provenanceตรวจแทน ผลตรวจZIPทุกentryอยู่outputs/round7-zip-verification.json

งานรอบ7ที่อนุมัติเสร็จในชุดตรวจนี้ F16แก้แล้วในเครื่อง ยังไม่มีcommit/push/deploy และไม่ประกาศผ่านSafariจริง ขั้นตรวจอุปกรณ์จริงและการเผยแพร่ให้ยึดคำสั่งผู้ใช้ต่อไป
