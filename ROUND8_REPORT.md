# รายงานรอบที่ 8 — English Adventure Arcade

## ชุดเผยแพร่รอบ8 — อนุมัติ 8 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy รอบ8 ในแชท Arcade โดยเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำสั่งนี้แทนข้อความห้ามเผยแพร่รอบ8ในประวัติด้านล่าง. ใช้ runtime จาก ZIP English-Adventure-Arcade-Round8-Review.zip (SHA-256 ebdf88dc8f604faf98d9e3d498ad3081b6d293ab36f53ce96ff91bacdcd5bbf4) ตรง byte ทุกไฟล์; BUILD1153-r8p1 / release1153-r8p1-b7d3dac3d8a87515.

ฐานก่อนเผยแพร่ main e0ffca0766424dcbbc18bdc0ddca25568530ab83 เก็บที่ archive/arcade-before-round8-20261208 และ ZIPรอบ7p1เดิม; รักษา URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. ไม่ล้าง cache/เซฟ ไม่ force reload/skipWaiting ไม่แก้V8. ชุดเผยแพร่ต่างจากชุดตรวจเฉพาะเอกสารสถานะอนุมัติและ DEPLOYMENT_ROUND8.md.

Node263/263, Windowsเสียง41/แคช61/PointerEventจำลอง4ด่าน/เปิดใหม่เมื่อหยุดlocalhost ผ่านในชุดตรวจ. ผลหลังเผยแพร่ต้องตรวจแยก; ยังไม่ทดสอบSafari/iPhone/iPadจริง สองนิ้วจริง toolbar Airplane Mode หรือrestartแอป/OS ดู SAFARI_DEVICE_CHECKLIST.md.

8 ธันวาคม 2026 • ชุดตรวจในเครื่อง • **ยังไม่ push / merge / deploy รอบ8**

## ผลงาน

รวมการแก้ MIME จาก production รอบ7p1 แล้ว พร้อมการจัดการปุ่มหลาย pointer และ lifecycle เสียงสำหรับเตรียมตรวจ Safari. BUILD **1153-r8p1**, release **1153-r8p1-b7d3dac3d8a87515**. ผลด้านล่างผ่านในสภาพแวดล้อมที่ระบุ แต่ **ยังไม่ใช่การรับรอง iPhone/iPad จริง**.

ฐานเผยแพร่ที่เทียบ: main e0ffca0766424dcbbc18bdc0ddca25568530ab83 (ตรวจ GitHub แบบอ่านอย่างเดียว 8 ธันวาคม). checkout งานยังอยู่ main/HEAD f98e2d8d7b36a6920cde805f128e75395557134f พร้อมงาน R1–R8 ที่ยังไม่ commit; เทียบผลสุดท้ายกับ snapshot production outputs/round7-published/arcade ทุกไฟล์ และไม่ลบไฟล์เดิม. ไม่แตะ repository/workspace V8 และไม่เปลี่ยนเว็บจริง.

## ไฟล์ที่เปลี่ยน

| กลุ่ม | ไฟล์และเหตุผล |
|---|---|
| การควบคุม | main.js: ติดตาม pointerId แยกปุ่ม, ป้องกัน release เก่า/นิ้วที่สอง, ปล่อยปุ่มเมื่อเปลี่ยนหน้า/background, ปลดล็อกเสียงใน pointerdown |
| เสียง | audio-controller.js: รอ async resume สูงสุด1500ms, retryได้, หยุดคิวเมื่อ contextพัก/ปิด, ป้องกันเสียงเก่าเริ่มทีหลัง |
| รุ่น/แคช | index.html, offline-client.js, tools/build-offline.cjs, offline-manifest.json, service-worker.js: build/queryใหม่และสร้างmanifest/workerจากซอร์ส |
| MIMEที่รวม | tools/service-worker-template.js และ tests/offline-game.test.cjs นำการแก้จากรอบ7p1มาใช้ ตรง byte production จึงไม่ปรากฏเป็นไฟล์ต่างเมื่อเทียบ production |
| Tests | ใหม่ tests/audio-safari-states.test.cjs (10), safari-readiness.test.cjs (19), safari-round8-manual.html/.js และ serve-round8.cjs; ปรับ version expectation ใน audio-assets.test.cjs และ boot-offline-client.test.cjs |
| เอกสาร | AGENTS, PROJECT_CONTEXT, CHANGELOG, AUDIT_REPORT, TEST_PLAN, VOCABULARY, OFFLINE_GUIDE; เพิ่ม ROUND8_REPORT และ SAFARI_DEVICE_CHECKLIST. เก็บ DEPLOYMENT_ROUND7 เดิม |

