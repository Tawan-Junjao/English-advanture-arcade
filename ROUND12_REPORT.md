# English Adventure Arcade — รอบ12 สำหรับตรวจ

วันที่ 9 ธันวาคม 2026 (Asia/Bangkok). **ยังไม่ push/deploy**. เว็บจริงยังเป็นรอบ10 main `146a630820543093b2cb4af6295c57cc27f1d313`; ตรวจ remote แบบอ่านอย่างเดียวก่อนเริ่มงาน. ชุดนี้ต่อจากรอบ11ใน workspace Arcade และรวมเสียงคำเต็มช้ารอบ11ที่ยังรอเจ้าของฟัง. ไม่แก้ V8 และไม่แก้ ZIP ที่ส่งก่อนหน้านี้.

## สิ่งที่เล่นเพิ่มได้

เพิ่มทางลับเสริมหนึ่งแห่งในแต่ละด่านเดิม เด็กเดินหาป้าย ? แตะเปิดทาง ฟังคำศัพท์แล้วเลือกรูปเพื่อให้บันไดปรากฏ จากนั้นกระโดดขึ้นไปเก็บตรา. จะเลือกไปต่อทางหลักก็ได้ ไม่มีเงื่อนไขใหม่บังคับให้ผ่านด่าน ไม่มีเวลาจำกัดหรือเสียหัวใจจากปริศนา.

| ด่าน | ทางลับ | คำถาม | ขั้นบันได |
|---|---|---|---|
| Stage 1 | สวนดาวซ่อน | CAT | 3 |
| Sky Bridge | เกาะสายรุ้ง | BEE → CAR | 3 |
| Stone Cave | ห้องคริสตัล | FISH → LION | 3 |
| Castle Path | สวนบนปราสาท | APPLE → EGG → MILK | 4 |

ทุกข้อมีรูป3ตัวเลือก ฟังซ้ำหรือช่วยใบ้ภาพได้ ไม่แสดงคำเขียนก่อนตอบถูก ต้องกดไปคำถัดไปเอง. ปิดปริศนากลับมาสำรวจได้ทุกเวลา. ปริศนายังไม่จบจะเริ่มข้อแรกเมื่อเปิดใหม่; เมื่อเปิดทางสำเร็จแล้วจะจำไว้แม้ reload. ตราที่เก็บแล้วแสดงในแผนที่และ Parent Dashboard แยกจากผลเรียนรู้.

