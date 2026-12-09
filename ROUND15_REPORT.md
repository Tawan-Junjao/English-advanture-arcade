# English Adventure Arcade — รอบ 15 สำหรับตรวจ

## อนุมัติเผยแพร่รอบ 15 — 10 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ15 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ15ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ15 SHA-256 d0edfb54b354f39ae0dcca4c80ef498dfe50412429d28219b7ca4afefddee352; BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; เก็บสาขา archive/arcade-before-round15-20261210 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. รถไฟอยู่ในหน่วยความจำเท่านั้น ไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked.

ผลlocalhost401/401 รถไฟ/Continue4fixture ปุ่มเดินกระโดด/เมฆ4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

9 ธันวาคม 2026 (Asia/Bangkok). **ยังไม่ push หรือ deploy**. พัฒนาต่อจาก production รอบ14 main `c5b3ccbf5377a1bf605bab011f0a7ecd24be481a` ซึ่งตรวจ remote ก่อนเริ่มแล้ว. สำเนางานอยู่ work/arcade-r15; ไม่เขียนทับ snapshot/ZIP รอบก่อนและไม่แตะ V8.

## สิ่งที่เพิ่มให้เล่น

**รถไฟคำศัพท์ในสวน** เปิดจากปุ่มใต้สวนเพื่อน ใช้คำและเสียงเดิมของ Arcade. เด็กฟังคำแล้วแตะภาพให้ขึ้นรถไฟทีละตู้ เริ่มจาก2ตัวเลือกแล้วเพิ่มเป็น3ตัวเลือก. ครบ3ตู้ให้กดออกเที่ยวสวน รถไฟเคลื่อนผ่านฉากสั้น ๆ และเลือกเล่นอีกชุดหรือพักเอง.

- หนึ่งชุดมี3คำไม่ซ้ำ หมุนใช้คำเดิม10คำเมื่อกดเล่นชุดต่อ ๆ ไป. ไม่เพิ่มคำศัพท์หรือไฟล์เสียง.
- ฟังซ้ำและใบ้ขอบสีทองได้. ตอบผิดภาพนั้นจางลงและลองใหม่ ไม่มีเวลาเร่ง ไม่มีหักคะแนน และไม่เล่นข้อถัดไปเอง.
- คำเขียนปรากฏบนตู้หลังเลือกถูกเท่านั้น. คำใหม่ยังไม่แสดงคำเฉลยก่อนตอบ.
- เพื่อนที่ช่วยกลับสวนแล้วปรากฏเป็นเพื่อนร่วมทาง. ถ้ายังไม่มีเพื่อนก็เล่นได้พร้อมดาวนำทาง.
- ภาพรถไฟใช้CSS/emojiเดิมของเครื่อง ไม่มีภาพภายนอกหรือdependencyใหม่. เคลื่อนที่ครั้งเดียว2.6วินาที ไม่มีloop; CSSรองรับ prefers-reduced-motion.
- เปลี่ยนหน้า/blur/pagehide/hiddenหยุดเสียงและภาพเคลื่อนไหว. กลับมาที่ข้อเดิมต้องแตะเล่นต่อ ไม่มีคิวเสียงเก่าเล่นเอง.
- รถไฟเป็นกิจกรรมเสริมในสวน ไม่เพิ่มปุ่มในฉากผจญภัยและไม่เป็นเงื่อนไขผ่านด่าน.

## การรักษาระบบและเซฟเดิม

กิจกรรมรถไฟอยู่ในหน่วยความจำเท่านั้น ไม่มีฟิลด์เซฟ รางวัล ledger สถิติ หรือmigrationใหม่. ไม่เปลี่ยนเหรียญ/ดาว/คำที่ผ่าน/unlocked/mastery/review/Monster/Gate/checkpoint/stage/ตัวละคร/audioSettings/cursor/unknown fields. การเล่นรถไฟไม่รวมใน Accuracy หรือ Mastery ของ Dashboard และเมื่อreloadจะกลับเมนู ไม่จำตู้ที่เล่นค้าง. ชุดคำเริ่มต้นอ้างอิงรอบผจญภัยเดิมและหมุนต่อในช่วงเปิดเกมนั้น.

คงkey `englishAdventureV11`, schemaVersion1, save-store.js, engine Phaser3.90.0, ตัวละครและ4ด่านเดิม. main.js เปลี่ยนแบบเพิ่ม78บรรทัดสำหรับกิจกรรมและจุดเชื่อมเมนู/วงจรพัก โดยไม่แก้ตรรกะฟิสิกส์/รางวัล/ด่านเดิม. การเดินพร้อมกระโดด เมฆ ดอกไม้ ทางลับ เพื่อน Gate/Monster/Book/Dashboard/Continue/Replay ยังคงอยู่.

