# English Adventure Arcade — รอบ14 สำหรับตรวจ

## อนุมัติเผยแพร่รอบ 14 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ14 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ14ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ14 SHA-256 af29685a827587e4c989929927ef23f9031090abe2d20adb0664273cee3ee7bf; BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=93cee661ed46bd3ac95da3eb8aa20571c049fae9; เก็บสาขา archive/arcade-before-round14-20261209 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. Flagsดอกไม้ในledgerเดิมรักษาunknownfields/mastery/audioSettings/cursor.

ผลlocalhost380/380 เมฆ/ดอกไม้/ภารกิจเดิม4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

9 ธันวาคม 2026 (Asia/Bangkok). **ยังไม่ push หรือ deploy**. ฐาน production R13 main `93cee661ed46bd3ac95da3eb8aa20571c049fae9`. ตรวจremote/branch/HEAD/statusก่อนทำ สำเนางานใหม่แยกจากซอร์สเผยแพร่และZIPเดิมทั้งหมด. ไม่มีงานในV8.

## สิ่งที่เล่นเพิ่มได้

**กระโดดขึ้นเมฆ ขี่ไปเก็บดอกไม้ แล้วนำกลับสวนเพื่อน** ในทั้ง4ด่าน. เมฆรอเด็กขึ้นก่อนออกเดินทางไปกลับช้า ๆ ใช้ปุ่มเดินและกระโดดเดิม ไม่มีปุ่มเพิ่ม. แต่ละด่านมีดอกไม้3ดอก และสี/สัญลักษณ์ต่างกัน: สวนสีชมพู สะพานฟ้า ถ้ำคริสตัล และสวนปราสาท.

เด็กกระโดดไปหาดอกไม้กลางอากาศ ลงพื้นแล้วลองใหม่ได้ ไม่มีเวลาเร่งหรือค่าปรับจากกิจกรรมนี้. ครบ3ดอกจะเห็นสวนในด่านบาน และสวนหน้าแรกเปลี่ยนต้นอ่อนเป็นดอกไม้ของด่านนั้น. รวม12ดอกในรอบผจญภัยปัจจุบัน. เป็นกิจกรรมเสริม เดินทางหลัก ช่วยเพื่อน ฟังคำ และสำรวจทางลับได้ตามเดิม.

Reload/Continueจำดอกไม้ที่เก็บแล้ว; เมฆกลับจอดที่ท่าและรอขึ้นใหม่. Replayหลังจบเกมเริ่มดอกไม้รอบใหม่ตามกติกาเดิม โดยคงความก้าวหน้าเรียนรู้สะสม. ไม่ได้เพิ่มคำศัพท์ใหม่.

## รักษาเกมและเซฟเดิมอย่างไร

- คงkey englishAdventureV11/schemaVersion1และsave-store.jsเดิม. เพิ่มเฉพาะรหัสstageN.flower.0/1/2ในรายการรางวัลของรอบเดิม. ไม่เพิ่มmigration/reset และไม่อนุมานดอกไม้ย้อนหลังจากยอดเหรียญ.
- saveสำเร็จก่อนเก็บดอกไม้; quota/conflictล้มเหลวคืนรายการในหน่วยความจำแล้วให้ลองใหม่ ไม่ลบหรือเขียนทับเซฟอีกแท็บ. กิจกรรมไม่เปลี่ยนcoins/stars/words/unlocked/mastery/review/Monster/Gate/audioSettings/cursor/unknownfields.
- เพิ่มตัวรองรับที่เคลื่อนที่ในช่วงต้นของด่านโดยไม่ย้ายแท่น/จุดรางวัล/ประตูเดิม. คงความเร็วตัวละคร แรงกระโดด-620 แรงโน้มถ่วง1400 และhitboxเดิม. ตรวจสัมผัสบนเมฆจริงก่อนอนุญาตกระโดด.
- blur/pagehide/hiddenหยุดเมฆจนแตะใหม่; modal/ออกหน้า/จบด่านไม่เดินเมฆต่อ. ไม่มีเสียงใหม่มาขัดการฟังคำ. เมฆเป็นส่วนการเล่น ไม่เพิ่มการส่ายตกแต่งหรือเอฟเฟกต์กระพริบ.
- protected61ไฟล์ตรงbyteproduction13 รวมPNG13/MP3ช้าทั้ง41, loader, Phaser3.90.0, save-store, audio และSWtemplate. Runtime64ไฟล์8,962,852bytes; BUILD1153-r14 / release1153-r14-c3912b659ed30d3b. SW/manifestสร้างใหม่ด้วยbuild-offline ไม่มีล้างcache/localStorageหรือforceactivate.

## ผลที่ทดสอบจริง

