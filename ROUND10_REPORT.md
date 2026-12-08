# English Adventure Arcade — รายงานรอบที่ 10

## อนุมัติเผยแพร่รอบ10 รวมภาพรอบ9 — 8 ธันวาคม 2026

เจ้าของอนุมัติpush/deployรอบ10รวมภาพรอบ9โดยเก็บรุ่นเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความห้ามเผยแพร่รอบ9/10ในประวัติด้านล่าง. ใช้runtimeตรงZIPรอบ10 SHA-256 8b352334181b60078db8f6b9d56edfaa421cfeda49a60ebbfc2acc665b74a7a2; BUILD1153-r10/release1153-r10-ef96aaac94a9f53e/64ไฟล์. ไม่มีการแก้runtimeเพิ่มเติมเพื่อเผยแพร่.

ฐานmainก่อนเผยแพร่=0040b64a41a54f9083db38b0acb28d7d42ebd80d; เก็บสาขา archive/arcade-before-round10-20261208 และZIPรอบ8เดิม. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schema1. ห้ามresetเซฟ/cache, forceactivateworker, เปลี่ยนorigin/pathหรือแตะV8. เอกสารชุดนี้ปรับสถานะอนุมัติเท่านั้น; ผลเว็บจริงให้ดูรายงานหลังเผยแพร่แยกจากผลlocalhost294/294. Safari/iPhone/iPadจริงและเด็กเล่นจริงยังไม่ได้ตรวจ.

วันที่ 8 ธันวาคม 2026 · ชุดตรวจในเครื่อง ยังไม่ push/deploy

## สิ่งที่เพิ่ม

| ส่วน | พฤติกรรมใหม่ |
|---|---|
| เป้าหมายระหว่างทาง | ลองเก็บ3เหรียญในแต่ละด่าน เห็นเหรียญเปลี่ยนสีทีละช่องและข้อความฉลองเมื่อครบ ไม่บังคับเก็บครบเพื่อผ่าน |
| ตราประจำด่าน | หน้าหลักและหน้าจบแสดงเส้นทาง4ด่าน ด่านที่กำลังเล่นและตราที่ผ่านแล้ว ให้เห็นความก้าวหน้า |
| กระโดด | รับการกดเร็วหรือช้าคลาดเล็กน้อย ก่อนลงพื้น140ms/หลังพ้นขอบ100ms โดยไม่เพิ่มการกระโดดกลางอากาศซ้ำ |
| ทบทวนชุดเล็ก | ครั้งละ2–3คำที่ปลดล็อก ไม่ซ้ำในชุด มีหน้าจบ และให้เลือกเล่นอีกชุดหรือพัก |
| การตอบสนอง | ข้อความเก็บเหรียญและดาวฉลองสั้น ๆ ไม่ขวางปุ่ม และเคารพการตั้งค่าลดการเคลื่อนไหว |

ใช้ภาพน่ารักรอบ9เดิม. ความตั้งใจคือให้เด็กเห็นเป้าหมายใกล้ตัวและความสำเร็จบ่อยขึ้น พร้อมจุดพักชัดเจน; ยังไม่มีผลสังเกตเด็กเล่นจริงเพื่อยืนยันความสนุก.

## ฐานและการรักษาข้อมูล

- ฐานงานคือชุดตรวจรอบ9 (1153-r9p1-965a6ea43c7cd36d) ซึ่งต่อจากproductionรอบ8. ตรวจremote/mainรอบนี้ยังเป็น0040b64a41a54f9083db38b0acb28d7d42ebd80d. ไม่เขียนremoteและไม่แตะV8.
- ชุดใหม่ BUILD=1153-r10; release=1153-r10-ef96aaac94a9f53e; runtime64ไฟล์/8,908,545bytes.
- ใช้key englishAdventureV11/schemaVersion1เดิม ไม่reset/migrateเพิ่ม ไม่เพิ่มฟิลด์เซฟ. เป้าหมายและตราอ่านจากledgerเดิม; reviewSessionและjumpAssistอยู่ในหน่วยความจำ.
- รางวัลคงจำนวน/ID/ตำแหน่งเดิม; ไม่มีbonusเมื่อครบ3เหรียญ. คงContinue/Replay, สถิติ, mastery, audioSettingsและunknown fields. เซฟเก่าที่ไม่มีประวัติเหรียญรายจุดยังมีข้อจำกัดย้อนหลังเดิม ไม่เดาจากยอดรวม.
- save-store, boot/scene loader, audio controller/manifest/ไฟล์เสียง41, ภาพ13และvendor/SWtemplate รวม66ไฟล์ตรงbyteรอบ9. ตรวจโค้ดWORDS, Monster/ParentDashboard, geometry/rewardของฉากและContinue/Replayตรงฐาน.
- แคชรุ่นใหม่สร้างด้วยtools/build-offline.cjs คงscope/path/hash/MIMEเดิม ไม่ล้างแคชเก่า/เซฟและไม่บังคับskipWaiting.