แนวคิดการสำรวจและของที่ซ่อนอ้างอิง [เคล็ดลับการค้นหาความลับใน Super Mario Bros. Wonder](https://www.nintendo.com/en-ca/whatsnew/super-mario-bros-wonder-heres-a-few-tips-for-secret-seekers/) และการผจญภัยที่มีตัวช่วยใน [Kirby and the Forgotten Land](https://play.nintendo.com/news-tips/tips-tricks/kirby-and-forgotten-land-gameplay-tips/). ใช้เพียงแนวคิดทั่วไปกับเกม Arcade เดิม ไม่คัดลอกตัวละคร ภาพ เพลง หรือซอร์สเกมเหล่านั้น และไม่ได้ถือว่าเกมต้นแบบเหมาะกับวัยอนุบาลโดยอัตโนมัติ.

## เซฟและระบบเดิม

- key `englishAdventureV11`, schemaVersion1 และ `save-store.js` ไม่เปลี่ยน. เพิ่มเฉพาะ `stageN.discovery.open` / `stageN.discovery.stamp` ใน `adventure.rewards` เดิม; ไม่มี migration ใหม่หรือ reset.
- ไม่เพิ่มเหรียญ ดาว จำนวนคำ mastery สถิติทบทวน หรือการปลดล็อกคำจากทางลับ. สูตร Accuracy/Monster/Timer และการผ่านด่านเดิมคงอยู่. สถิติหลัก/unknown fields/audioSettings/cursor ของเซฟจำลองได้รับการตรวจ.
- บันทึกก่อนให้ตราหรือเปิดทางเสมอ ถ้าบันทึกไม่สำเร็จคืน ledger ในหน่วยความจำและให้ลองใหม่. Reload ไม่ให้ตราซ้ำ; Replay ใช้กติกาเริ่มรอบใหม่เดิม.
- บันไดเสริมชนเฉพาะด้านบน; เมื่อยังไม่เปิดปิดการชนจริง. คงแท่นหลัก ตำแหน่งรางวัล ตัวละคร ภาพฟิสิกส์ ความเร็ว และแรงกระโดดเดิม. จุดเริ่มปริศนา Sky Bridge ย้ายจากx1530เป็น1585ในระหว่างพัฒนา เพื่อไม่ให้กระโดดครั้งแรกชนใต้แท่นเก่า.
- ไฟล์สำคัญ61ไฟล์ตรงbyteรอบ11: save-store, audio-controller/manifest, boot/scene loader, SWtemplate, Phaser, PNG13 และ MP3ทั้ง41ไฟล์. A–Zและช่องว่างสะกด350msเดิม; ใช้MP3หลักและเสียงระบบสำรองตามเดิม. รายการคำศัพท์เดิม10คำครบ.
- BUILD `1153-r12`; release `1153-r12-bf252f424b34d91a`; runtime64ไฟล์รวม8,943,005bytes. สร้าง worker/manifest ด้วย `node tools/build-offline.cjs`; ไม่ล้างเซฟ/แคชหรือบังคับactivate worker.

## ผลที่ทดสอบจริงในรอบนี้

| การตรวจ | ผลและขอบเขต |
|---|---|
| Node regression | **321/321 ผ่าน** ไม่มีskip; 26กรณีทางลับใหม่ รวมเปิดทาง/เก็บตรา/ผิด/ใบ้/ปุ่มเก่า/lifecycle/เขียนเซฟล้มเหลว/replay ร่วมกับชุดsave/audio/Safari/offline/Monster/รอบ10เดิม |
| ทางลับใน Phaser3.90.0จริงบน Windows Chromium158 | ผ่าน4/4ด่าน; ตั้งตัวละครที่ป้ายเริ่ม แล้วเดินและกระโดดตามขั้นด้วยPointerEventสังเคราะห์ ใช้ `Game.step` ที่60Hzในharness; ไม่teleportไปรับตรา. จบด่าน3ยืนบนแท่นเดิมที่ซ้อนใกล้ขั้นกลางได้ตามฟิสิกส์จริง |
| เซฟจำลองใน browser | เปิดทาง/เก็บตราครั้งเดียว ไม่มีเงิน/ดาว/สถิติเพิ่ม; reloadทั้ง4ด่านแล้วopen/stampคงอยู่และrawเซฟไม่เปลี่ยน. หัวข้อunknown fieldsตรวจในNodeและbrowser |
| เดินพร้อมกระโดด | 4/4ด่าน ผ่านPointerEventสังเคราะห์กับPhaserที่เดินทีละเฟรม; ปล่อยjumpแล้วเดินต่อ ปล่อยนิ้วเก่าไม่ยกเลิกนิ้วใหม่ cancel/blurปล่อยปุ่ม rawเซฟfixtureไม่เปลี่ยน |
| หน้าจอจำลอง | Modal12/12และHUD/controls12/12: 375×667,667×375,768×1024 ×4ด่าน. ปุ่มmodal≥44px ปุ่มควบคุม76/64/92pxตามขนาด ไม่มีล้นแนวนอนและcanvasไม่ทับปุ่ม |
| แคชเกม | hashตรง **64/64** กับmanifestรุ่นสุดท้าย รวมMIME `audio/mp3` จากเซิร์ฟเวอร์จำลองPages |
| เสียงออฟไลน์ | decode/playผ่าน **41/41**, enginePiper41, system0, networkRequests0 เมื่อปิดfetchเสียง; rawเซฟfixtureคงเดิม. เป็นผลAPI ไม่ใช่การรับรองความชัดโดยผู้ฟัง |
| เปิดใหม่ออฟไลน์ | ปิดทุกแท็บเกมทดสอบ หยุดserver8779จริง ตรวจ `ECONNREFUSED` แล้วเปิดแท็บใหม่เข้าเกม/Continue Castle Path/reload/Dashboard/Settingsได้. แสดง137เหรียญ42ดาว ตราทางลับ1/4 Accuracy80%, mastery62%, เกม64และเสียง41พร้อม. หลังcoldตรวจผ่านUI ไม่อ่านrawเซฟซ้ำ |
| การเปลี่ยนworkerในlocal | เมื่อruntimeเปลี่ยน workerเดิมยังรอปิดแท็บตามกติกา. ปิดทุกแท็บแล้วเปิดใหม่ ได้mainตรงhashรุ่นใหม่. ไม่มีforceactivateหรือล้างstorage |

การตรวจฟิสิกส์แบบelapsed-timeในiframeช่วงแรกเกิดtimeoutไม่สม่ำเสมอ และเคยผ่านเพียงด่าน1–2; **ไม่นับว่าreal-timeครบ4ด่านผ่าน**. จึงแยกหลักฐานการคำนวณฟิสิกส์ทีละเฟรมออกชัดเจนตามวิธี [Phaser Game step](https://docs.phaser.io/api-documentation/class/game). ไม่เปลี่ยนเกมจริงเป็นfixed-stepใหม่เพื่อให้การตรวจผ่าน. ภาพตัวอย่างมาจากrendererจริงของฉากทดสอบ.

## ยังไม่ได้ทดสอบจริง

SafariบนiPhone/iPad, นิ้วสองนิ้วจริง, toolbar/safe-areaจริง, Airplane Modeจริง, สลับแอป/ปิดเปิดbrowserหรือOS, การอัปเกรดR10→R12ในproduction, เซฟผู้เล่นจริงทุกเครื่อง, rollbackจริง และเด็กอนุบาลเล่นจริง. ไม่สรุปว่าพิสูจน์ความสนุก ความยากที่เหมาะสม หรือผลเรียนรู้แล้ว. เสียงคำเต็มรอบ11ยังควรให้เจ้าของฟังความชัดก่อนเผยแพร่.

ลำดับตรวจต่อบนเครื่องจริง: เล่นทางหลักและทางลับอย่างละรอบ → ลองตอบผิด/ใบ้/ปิดปริศนา → กระโดดพร้อมเดินสองนิ้ว → เก็บตราแล้วreload/Continue → เตรียมออฟไลน์จนพร้อม ปิดทุกแท็บ เปิดAirplaneModeแล้วเข้าใหม่ → เล่นซ้ำหลังจบและตรวจDashboard. หากต้องใช้ชุดใหม่กับเว็บจริง ต้องอนุมัติpush/deployรอบนี้ก่อน; อย่าล้างข้อมูลเว็บไซต์เพื่อรับรุ่นใหม่.

## ไฟล์ที่แก้

- `main.js`: ทางลับ/ปริศนา/บันทึกตรา/หยุดและคืนฟิสิกส์/ข้อความแผนที่และDashboard; `index.html`: modalและปุ่มHUD; `style.css`: ปุ่มและlayoutmodal.
- `offline-client.js`, `tools/build-offline.cjs`: buildใหม่; `service-worker.js`, `offline-manifest.json`: สร้างใหม่จากไฟล์จริง.
- `tests/discovery-adventure.test.cjs`, `tests/helpers/game-harness.cjs`: ตรวจระบบใหม่; `tests/play-round12-manual.html/.js`, `tests/serve-round12.cjs`: harnessเฉพาะlocalhost. ไฟล์ทดสอบเดิมบางรายการเปลี่ยนqueryรอบ11→12; รายชื่อทุกไฟล์อยู่ในevidence/source-verification.json.
- `AGENTS.md`, `PROJECT_CONTEXT.md`, `CHANGELOG.md`, `AUDIT_REPORT.md`, `TEST_PLAN.md`, `VOCABULARY.md`, `README.md` และรายงานนี้: ข้อกำหนด/วิธีตรวจ/สถานะ. มีAGENTSที่workspaceบันทึกข้อกำหนดถาวรด้วย.

ZIPประกอบด้วยโฟลเดอร์arcade (ซอร์สและruntime), evidence (ผลTAP/JSON/DOM/UI), รายงาน และภาพตัวอย่าง. ไม่รวมmodelเครื่องมือสังเคราะห์เสียงขนาดใหญ่หรือข้อมูลผู้เล่นproduction. ออฟไลน์ต้องเปิดผ่านHTTPSหรือlocalhostเพื่อเตรียมไฟล์ก่อน; เปิดindexด้วยfile://ไม่รองรับservice worker.