| วิธี | ผลและขอบเขต |
|---|---|
| Node automated tests | 380/380ผ่าน: เซฟ/unknownfields/duplicate/reload/replay/quota/conflict, Dashboard, Timer, เสียง/Safari-stateจำลอง, loader/offline, ภารกิจเดิม และชุดเมฆใหม่26กรณี |
| Windows Chromium158 + Phaser3.90.0จริง | ขึ้นเมฆจากจุดเริ่มด้วยปุ่มเดิมทั้ง4ด่าน; เมฆพาฮีโร่60pxใน60teststeps; กระโดดเก็บ3ดอกด้วยPointerEventสังเคราะห์, backgroundหยุดและแตะเล่นต่อผ่าน |
| บันทึกดอกไม้ | ทั้ง4ด่านเก็บครบ/reloadดอกไม้ไม่กลับมา; rawเซฟหลังreloadตรงเดิม; สถิติและunknownfieldsไม่เปลี่ยน. เซฟนี้เป็นfixtureเฉพาะlocalhost |
| Regressionการเล่นเดิม | เดินพร้อมกระโดด/ปล่อยแต่ละนิ้ว4ด่าน ภารกิจช่วยเพื่อน4ด่านและทางลับ/ปริศนา4ด่านผ่าน. ใช้fixed60Hzและsyntheticpointers ไม่ใช่นิ้วจริง |
| ขนาดหน้าจอจำลอง | 375×667,667×375,768×1024: HUD/ปุ่ม12กรณีและสวน/คู่มือ12กรณีผ่าน. ปุ่มเดิน/กระโดดสูง64–76px; ปุ่มเพื่อน44px |
| CacheStorageจริง | hash64/64ตรงmanifest รวมภาพ13และเสียง41; scope /arcade/ ที่localhost8781 |
| เสียงจากแคชจริง | เล่น/ถอดรหัสLJSpeech41/41เมื่อปิดfetchของเสียง, network0, systemfallback0 และrawเซฟไม่เปลี่ยน. ไม่ใช่การฟังประเมินความชัดทุกคำโดยมนุษย์ |
| เปิดเกมใหม่ออฟไลน์ | ปิดแท็บ8781ทั้งหมด หยุดserverจริง ตรวจfetchได้ECONNREFUSED แล้วเปิดแท็บใหม่: เมนู/สวน3ดอก/ContinueCastlePath/reload/Settings64+41ผ่าน. Dashboard137เหรียญ42ดาว14คำ3ปลดล็อกAccuracy80%/Mastery62%/Monster75%ตรงfixture. หลังcoldอ่านUI ไม่อ่านrawเซฟซ้ำ |
| เทียบไฟล์ | protected61ไฟล์ตรงproduction13 ไม่มีลบไฟล์เดิม; รายการเต็มsource-comparison.json และตรวจทุกentryของZIPแยกในPACKAGE_VERIFICATION |

พบระหว่างพัฒนา: ระดับเมฆร่างแรกสูงเกินระยะกระโดดเดิม จึงปรับเฉพาะเมฆใหม่เป็นy365และดอกไม้เป็นy270/220/240ก่อนทดสอบเบราว์เซอร์. ผลหลังปรับเก็บได้ทั้ง4ด่าน. Nodeครั้งแรกมี4assertionsต่างrealmในtestharness แก้การเปรียบเทียบfixtureแล้วผ่านทั้งหมด; ไม่แก้ระบบเซฟเพื่อให้testผ่าน. การรอผลlayoutครั้งหนึ่งเลือกชื่อfieldผิด อ่านผลจริงจากหน้าแล้วพบผ่าน12กรณี.

## ยังไม่ได้ทดสอบ

SafariบนiPhone/iPadจริง, สองนิ้วจริง, toolbar/safeareaของSafari, AirplaneMode, browser/OSrestart, อัปเกรดproductionR13→R14, เว็บproductionขณะตัดnetwork, เกมครบ4ด่านแบบต่อเนื่องด้วยคน, เด็กอนุบาลเล่นจริง และการฟังประเมินเสียงทุกไฟล์โดยมนุษย์. ไม่มีข้อสรุปว่าความสนุกหรือผลเรียนรู้ดีขึ้นจากการทดลองกับเด็กแล้ว. Emojiอาจต่างตามOS. ต้องใช้SAFARI_DEVICE_CHECKLIST.mdก่อนอ้างว่าผ่านบนอุปกรณ์จริง.

## ไฟล์ที่แก้

- main.js: เมฆ/ดอกไม้/การสัมผัสบนแท่นเคลื่อนที่/วงจรพักและกลับเล่น, สวนและDashboard.
- index.html/style.css: แสดงดอกไม้ในสวนและDashboard; คงปุ่มเดิม.
- offline-client.js/tools/build-offline.cjs: versionรอบ14; service-worker.js/offline-manifest.jsonสร้างใหม่.
- tests/cloud-garden.test.cjs, helpers/game-harness.cjs, play-round14-manual.html/.js และserve-round14.cjs. อัปเดตqueryversionของชุดทดสอบเดิมในสำเนารอบ14ให้ตรงruntime.
- AGENTS.md, PROJECT_CONTEXT.md, CHANGELOG.md, AUDIT_REPORT.md, TEST_PLAN.md, VOCABULARY.md, SAFARI_DEVICE_CHECKLIST.md, README.md และรายงานนี้.

รายละเอียดรายไฟล์และhashอยู่evidence/source-comparison.json. แหล่งอ้างอิงการพาตัวละครบนแท่นเคลื่อนที่: [Phaser3.90.0 Arcade Body friction](https://docs.phaser.io/api-documentation/3.90.0/class/physics-arcade-body); vendorยังเป็น3.90.0เดิม.

## ทดลองชุดนี้

แตกZIP เปิดterminalในโฟลเดอร์arcade รัน node tests/serve-round14.cjs แล้วเปิด http://127.0.0.1:8781/arcade/. ต้องใช้HTTP localhostหรือHTTPS; เปิดindex.htmlด้วยfile://ไม่รองรับออฟไลน์. เมื่อSettingsแสดงครบ64ไฟล์ จึงทดสอบเปิดใหม่แบบออฟไลน์ได้. เซฟlocalhostแยกจากเว็บจริง. หน้าtests/play-round14-manual.htmlใช้fixtureทดสอบเท่านั้น ไม่ควรใช้กับเซฟเล่นจริง.

เว็บสาธารณะยังเป็นR13; ชุดนี้พร้อมให้เจ้าของตรวจ ก่อนมีคำอนุมัติpush/deployรอบ14แยกต่างหาก.