เทียบไฟล์สำคัญ61ไฟล์ของเกมเดิมตรงbyte: ระบบเซฟ/เสียง/loader/Phaser/SWtemplate + PNG13 + MP341. นอกจากนี้ MP3fixtureเก่า3ไฟล์ก็คงเดิม รวมรายการตรวจprotected64ไฟล์. ไม่มีไฟล์เดิมถูกลบ.

BUILD `1153-r15` / release `1153-r15-ad2443a2d4b859da`; runtime64ไฟล์ รวม8,973,124bytes. Worker/manifestสร้างด้วย tools/build-offline.cjs. คงscopeตามpathname ไม่ล้างcache/เซฟ ไม่skipWaitingหรือforceactivate. การอัปเดตproductionต้องรออนุมัติรอบ15แยกต่างหาก.

## ผลทดสอบจริง — Node และ browser ในเครื่อง

| วิธีทดสอบ | ผลจริงและขอบเขต |
|---|---|
| Node regression | **401/401ผ่าน, 0fail, 0skip** รวมรถไฟ21กรณี และชุดเซฟ/รางวัลซ้ำ/Replay/Timer/Gate/Dashboard/เสียง/loader/offline/กิจกรรมเดิม |
| รถไฟใน Windows Chromium158 | สร้างfixtureด่าน1–4แล้วเล่นรถไฟ: ตอบผิด/ใบ้/กดซ้ำ/ปุ่มเก่าข้ามข้อหรือข้ามsession/พักและกลับเล่น/ครบ3คำ/เล่นอีกชุด/กลับContinue ผ่าน4กรณี |
| เซฟรถไฟ | rawlocalStorageก่อน/หลังรถไฟและContinueตรงทุกbyteทั้ง4fixture. Nodeตรวจครบข้อมูลสะสม/unknown fields, storageเขียนไม่ได้ และมีอีกแท็บเปลี่ยนเซฟโดยรถไฟไม่เขียนทับ |
| ปุ่มเดิน/กระโดดเดิม | Phaserจริง fixed-step60Hz + PointerEventสังเคราะห์ ผ่าน4ด่าน รวมปล่อยคนละนิ้ว/cancel/blur/stale pointer และrawfixtureไม่เปลี่ยน |
| เมฆและดอกไม้เดิม | ขึ้น/ขี่เมฆ/กระโดดเก็บครบ/reload/พักbackground ผ่าน4ด่าน ด้วยPhaserจริงและPointerEventสังเคราะห์. สถิติ/unknown fieldsคงเดิม |
| รถไฟบนจอจำลอง | **12/12กรณี**: 375×667,667×375,768×1024,320×568 ×3ข้อ. ปุ่มสูง92px กว้างอย่างน้อย78.4px ไม่ล้นแนวนอน; จอเตี้ยเลื่อนไปหาปุ่มได้. ไม่ใช่toolbarของSafariจริง |
| ภาพเกมปกติ | เปิดรถไฟจากหน้าเกมที่ไม่ใส่audit hooksและตรวจภาพปุ่ม/ตู้/คำตอบ. ดูCastlePathหลังcold-startพร้อมตัวละครและเมฆ |
| แคชเกมจริง | SHA-256 **64/64** ตรงmanifest ของรุ่นนี้ บน localhost:8782 scope /arcade/ |
| เสียงจากแคช | decode/play **41/41** ผ่านAudioContextในWindows เมื่อปิดfetchเสียง: networkRequests0, Piper41, systemfallback0, rawfixtureตรงเดิม |
| เปิดเกมใหม่ออฟไลน์ | ปิดทุกแท็บ8782 หยุดserverจริงและตรวจECONNREFUSED เปิดแท็บใหม่เข้าเมนูได้ เล่นรถไฟDOG/FISH/APPLEจนจบ Continueเข้าCastlePathและreloadสำเร็จ Settingsเกม64/เสียง41พร้อม |
| Dashboardหลังcold | 137เหรียญ42ดาว14คำ3ปลดล็อก Accuracy80% Mastery62% Monster75%; reloadแล้วDOMตรงเดิม. หลังcoldตรวจUI ไม่อ่านrawเซฟซ้ำ |
| Consoleหลังcold | ไม่พบerror/warningในรายการlogที่เครื่องมือเก็บ |
| เทียบไฟล์ | source-comparison.jsonแสดงhash/ขนาด/รายการเพิ่มและแก้ เทียบproduction14; protected64ตรงเดิม ไม่มีไฟล์ถูกลบ |

การทดสอบ browser ใช้หน้า tests/play-round15-manual.html เฉพาะ127.0.0.1:8782 พร้อมbackup rawของoriginทดสอบก่อนใส่fixture. อ่านhashmainจากmanifestก่อนใส่audit hooksในสำเนาในหน่วยความจำ; runtimeที่ส่งผู้เล่นไม่มีtest hooks. ผลเกมผจญภัยแบบfixed-stepและPointerEventสังเคราะห์ไม่ใช่การกดสองนิ้วจริง.

