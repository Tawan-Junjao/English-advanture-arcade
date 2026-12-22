# English Adventure Arcade — Round 17

## อนุมัติเผยแพร่รอบ 17 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy บอลลูนล่าดาวรอบ 17 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r17-4fe66036e75bf9d8 เก็บรอบ 16 ที่สาขา archive/arcade-before-round17-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND17.md) · [ผลทดสอบในเครื่อง](ROUND17_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## ชุดตรวจรอบ 17 · บอลลูนล่าดาว

เปิดด่านใดก็ได้แล้วแตะ **ขึ้นบอลลูน** ที่มุมขวาบนของพื้นที่เล่น ฟังเสียงอักษร เลือกดาว แล้วพาดาวคู่หูกลับมาวิ่งเล่นในด่าน สะกดผิดลองใหม่ได้ ไม่มีนาฬิกานับถอยหลัง ดาวอยู่เฉพาะในฉากนั้น ไม่เปลี่ยนเซฟหรือผลการเรียน

แตกไฟล์ลงโฟลเดอร์ใหม่ ใช้ Node.js เปิด Terminal ในโฟลเดอร์ `arcade` แล้วรัน `node tests/serve-round17.cjs` เปิด [เกมในเครื่อง](http://127.0.0.1:8784/arcade/) ด้วยเบราว์เซอร์เครื่องเดียวกัน กด Ctrl+C เมื่อเสร็จ ใช้โปรไฟล์ทดสอบสำหรับหน้าเครื่องมือที่สร้างเซฟจำลอง

**ยังไม่ push หรือ deploy** ดู [วิธีเล่นและผลทดสอบรอบ 17](ROUND17_REPORT.md) รายละเอียดรุ่นก่อนด้านล่างเป็นประวัติของเกม

---

## อนุมัติเผยแพร่รอบ 16 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy สวนผีเสื้อจับคู่รอบ 16 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r16-2cd909a0a28ce190 เก็บรอบ 15 ที่สาขา archive/arcade-before-round16-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND16.md) · [ผลทดสอบในเครื่อง](ROUND16_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## ชุดส่งตรวจรอบ 16 · 22 ธันวาคม 2026

รัน `node tests/serve-round16.cjs` จากโฟลเดอร์นี้ แล้วเปิด [เกมในเครื่อง](http://127.0.0.1:8783/arcade/) เลือก **สวนผีเสื้อจับคู่** ใต้ปุ่มเล่นต่อจากเดิม เล่นได้เลยตั้งแต่ครั้งแรก

อ่าน [รายงานรอบ 16](ROUND16_REPORT.md) สำหรับวิธีเล่น ผลทดสอบ การคงเซฟ และข้อจำกัดบนอุปกรณ์จริง ชุดนี้ยังไม่ push หรือ deploy ฐานเผยแพร่ล่าสุดเป็นรอบ 15 ที่ commit 2ba3a4d598685cd7a3d367937ccce97a688097c5 ข้อความการอนุมัติด้านล่างเป็นประวัติรุ่นก่อนเท่านั้น

---

## อนุมัติเผยแพร่รอบ 15 — 10 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ15 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ15ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ15 SHA-256 d0edfb54b354f39ae0dcca4c80ef498dfe50412429d28219b7ca4afefddee352; BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; เก็บสาขา archive/arcade-before-round15-20261210 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. รถไฟอยู่ในหน่วยความจำเท่านั้น ไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked.

ผลlocalhost401/401 รถไฟ/Continue4fixture ปุ่มเดินกระโดด/เมฆ4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## รอบที่ 15 — รถไฟคำศัพท์ในสวน

เพิ่มรถไฟคำศัพท์ในสวน. ทดลอง: node tests/serve-round15.cjs แล้วเปิด http://127.0.0.1:8782/arcade/ และปุ่มรถไฟใต้สวนเพื่อน. เกมเดิมและ4ด่านยังอยู่ครบ. ดูROUND15_REPORT.mdก่อนตรวจผล; ZIPนี้สำหรับreview.

BUILD1153-r15/release1153-r15-ad2443a2d4b859da. **ยังไม่push/deployรอบ15**. Productionรอบ14 c5b3ccbf5377a1bf605bab011f0a7ecd24be481a ยังเดิม; ข้อความอนุมัติเผยแพร่ด้านล่างเป็นของรอบก่อน. ผลและข้อจำกัดดู ROUND15_REPORT.md.

## อนุมัติเผยแพร่รอบ 14 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ14 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ14ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ14 SHA-256 af29685a827587e4c989929927ef23f9031090abe2d20adb0664273cee3ee7bf; BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=93cee661ed46bd3ac95da3eb8aa20571c049fae9; เก็บสาขา archive/arcade-before-round14-20261209 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. Flagsดอกไม้ในledgerเดิมรักษาunknownfields/mastery/audioSettings/cursor.

ผลlocalhost380/380 เมฆ/ดอกไม้/ภารกิจเดิม4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

ขี่เมฆ กระโดดเก็บดอกไม้ แล้วทำให้สวนเพื่อนสดใสในทั้ง4ด่าน. ใช้ปุ่มเดิมและรักษาเกม/เซฟ/การเรียนรู้เดิม. **ยังไม่push/deployรอบ14**; เว็บจริงยังR13.

เปิด terminal ในโฟลเดอร์นี้ รัน `node tests/serve-round14.cjs` แล้วเข้า http://127.0.0.1:8781/arcade/. เปิดfile://ไม่รองรับservice worker. เซฟlocalhostแยกจากเว็บจริง; อย่าล้างข้อมูลเว็บไซต์เพื่ออัปเดตเกม.

ดู [รายงานพร้อมผลทดสอบ](ROUND14_REPORT.md), [ข้อกำหนดถาวร](AGENTS.md), [รายการทดสอบSafariเครื่องจริงที่ยังไม่ทำ](SAFARI_DEVICE_CHECKLIST.md). Node380/380และWindowsChromiumผ่าน; ไม่ใช้แทนSafari/iPhone/iPadจริง.

BUILD1153-r14/release1153-r14-c3912b659ed30d3b / runtime64ไฟล์. ต้นฉบับproduction13 main93cee661ed46bd3ac95da3eb8aa20571c049fae9; ไม่แก้V8.