รายการทุกไฟล์/hash/ความต่างจาก production อยู่ package-manifest.json และ round8-vs-production.diff ใน ZIP. ไฟล์ save-store.js, CSS, Phaser/vendor, ภาพ10, MP3ช้า41, audio manifests, boot-loader และ scene-loader รวมไฟล์ป้องกัน61ไฟล์ตรง byte production. ไม่เปลี่ยน WORDS/ด่าน/รางวัล/สูตรสถิติ/เนื้อหาเกม.

## ทดสอบจริงใน Node (จำลอง browser APIs)

Windows / Node v24.22.3: **263/263 ผ่าน**, fail/skip0 (production234 + R8ใหม่29).

- ปุ่มเดิน+กระโดดทั้ง4ด่าน, ปล่อยแยกนิ้ว, นิ้วสองนิ้วปุ่มเดียว, pointercancel/lostpointercapture, releaseเก่า, captureล้มเหลว, duplicate pointerdown, เปลี่ยนหน้า/background.
- resumeสำเร็จช้า/ปฏิเสธ/ไม่settle, timeoutและแตะใหม่, cancel/hiddenระหว่างรอ; context interrupted/suspended/closed และหยุดระหว่างช่องว่างอักษร. กรณี interrupted ของ iOS เป็น mock.
- MIME audio/mp3, Audio/MP3; charset=binary และ audio/mpeg รับครบ61; MIMEปลอม/HTML/bytesเสียถูกปฏิเสธพร้อมSHA-256. ตรวจ range206, scope, partial/repair, updateผิดคงแคชเก่า, quota/storage-denied.
- Regressionเดิมครบ: เซฟเก่า/unknown fields/storage error/conflict, รางวัลและ replay, review/Dashboard, Monster timer/คิว, Gate/boot/scene/audioและไฟล์เสียง.

## ทดสอบจริงในเบราว์เซอร์ Windows

ChatGPT in-app browser รายงาน Chromium158; originแยก http://127.0.0.1:8772/arcade/. ใช้ fixture เท่านั้น ไม่แก้เซฟผู้เล่นบนโดเมนจริง. หลักฐาน JSON อยู่ evidence/browser/ และ browser-observations.json.