## ไฟล์ที่แก้

| ไฟล์ | การเปลี่ยน |
|---|---|
| main.js | เป้าหมายเหรียญ/ตรา/feedback, jump buffer/coyote, ชุดทบทวนสั้นและหน้าจบ, ป้องกันcallbackค้าง |
| index.html | โครงหน้าตรา เป้าหมาย ฉลอง และปุ่มทบทวน/พัก; queryรุ่นใหม่ |
| style.css | สี/ขนาดตราและเป้าหมาย ดาวฉลอง/ข้อความเก็บของ รองรับจอเล็กและreduced motion |
| offline-client.js, tools/build-offline.cjs | BUILD/query1153-r10 |
| service-worker.js, offline-manifest.json | สร้างใหม่จากซอร์สและhashชุดใหม่ |
| tests/playful-progress.test.cjs | เพิ่ม31กรณีด้านเป้าหมาย รางวัล กระโดด ชุดทบทวนและข้อมูล |
| tests/helpers/game-harness.cjs, safari-readiness.test.cjs | เปิดจุดตรวจและปรับการตรวจให้ยืนยันการลงพื้นก่อนกระโดดรอบถัดไป |
| tests/audio-assets.test.cjs, boot-offline-client.test.cjs | queryตรงรุ่นใหม่ |
| tests/play-round10-manual.html/js, serve-round10.cjs | ตรวจเบราว์เซอร์localhostด้วยfixtureและเก็บหลักฐาน |
| tests/safari-round8-manual.html/js, visual-round9-manual.html/js | อัปเดตqueryสำหรับตรวจชุดนี้; เป็นเครื่องมือเดิมในชุดซอร์ส |
| AGENTS.md, PROJECT_CONTEXT.md, CHANGELOG.md, TEST_PLAN.md, VOCABULARY.md, ROUND10_REPORT.md | สถานะ กติกาถาวรและผลตรวจ |

รายการทุกไฟล์พร้อมSHA-256อยู่evidence/source-verification.json. เก็บZIPรอบ9เดิมไว้และตรวจhashยังตรง36f5242c853db0142e7478ac2227d3fddfe8b313169d5c428830c8e1fa0fed09.

## ทดสอบจริงในรอบนี้