เสียง41ไฟล์ผ่านการถอดรหัสและจบการเล่นผ่านAPI ไม่ใช่การฟังประเมินความชัดทุกไฟล์โดยมนุษย์. หลังcold รถไฟทดสอบผ่านUIและไม่พบข้อความเสียงผิดพลาด; ไม่ได้เก็บcompletionของทุกเสียงในขั้นcoldนั้น.

## ปัญหาที่พบและแก้ระหว่างทำ

- สคริปต์ประกอบซอร์สทำให้ตัวเลือกหลายปุ่มถูกเลือกด้วยตัวเลือกเดี่ยว จึงเกิดforEach error. Nodeจับได้ก่อนส่งbrowser; แก้ตัวเลือกกลับเป็นรายการปุ่มและตรวจผ่าน401/401.
- หนึ่งassertionของtestsเทียบArrayจากVMคนละrealm แก้การแปลงfixtureในการทดสอบ ไม่แก้เกมเพื่อให้ผ่าน.
- เซิร์ฟเวอร์ที่เริ่มในsandboxเข้าจากbrowserไม่ได้ จึงหยุดแล้วเปิดเซิร์ฟเวอร์เฉพาะ127.0.0.1ผ่านช่องทางที่อนุญาต. หน้าerrorของIABเป็นdataURLที่URLpolicyไม่ให้ควบคุม จึงปล่อยหน้าerrorไว้และเปิดHTTPlocalhostใหม่หลังserverพร้อม; ไม่ข้ามcertificate/security warning และไม่เปลี่ยนsecurity settings.
- หลังตรวจcoldหยุดserverไว้ และปิดแท็บเกมทดสอบแล้ว. ไม่เปลี่ยนเว็บจริงหรือเซฟผู้เล่นจริง.

## ยังไม่ได้ทดสอบจริง

- Safari/iPhone/iPad, นิ้วจริง, toolbar/safe area และการเลื่อนหน้า/กดปุ่มบนเครื่องเหล่านั้น.
- AirplaneModeจริง, restartbrowser/OS, การขัดจังหวะเสียงจากโทรศัพท์/สลับแอปจริง. การยิงblurจากharnessไม่ทดแทนสิ่งเหล่านี้.
- การรับรุ่น15ในproduction profile, แคชproductionขณะตัดnetwork, เซฟผู้เล่นจริงทุกเครื่อง และrollback.
- เปิด reduced-motion ในOSจริง: ตรวจCSSว่ามีกติกาปิดanimation แต่ยังไม่ได้ทดสอบสวิตช์บนiOS.
- เด็กอนุบาลเล่นจริง ความสนุก ระดับความยากและผลเรียนรู้. รูปemojiอาจต่างตามOS. ยังไม่อ้างว่าพิสูจน์ว่าเด็กอยากเล่นต่อมากขึ้น.
- ภารกิจเพื่อน/ทางลับ/Monster/Gateผ่านNode regressionรอบนี้; ไม่ได้เล่นทุกภารกิจครบทุกด่านแบบเวลาจริงโดยคนซ้ำในbrowser.

## ไฟล์ที่แก้

- main.js — รถไฟ3คำ/คำใบ้/กันกดซ้ำและปุ่มเก่า/วงจรพัก/เมนู; เพิ่ม78บรรทัด.
- index.html, style.css — หน้ารถไฟ ตู้และราง ปุ่มภาพใหญ่ และanimationครั้งเดียว.
- offline-client.js, tools/build-offline.cjs — BUILDรอบ15; offline-manifest.json/service-worker.jsสร้างใหม่.
- tests/garden-train.test.cjs, helpers/game-harness.cjs, play-round15-manual.html/.js, round15-train-checks.js, serve-round15.cjs. ชุดทดสอบเก่าในสำเนารอบ15อัปเดตqueryให้ตรงBUILD.
- AGENTS.md, PROJECT_CONTEXT.md, CHANGELOG.md, AUDIT_REPORT.md, TEST_PLAN.md, VOCABULARY.md, README.md, OFFLINE_GUIDE.md, SAFARI_DEVICE_CHECKLIST.md และรายงานนี้.

## วิธีทดลองชุดตรวจ

แตกZIP เปิดterminalในโฟลเดอร์arcade รัน `node tests/serve-round15.cjs` แล้วเปิด `http://127.0.0.1:8782/arcade/`. เลือกปุ่ม **🚂 รถไฟคำศัพท์ • เล่น 3 คำ** ใต้สวนเพื่อน. ไม่ต้องมีเพื่อนที่ปลดล็อกก่อน. เปิดออนไลน์/localserverครั้งแรกให้Settingsเตรียมเกม64ไฟล์และเสียง41ไฟล์ก่อนทดสอบออฟไลน์.

อย่าเปิดด้วยfile:// และอย่าใช้หน้าtestsกับเซฟเล่นจริง. เซฟlocalhostพอร์ตนี้แยกจากGitHub Pages. รุ่นเว็บยังคงรอบ14; รอบ15นี้เป็นZIPให้ตรวจเท่านั้น.