| สิ่งที่ตรวจ | ผลจริงและขอบเขต |
|---|---|
| ควบคุมทั้ง4ด่าน | Phaser/physicsจริง ตำแหน่ง Xเพิ่มและ Yลดเมื่อเดิน+กระโดด, ปล่อยเดินหยุด; PointerEventสังเคราะห์ ทดสอบนิ้วสองตัว/ยกเลิก/blur/stale release; rawเซฟแต่ละด่านตรงเดิม |
| เสียงครบชุด | WebAudio decode/playจนจบ41/41 ทั้งออนไลน์และปิด fetchเสียง; Piper41 ระบบ0, rawเซฟไม่เปลี่ยน. รอบออนไลน์มีแคชพร้อมแล้วจึง networkRequests0; ไม่อ้างว่าเป็น fresh download41 |
| สะกด APPLE | A,P,P,L,E ครบ ตัวซ้ำไม่หาย; gapหลัง ended 358.8–364.1ms จากค่า350ms; ระบบสำรอง0 |
| ยกเลิก/พักเสียง | cancelหลังเริ่มA มีprimary1/system0 ไม่เริ่มอักษรถัดไป; เรียก AudioContext.suspend จริงทำให้คิวหยุดและneeds-tap; แตะใหม่เล่นCATจบ context=running. ไม่ใช่การรับสาย/สลับแอปบนiOS |
| แคชเกม | SHA-256ตรง61/61 ก่อนและหลัง cold start. Local serverส่ง audio/mp3 เช่น Pages |
| อัปเดตแคชเก่า | พบ1153-r8เดิมขึ้นข้อความรอปิดทุกแท็บ; ปิด/เปิดแล้วรับ1153-r8p1 ไม่ล้างข้อมูล/ไม่force reload |
| เปิดใหม่ออฟไลน์ | ปิดทุกแท็บlocalhost หยุดprocessserverจริง (HTTP probeเชื่อมต่อไม่ได้) เปิดแท็บใหม่ /arcade/ ได้เมนู/Continue Castle Path/ภาพ/reload/Dashboard. ลองปุ่ม A–Z ไม่มีnoticeข้อผิดพลาด; ไม่ได้เก็บ completionรายอักษรในเกมจริงรอบcold start |
| เซฟหลังเปิดใหม่ | rawJSONก่อน/หลังตรงทุกbyte:137เหรียญ42ดาวwords14, stage4, mastery, review8/10, monster9/12, cursor, reward ledger, rate.72และunknown fields. Dashboard80%/75%/62%ตรงfixture |
| ขนาดหน้าจอ | Stage4ที่375×667,667×375,768×1024 ปุ่มเดิน/กระโดดครบอยู่ในviewport สูง76/64/92pxตามลำดับ ไม่มีhorizontal overflow. เป็นdesktop viewport ไม่ใช่Safari toolbar/safe-areaจริง |

หน้าทดสอบรอบแรกเจอ workerรุ่นเก่าที่ค้างและการรอเฟรมแบบ70msสั้นเกินไป; แก้โดยรับอัปเดตตามขั้นตอนปกติและให้ harness รอเฟรมที่ความเร็วเป็น0 แล้วทดสอบครบ4ด่านผ่าน. ไม่เปลี่ยน physics เพื่อให้testผ่าน.

## สิ่งที่ยังไม่ได้ทดสอบจริง

- Safari บน iPhone/iPad ทุกรุ่น/OS; ไม่ได้กำหนดขั้นต่ำหรือกล่าวว่าผ่าน iOS.
- สองนิ้วจริง, ลากออกนอกปุ่ม, Safari toolbarยุบ/ขยาย, safe-area, หมุนเครื่อง, Home Screen.
- เสียงหลังรับสาย/Siri/ล็อกจอ/สลับแอปจริง และการประเมินการออกเสียงโดยมนุษย์.
- Airplane mode/ปิดWi-Fiจริง, ปิดเปิดแอปbrowserหรือOS, Private Browsing, iOSstorage eviction/quotaจริง.
- อัปเดตรอบ8บน production/เซฟผู้เล่นจริง; การเล่นจบทุกด่านโดยคน. ไม่มีการpush/deployรอบนี้.

รายการดำเนินการบนอุปกรณ์จริงและเกณฑ์ผ่านอยู่ SAFARI_DEVICE_CHECKLIST.md. ต้องเปิดออนไลน์และเตรียมครบ61ก่อนออฟไลน์ครั้งแรก; หากbrowserล้างไฟล์ให้เตรียมใหม่ออนไลน์ ไม่แนะนำให้ล้างข้อมูลเว็บไซต์เพราะเสี่ยงเซฟ.

## ตรวจชุดส่งมอบ

ZIPมี arcade/ (ซอร์สเกมเต็ม), evidence/, package-manifest.json, diff และเอกสารผลตรวจ. ตรวจSHA-256ทุกentryเทียบsnapshotหลังบีบอัด; checksumของZIPอยู่ไฟล์ .sha256 ที่ส่งคู่กัน. เก็บZIPและsnapshotรอบก่อนทั้งหมดไว้ไม่แก้ย้อนหลัง.