| การตรวจ | ผล/ขอบเขต |
|---|---|
| Node regression | **294/294 ผ่าน**, 0ข้าม ครอบคลุมsave/rewards/replay/Monster/Gate/audio/offline/loaderและ31กรณีใหม่ |
| เป้าหมายเหรียญ | Phaserจริงครบ4ด่าน โดยharnessย้ายheroไปแตะเหรียญ ตรวจ3/3 ยอดตรง ไม่มีbonus และunknown fieldsคงเดิม |
| เดินพร้อมกระโดด | PointerEventสังเคราะห์ครบ4ด่าน รวมปล่อยนิ้ว/นิ้วซ้อน/cancel/blur/stale release และrawเซฟfixtureตรงเดิม |
| ชุดทบทวน | เบราว์เซอร์ตอบ3คำไม่ซ้ำ/กดซ้ำไม่เพิ่มสถิติ; reviewTotal10→13, correct8→11; หยุดที่หน้าจบ/ไม่เขียนเซฟเพิ่มเอง |
| หน้าจอ | iframeจำลอง375×667,667×375,768×1024 ×4ด่าน =12กรณี ผ่าน; canvasอยู่เหนือcontrols ปุ่มสูง76/64/92px ตามขนาด |
| แคชชุดสุดท้าย | SHA-256ตรง64/64 และSettingsรายงานพร้อม64ไฟล์ release 1153-r10-ef96aaac94a9f53e |
| เปิดใหม่ออฟไลน์ | ปิดทุกแท็บทดสอบพอร์ต8777 หยุดเซิร์ฟเวอร์จริง เปิดแท็บใหม่เข้าเมนู/ContinueCastlePath/reload/ParentDashboardได้ |
| ข้อมูลหลังเปิดใหม่ | UIแสดงcoins137/stars42/words14/review8จาก10=80%/Monster75%/masteryเฉลี่ย62%ตรงfixture; rawก่อนcoldตรงเดิม. ไม่อ่านหรือแก้เซฟผู้เล่นproduction |
| ออฟไลน์ทบทวน | ทดสอบผ่านUIบนพอร์ต8776ก่อนเก็บรายละเอียดซ่อนคำสั่งฟังในหน้าจบ: CAT/DOG/APPLEครบ3คำแล้วพักได้; ชุดสุดท้ายตรวจsummaryอีกครั้งบน8777 |
| เสียง | ไฟล์และcontrollerตรงรอบ9, แคช41ไฟล์เสียงรวมอยู่ใน64ที่hashผ่าน และregressionเสียงผ่าน. ไม่ได้ฟังโดยมนุษย์ครบ41ไฟล์ใหม่ในรอบ10 |

เบราว์เซอร์ที่ใช้คือ Windows Chromium158. หลักฐานJSONแยกในevidence/browser; tests.tapเป็นผลNode. การตรวจ4ด่าน/12viewportทำก่อนปรับซ่อนคำสั่งฟังที่หน้าจบทบทวน; หลังปรับรันNodeทั้งหมดใหม่ ตรวจreview/แคช/cold-openชุดสุดท้ายอีกครั้ง. ไม่ได้เปลี่ยนเกมด่านหรือปุ่มในขั้นนี้.

ระหว่างตรวจพบharnessรอheroลงพื้นเกินเวลาในiframeบางขนาด. แยกการตรวจlayout/reviewให้รอเพียงsceneพร้อม และเลื่อนiframeเข้าview; ผลสุดท้ายผ่าน. ไม่อ้างว่าการรอเฟรมในเครื่องมือทดสอบเป็นข้อผิดพลาดSafari.

## ยังไม่ได้ทดสอบจริง

- SafariบนiPhone/iPad, สองนิ้วจริง/ความรู้สึกของจังหวะกระโดด, toolbar/safe-areaขยายย่อ, สลับแอป/AudioContextจากOS, Airplane Mode, ปิดเปิดแอปbrowserหรือOS.
- อัปเกรดรอบ9→รอบ10บนโปรไฟล์production/หลายแท็บจริงและอุปกรณ์ที่มีเซฟผู้เล่นจริง. รอบนี้ไม่เผยแพร่.
- เด็กอนุบาลเล่นจริง ความเข้าใจเป้าหมาย ความสนุกและผลเรียนรู้. ควรให้ผู้ปกครองสังเกตช่วงเล่นสั้น ๆ ก่อนสรุปผล.

## เปิดชุดตรวจ

แตกZIP เข้าโฟลเดอร์arcade แล้วรัน:

    node tests/serve-round10.cjs 8776

เปิด http://127.0.0.1:8776/arcade/ . หน้าทดสอบอยู่tests/play-round10-manual.htmlและจะใช้เซฟจำลองเฉพาะlocalhostนี้. อย่าเปิดfile://เพื่อตรวจServiceWorker. การเปิดใหม่ออฟไลน์ต้องเตรียมครบ64/64ผ่านHTTPSหรือlocalhostก่อน.

สำหรับiPhone/iPad ต้องให้บริการโฟลเดอร์arcadeผ่านHTTPSในการทดสอบที่ได้รับอนุมัติ; ZIPนี้ยังไม่ได้อัปโหลดขึ้นเว็บ. ห้ามล้างข้อมูลเว็บไซต์เพื่อแก้การโหลดเพราะเซฟอยู่ในlocalStorage.
