# PROJECT_CONTEXT — English Adventure Arcade

## อนุมัติเผยแพร่รอบ 21 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy กิจกรรมไดโนเป่าฟองรอบ 21 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r21-d625edf1e0915d78 เก็บรอบ 20 ที่สาขา archive/arcade-before-round21-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND21.md) · [ผลทดสอบในเครื่อง](ROUND21_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 21 · ไดโนเป่าฟอง · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** · รุ่น 1153-r21

ใช้เป้าหมายเดิมที่เด็กมองเห็นในด่านเป็นจุดเริ่มของเรื่องราว ตัวละครมะนาว บลู องุ่น และพีชมีสีและหงอนต่างกัน ไข่และรังอ่านข้อมูลเหรียญด้วย dinoCount และ dinoHatched สร้างภาพในฉากด้วย hatchDino เมื่อเริ่มฉากหรือได้รับเหรียญครบ updateHatchling ใช้การอัปเดตของ Phaser เดิม ไม่มีการเพิ่ม collider หรือการเขียนข้อมูล

หน้ากิจกรรมใช้ตัวแปร dino และ dinoCursor ในหน่วยความจำ มีช่วง ask, pop และ rainbow พักได้โดยไม่เปลี่ยนข้อ เมื่อปิดหน้า สถานะคำตอบจะหาย ตัวชี้ชุดหมุนต่อเฉพาะการเปิดเกมครั้งนั้น ผู้เล่นแตะเปลี่ยนตัวได้โดยไม่เปลี่ยนคำหรือเซฟ

---


## อนุมัติเผยแพร่รอบ 20 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy กิจกรรมกระต่ายต่อดาวรอบ 20 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r20-b14e490469192f09 เก็บรอบ 19 ที่สาขา archive/arcade-before-round20-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND20.md) · [ผลทดสอบในเครื่อง](ROUND20_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 20 · กระต่ายต่อดาว · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** · รุ่น 1153-r20

วงจรการเล่นของกระต่ายต่อดาวคือ เลือกภาพ → ต่อดาว → ดูภาพและฟังคำ → ไปภาพถัดไป เมื่อจบภาพที่สาม ผู้เล่นเปิดท้องฟ้ารวมผลงานแล้วเลือกฟังซ้ำ เล่นอีกชุด หรือกลับบ้านได้เอง ปุ่มบนฟ้าตอบสนองต่อการแตะและการลาก ใช้พื้นที่แยกจากฉาก Phaser ไม่มีวัตถุชน ปุ่มเพิ่มเติมในด่าน หรือตัวจับเวลาสำหรับกิจกรรม

เมื่อแตะเริ่มชุด ระบบหมุนคำทีละ 3 ตำแหน่ง หากออกกลางคัน ชุดนั้นจะถูกทิ้งและเปิดชุดถัดไปเมื่อกลับมา โหลดหน้าใหม่เริ่มลำดับจาก CAT, APPLE, FISH ไม่มีการเปลี่ยนข้อมูลใน Parent Dashboard

---


## อนุมัติเผยแพร่รอบ 19 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy ว่าวสายรุ้งและการแก้ป้ายเหนือเพื่อนรอบ 19 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r19-673f16d282f0b16a เก็บรอบ 18 ที่สาขา archive/arcade-before-round19-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND19.md) · [ผลทดสอบในเครื่อง](ROUND19_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 19 · ของเล่นที่ตามเข้าไปในด่าน

เด็กเลือกภาพคำศัพท์และสีว่าวจากหน้าแรกได้ก่อนเข้าเล่นต่อ ว่าวตามอยู่หลังตัวละครในฉาก Phaser ของด่าน 1–4 พร้อมโบเปลี่ยนสีตามจังหวะกระโดด มีสีสายรุ้งเมื่อครบสามครั้ง ภาพว่าวอยู่ในหน่วยความจำและถอดได้ ส่งต่อระหว่างด่านเพียงแบบที่เลือกไว้ การนับโบเริ่มใหม่ในฉากถัดไป ป้ายของเพื่อนทั้งสี่ตัวใช้กรอบกล้องปัจจุบันเป็นขอบเขต

---


## อนุมัติเผยแพร่รอบ 18 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy วงดนตรีใต้ทะเลและหน้าแรกใหม่รอบ 18 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r18-0960a6e9c61a3ab7 เก็บรอบ 17 ที่สาขา archive/arcade-before-round18-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND18.md) · [ผลทดสอบในเครื่อง](ROUND18_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 18 · วงดนตรีใต้ทะเล · 22 ธันวาคม 2026

กิจกรรมเสริมวงดนตรีใต้ทะเลแยกจากฉาก Phaser ทั้ง 4 ด่าน ใช้ show(), wingTap(), wingPicture(), speak(), spell() และระบบพักของเกมเดิม ความคืบหน้าในกิจกรรมและเพลงอยู่ในหน่วยความจำเท่านั้น เกมยังใช้ englishAdventureV11 และ schemaVersion 1 ไม่มีการเขียนความคืบหน้าใหม่จากกิจกรรมนี้

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 18](ROUND18_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 17 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy บอลลูนล่าดาวรอบ 17 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r17-4fe66036e75bf9d8 เก็บรอบ 16 ที่สาขา archive/arcade-before-round17-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND17.md) · [ผลทดสอบในเครื่อง](ROUND17_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 17 · บอลลูนล่าดาว · 22 ธันวาคม 2026

เพิ่มปุ่มขึ้นบอลลูนในทั้งสี่ด่าน ใช้ตัวละครที่เลือกและเปลี่ยนสีท้องฟ้าตามด่าน เปิดกิจกรรมแล้วหยุดฉากเดิมไว้ เลือกดาวให้ตรงเสียงอักษรจนจบคำแล้วกลับด่านพร้อมดาวยิ้ม หรือกดบินอีกคำ คำแรกของด่าน 1–4 คือ CAT, DOG, FISH และ APPLE ตามลำดับ

สถานะ skyFlight กับจำนวนเที่ยวและดาวคู่หูอยู่ในหน่วยความจำของฉากเท่านั้น ไม่เขียน englishAdventureV11 ไม่มีการให้แต้มเพิ่ม การสะกดในบอลลูนไม่เปลี่ยนเงื่อนไขประตู การเรียนรู้ หรือการผ่านด่าน

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 17](ROUND17_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 16 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy สวนผีเสื้อจับคู่รอบ 16 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r16-2cd909a0a28ce190 เก็บรอบ 15 ที่สาขา archive/arcade-before-round16-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND16.md) · [ผลทดสอบในเครื่อง](ROUND16_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 16 · สวนผีเสื้อจับคู่ · 22 ธันวาคม 2026

กิจกรรมเสริมบนเมนูหลัก เริ่มจากภาพเปิด 2 คู่ แตะฟังคำ หาภาพเหมือน แล้วเติมสีปีก มีโหมดซ่อนภาพและดาวใบ้ หลังจับคู่ครบให้เด็กเลือกพาผีเสื้อไปหาดอกไม้เพื่อฟังซ้ำ จากนั้นเลือกชุดใหม่ 2 หรือ 3 คู่เอง การหมุนคำอยู่ในหน่วยความจำ ไม่เพิ่มเงื่อนไขผ่านด่านและไม่ลงคะแนนใน Dashboard

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 16](ROUND16_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 15 — 10 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ15 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ15ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ15 SHA-256 d0edfb54b354f39ae0dcca4c80ef498dfe50412429d28219b7ca4afefddee352; BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; เก็บสาขา archive/arcade-before-round15-20261210 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. รถไฟอยู่ในหน่วยความจำเท่านั้น ไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked.

ผลlocalhost401/401 รถไฟ/Continue4fixture ปุ่มเดินกระโดด/เมฆ4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## รอบที่ 15 — รถไฟคำศัพท์ในสวน

กิจกรรมรถไฟ3คำในสวนเป็นทางเลือกพักจากผจญภัย เริ่มได้แม้ยังไม่มีเพื่อน. คำและเสียงเดิม ไม่มีsave fieldหรือสถิติใหม่; reloadไม่จำตู้ที่เล่นค้าง.

BUILD1153-r15/release1153-r15-ad2443a2d4b859da. **ยังไม่push/deployรอบ15**. Productionรอบ14 c5b3ccbf5377a1bf605bab011f0a7ecd24be481a ยังเดิม; ข้อความอนุมัติเผยแพร่ด้านล่างเป็นของรอบก่อน. ผลและข้อจำกัดดู ROUND15_REPORT.md.

## อนุมัติเผยแพร่รอบ 14 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ14 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ14ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ14 SHA-256 af29685a827587e4c989929927ef23f9031090abe2d20adb0664273cee3ee7bf; BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=93cee661ed46bd3ac95da3eb8aa20571c049fae9; เก็บสาขา archive/arcade-before-round14-20261209 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. Flagsดอกไม้ในledgerเดิมรักษาunknownfields/mastery/audioSettings/cursor.

ผลlocalhost380/380 เมฆ/ดอกไม้/ภารกิจเดิม4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## สถานะล่าสุด — รอบ14 สำหรับตรวจ 9 ธันวาคม 2026

รอบ14เพิ่มเมฆเคลื่อนที่/ดอกไม้3ดอกต่อด่านและสวน12ดอก. ใช้ledgerเดิม ไม่เพิ่มcurrencyหรือคำศัพท์. เมฆเริ่มเมื่อขึ้นสำเร็จ หยุดbackgroundและรอแตะใหม่. ระบบเกม/สถิติเรียนรู้เดิมคงอยู่.

BUILD1153-r14/release1153-r14-c3912b659ed30d3b; ฐานproduction13 main93cee661ed46bd3ac95da3eb8aa20571c049fae9. **รอบ14ยังไม่push/deploy**. ข้อความรอบก่อนด้านล่างเป็นประวัติ.

## อนุมัติเผยแพร่รอบ 13 รวมรอบ 11–12 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ 13 รวมรอบ 11–12 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ 11–13 ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ 13 SHA-256 98566da9bb1bf0656578602b27b7bbbaa180f66653bd79d5e5c1baf43f9cfaef; BUILD 1153-r13 / release 1153-r13-4136923af72a6fbb / 64 ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน main ก่อนเผยแพร่=146a630820543093b2cb4af6295c57cc27f1d313; เก็บสาขา archive/arcade-before-round13-20261209 และ ZIP เดิมทั้งหมด. คง URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. save-store.js เดิม, unknown fields, mastery, audioSettings, cursor และ reward ledger คงอยู่. ไม่ reset เซฟ/cache, force activate worker หรือเปลี่ยน origin/path; ไม่แตะ V8.

ชุดนี้รวมเสียงคำเต็มช้ารอบ 11 ทางลับ/ปริศนารอบ 12 และช่วยเพื่อน/สวนรอบ 13. ผล localhost 354/354 และผลตรวจเว็บจริงต้องแยกกัน. Safari/iPhone/iPad จริง นิ้วจริง Airplane Mode app/OS restart และเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่สำหรับผลจริงและวิธีย้อนรุ่น.

## รอบที่ 13 — ช่วยเพื่อนกลับสวน (9 ธันวาคม 2026)

ผู้ใช้สั่งให้เกมน่าสนใจขึ้นอีก. ต่อจากชุดตรวจรอบ12ใน work/arcade-r13 โดยเพิ่มกิจกรรมผจญภัยในฉากเดิม; ไม่เปลี่ยนเกมหรือengine. Remote mainตรวจแบบอ่านอย่างเดียวก่อนเริ่มงานยังเป็น146a630820543093b2cb4af6295c57cc27f1d313 (productionรอบ10). **ยังไม่push/deployรอบ11–13**. เก็บsource/snapshot/ZIPเก่าทั้งหมด. ไม่แก้หรืออ่านซอร์สV8.

- ภารกิจเสริม4ด่าน: น้องแมว/หมา/สิงโต/ผึ้ง. เดินหาเพื่อน แตะช่วย ฟังคำ แล้วกระโดดเก็บภาพที่ตรงกัน2ใบ. ตัวเลือก3ภาพในโลกจริง มีใบ้ขอบทอง ไม่แสดงคำเขียนก่อนถูก. ผิดไม่เสียหัวใจ/เงิน/สถิติ; ภาพผิดจางและปิดการชนเฉพาะข้อนั้น. ไม่ต้องทำกิจกรรมนี้เพื่อผ่านด่าน.
- คำเป้าหมายใช้WORDSเดิมเท่านั้น: แต่ละด่านเลือก2คำติดกันจากpool3คำ หมุนตามadventure.run; ตำแหน่งคำตอบฝั่งซ้าย/ขวาสลับตามrun/stage/ข้อ. ไม่มีการสุ่มรางวัลหรือdaily streak. คำตอบใบแรกไม่เริ่มใบถัดไปเอง ต้องแตะฟังต่อ. Reloadต้องไม่เปิดเสียงหรือเปิดhitboxภารกิจเอง.
- บันทึก stageN.friend.first และ stageN.friend.rescued ในadventure.rewardsเดิม โดยsaveสำเร็จก่อนเปลี่ยนสถานะภาพ/เพื่อน. Quota/conflictคืนledgerในหน่วยความจำและให้ลองใหม่หลัง1.5s. key englishAdventureV11/schemaVersion1และsave-store.jsเดิม. ไม่เพิ่มcoins/stars/words/unlocked/mastery/review stats; Dashboardแยกเพื่อนจากAccuracy.
- เพื่อนที่ช่วยแล้วเป็นภาพเดินตามในด่านของตน ไม่มีphysics body/พลังพิเศษ/ผลต่อการชน. ลดการลอยเมื่อprefers-reduced-motionเปิดก่อนสร้างฉาก; ไม่ขยับตามขณะmodalหรือhidden. สวนหน้าแรกแสดงเพื่อนของรอบปัจจุบันและแตะฟังชื่อที่ช่วยแล้วได้. Replayล้างเพื่อนเฉพาะรอบตามledgerเดิม คงความก้าวหน้าเรียนรู้และunknown fields.
- เปลี่ยนหน้า/blur/pagehide/hiddenปิดactivehuntและbodyภาพ ต้องแตะใหม่; บันทึกใบแรกไว้. คู่มือเพื่อนและปริศนาทางลับห้ามซ้อนกัน. ปุ่มภารกิจใช้pointerdown ขนาดอย่างน้อย44pxและวางในมุมcanvas ไม่ลดขนาดปุ่มเดิน/กระโดดหรือย้ายแท่นหลัก.
- ตรวจจริงพบรูปแรกด่าน3ที่x830ติดขอบแท่นเดิม จึงย้ายเพื่อนและรูปใหม่เป็นx860เท่านั้น. เป้าหมายสองฝั่งอยู่y340; จุดกลางเป็นตัวลวงเหนือแท่น. ห้ามอ้างว่าเด็กเล่นได้ง่ายจากfixed-step test; ต้องตรวจผู้เล่นจริงเพิ่มเติม.
- คงไฟล์สำคัญ61ไฟล์ตรงbyteรอบ12: save/audio/loader/vendor/SWtemplate/PNG13/MP3ช้ารอบ11ทั้ง41. คำ10คำ,A–Z,gap350ms,MP3-firstและfallbackเดิม. เสียงคำเต็มรอบ11ยังรอเจ้าของฟังความชัดเจน.
- BUILD1153-r13/release1153-r13-4136923af72a6fbb; runtime64ไฟล์8,956,106bytes. Rebuildด้วยtools/build-offline.cjsทุกครั้งที่เปลี่ยนruntime. ไม่ล้างcache/localStorageหรือskipWaiting.
- regressionเพิ่มtests/friend-adventure.test.cjsร่วมชุดเดิม. Harness tests/play-round13-manual.html/serve-round13.cjs เฉพาะ127.0.0.1:8780และเซฟจำลอง; ตรวจhashmainก่อนโหลด. Browserฟิสิกส์ใช้PhaserจริงเดินGame.step60HzและPointerEventสังเคราะห์ ไม่ใช่ผลนิ้วจริง/real-timeSafari. ผล354/354,ภารกิจ4ด่าน+partial/complete reload,controls4,ทางลับเดิม4,จอใหม่12+HUD12,hash64,เสียงcached41ผ่าน. เปิดแท็บใหม่หลังปิดเกม/หยุดserverECONNREFUSED ContinueStage1/เพื่อน1/4/Dashboardเดิม/Settingsผ่าน; หลังcoldอ่านUIไม่อ่านrawซ้ำ.
- ข้อจำกัด: ยังไม่ทดสอบSafari/iPhone/iPadจริง,นิ้วจริง,toolbar,AirplaneMode,app/OSrestart,production upgrade,เด็กเล่นจริงหรือฟังทุกคำโดยมนุษย์. Emojiอาจต่างตามOS. ดูROUND13_REPORT.md. ห้ามประกาศความสนุก/ผลการเรียนรู้ได้รับการพิสูจน์.


## รอบที่ 12 — ทางเลือก ทางลับ และปริศนาฟังคำ (9 ธันวาคม 2026)

เจ้าของเลือกแนวผจญภัยแบบ Mario/Kirby: ทางเลือก ความลับ ปริศนาง่าย ๆ. พัฒนาบนสำเนา work/arcade-r12 จากชุดตรวจรอบ11; production ยังคง main146a630820543093b2cb4af6295c57cc27f1d313 ตรวจ remote แบบอ่านอย่างเดียววันที่9ธันวาคม2026. **รอบ11/12ยังไม่push/deploy**. เก็บZIPเก่าทั้งหมด ไม่เขียนทับ snapshot. ไม่มีงานในV8.

- เพิ่มทางลับเสริมหนึ่งแห่งต่อด่านเดิมทั้ง4ด่าน. เดินใกล้ป้าย ? แล้วแตะเปิดทาง ฟังคำเลือกภาพ3ตัวเลือก เปิดบันไดด้านบน และกระโดดเก็บตราทางลับ. ทางหลักและเงื่อนไขจบด่านเดิมคงอยู่ ไม่บังคับเก็บตรา ไม่เพิ่มศัตรู/เวลาจำกัด/บทลงโทษ.
- ปริศนาเพิ่มทีละน้อย1/2/2/3คำ; ไม่แสดงคำเขียนก่อนตอบถูก. ฟังซ้ำ/ช่วยใบ้ภาพ/พักกลับเกมได้. ตอบผิดไม่เสียหัวใจ ไม่มีauto advance; ต้องกดไปคำถัดไปเอง. คำทั้งหมดใช้ WORDS เดิม10คำ ไม่มีคำใหม่หรือซ้ำในชุด.
- บันไดใหม่ชนเฉพาะด้านบน กระโดดลอดด้านล่างได้; ขณะยังไม่เปิดต้องซ่อนและปิดbodyจริง. รักษาแท่นหลัก จุดรางวัล ความเร็ว แรงกระโดด-620 ขนาดตัวละคร และฟิสิกส์เดิม. ห้ามแก้โลกเดิมเพื่อทำให้ชุดทดสอบผ่าน.
- บันทึกเฉพาะ stageN.discovery.open และ stageN.discovery.stamp ใน adventure.rewards เดิม. ไม่เพิ่มฟิลด์หรือschema/keyใหม่ ไม่สร้างตราจากยอดเหรียญ/ดาวเก่า ไม่เพิ่มเงิน/ดาว/สถิติทบทวน/mastery. DashboardแสดงตราแยกจากAccuracy. Reload/Continueรักษาตรา เล่นรอบใหม่ใช้กติกาล้างledgerของรอบเดิม.
- ต้องบันทึกสำเร็จก่อนเปิดทางหรือให้ตรา ถ้าquota/conflict/write failureให้คืนledgerในหน่วยความจำ ไม่ซ่อนตราหรือรายงานว่าได้แล้ว; retryการเก็บมีช่วงพัก1.5s. รักษาunknown fields/audioSettings/cursor/masteryด้วยsave-storeเดิม.
- Modalหยุดฟิสิกส์ ปล่อยทุกนิ้วและล้างpending jump; เปลี่ยนหน้าปิดsessionและยกเลิกเสียง ปุ่มเก่า/คำตอบเก่าต้องไม่แก้sessionใหม่. backgroundไม่อ่านคำถัดไปหรือเริ่มกิจกรรมเอง. ปุ่มคำตอบใช้pointerdown.
- ใช้ภาพเดิมรอบ9/10และเสียงอ่านคำเต็มช้ารอบ11ทั้ง41ไฟล์ตรงbyte; เสียงรอบ11ยังรอเจ้าของฟังความชัดเจน. A–Z/เสียงวลี/gap350ms/MP3-first/fallbackไม่เปลี่ยน. คงenglishAdventureV11/schemaVersion1และsave-store.jsเดิม.
- BUILD1153-r12; runtime64ไฟล์เหมือนจำนวนรอบ11. หลังแก้runtimeต้องrebuildด้วยtools/build-offline.cjsและตรวจhash. ห้ามล้างcache/localStorageหรือskipWaitingเพื่ออัปเดต.
- เพิ่มtests/discovery-adventure.test.cjsในregressionเมื่อแก้กิจกรรมนี้. ใช้tests/play-round12-manual.htmlกับtests/serve-round12.cjsบน127.0.0.1:8779เท่านั้น เซฟจำลองแยกจากproduction. ทดสอบฟิสิกส์ด้วยPointerEventสังเคราะห์ ไม่เรียกว่าเป็นนิ้วจริง. ห้ามนำtest hooksไปใส่runtimeที่ส่งผู้เล่น.
- รายละเอียดผลตรวจดูROUND12_REPORT.md. การตรวจWindows/viewportจำลองไม่ใช่Safari/iPhone/iPadจริง และไม่ยืนยันว่าเด็กเล่นแล้วสนุกหรือได้ผลการเรียนรู้ ต้องทดสอบเครื่องจริงและผู้เล่นจริงต่อ.


## รอบที่ 11 — เสียงอ่านคำเต็มช้าลง (9 ธันวาคม 2026)

ผู้ใช้แจ้งว่าเสียงอ่านคำศัพท์เร็วเกินไป และยืนยันว่าหมายถึง **คำเต็ม ไม่ใช่การสะกดทีละตัว**. จัดทำชุดตรวจจาก production main146a630820543093b2cb4af6295c57cc27f1d313; ตรวจremoteตรงฐานวันที่9ธันวาคม2026. **ยังไม่push/deployรอบ11** และชุดนี้ยังรอเจ้าของฟังความชัดเจน. คำอนุมัติเผยแพร่รอบ10ไม่ใช่การเผยแพร่เสียงใหม่ครั้งนี้.

- เปลี่ยนเฉพาะMP3คำเดิม10คำ cat/dog/fish/apple/bee/car/egg/hat/lion/milk ด้วยPiper en_US-ljspeech-high v1.0.0 โมเดลเดิม. เพิ่มlength_scaleจนช่วงออกเสียงยาวขึ้น30–40%เทียบรอบ10 โดยหักquiet tailที่วัดได้ออกก่อนเทียบ; ผลจริง30.6–38.6%. sentence_silenceยัง0.15s ไม่มีการแปลงplayback rateหรือเพิ่มแต่ความเงียบ.
- A–Z26ไฟล์และวลีกิจกรรม5ไฟล์คงbyteเดิม; A=ay/I=eye/L=ell/Z=zee ไม่มีcapital. audio-controllerเดิมและช่องว่างสะกด350msไม่เปลี่ยน. ค่าrate/voiceName/unknown fieldsในเซฟยังคงเดิม ไม่บังคับรีเซ็ตความเร็ว. ค่าเริ่มต้นrate.78เล่นไฟล์ที่1×; หากผู้เล่นปรับความเร็วเอง ผลการเล่นยังเป็นไปตามค่าที่บันทึก.
- audio version=piper-ljspeech-word-pace-r11; เปลี่ยนqueryทุกMP3และcache namespaceใหม่ทั้ง41ไฟล์ เพื่อไม่รายงานพร้อมจากชุดก่อน. เก็บcacheเก่า ไม่ล้างlocalStorage. BUILD=1153-r11/release=1153-r11-f768867e69bb9f48, runtime64ไฟล์. service-workerสร้างด้วยtools/build-offline.cjs.
- main.js/save-store.js/audio-controller.js/style.css/loader/ภาพ/Phaser/SWtemplateไม่เปลี่ยน; รักษาenglishAdventureV11/schema1,รางวัล,Monster,Dashboard,Continue/Replay,masteryและunknown fields. ไม่แตะV8.
- สร้างเสียงด้วยtools/generate-audio.cjs→build-word-pace.cjsเท่านั้น. ใช้model/encoderในworkspaceArcade; WAVใหม่อยู่work/audio-build/word-pace-r11. audio/word-pace-baseline.jsonเก็บmetadata/hashก่อนเปลี่ยน. build-slow-audio.cjsรอบ6ถูกกันไม่ให้ย้อนทับชุดใหม่โดยเงียบ. การสังเคราะห์ซ้ำอาจให้byteต่างจากเดิม ต้องrebuild/hash/testและฟังใหม่ทุกครั้ง.
- ผลทดสอบ/ข้อจำกัดให้ดูROUND11_REPORT.mdและevidence; ห้ามอ้างว่าทดสอบSafari/iPhone/iPadหรือฟังโดยมนุษย์แล้วจากผลAPI. เก็บZIPรอบ10และproductionเดิม.

## อนุมัติเผยแพร่รอบ10 รวมภาพรอบ9 — 8 ธันวาคม 2026

เจ้าของอนุมัติpush/deployรอบ10รวมภาพรอบ9โดยเก็บรุ่นเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความห้ามเผยแพร่รอบ9/10ในประวัติด้านล่าง. ใช้runtimeตรงZIPรอบ10 SHA-256 8b352334181b60078db8f6b9d56edfaa421cfeda49a60ebbfc2acc665b74a7a2; BUILD1153-r10/release1153-r10-ef96aaac94a9f53e/64ไฟล์. ไม่มีการแก้runtimeเพิ่มเติมเพื่อเผยแพร่.

ฐานmainก่อนเผยแพร่=0040b64a41a54f9083db38b0acb28d7d42ebd80d; เก็บสาขา archive/arcade-before-round10-20261208 และZIPรอบ8เดิม. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schema1. ห้ามresetเซฟ/cache, forceactivateworker, เปลี่ยนorigin/pathหรือแตะV8. เอกสารชุดนี้ปรับสถานะอนุมัติเท่านั้น; ผลเว็บจริงให้ดูรายงานหลังเผยแพร่แยกจากผลlocalhost294/294. Safari/iPhone/iPadจริงและเด็กเล่นจริงยังไม่ได้ตรวจ.

## รอบที่ 10 — เป้าหมายสั้นและจังหวะเล่นที่เป็นมิตร (8 ธันวาคม 2026)

ผู้ใช้สั่งให้เกมสนุกขึ้น เหมาะกับวัยและอยากเล่นต่อ. พัฒนาต่อบน work/arcade-r10 จากชุดตรวจรอบ9 โดยรักษาภาพใหม่และระบบเดิม. BUILD=1153-r10, release=1153-r10-ef96aaac94a9f53e; runtime64ไฟล์ รวม8,908,545bytes. **ยังไม่ push/deploy รอบ9หรือรอบ10**; production ยังคงรอบ8 main0040b64a41a54f9083db38b0acb28d7d42ebd80d ที่ตรวจremoteแบบอ่านอย่างเดียวในรอบนี้.

- เป้าหมายเสริมเก็บ3เหรียญต่อด่านนับจาก reward ID เดิม stageN.coin.<ตำแหน่ง> เท่านั้น; ไม่เพิ่มรางวัล/เงื่อนไขผ่านด่าน/ฟิลด์เซฟ ไม่อนุมานจากยอดสะสม. แสดงผลสั้น1วินาทีและดาวฉลองที่ไม่บังการกด ปิดผลค้างเมื่อเปลี่ยนหน้า/background และรองรับ reduced motion.
- ตราประจำด่านอ่าน stageN.finish ของรอบปัจจุบันจาก ledger เดิม; เป็นภาพแสดงความก้าวหน้า ไม่ใช่ปุ่มข้ามด่าน. เล่นซ้ำล้างเฉพาะ ledger ของรอบตามกติกาเดิม. เซฟเก่าใช้เฉพาะหลักฐานที่ save-store เดิมกู้ได้ ไม่สร้างประวัติย้อนหลังจากยอดเหรียญ.
- กระโดดรับการแตะก่อนลงพื้นได้140ms และหลังพ้นขอบ100ms ใช้ performance.now. คงแรงกระโดด-620, ความเร็วเดิน, แรงโน้มถ่วง, hitbox, แท่นและจุดรางวัลเดิม. ห้ามกระโดดกลางอากาศซ้ำ; pending jump ต้องหายเมื่อเปลี่ยนหน้า/blur/pagehide/hidden. การปล่อยปุ่มเดินแต่ละนิ้วยังคงเดิม.
- ทบทวนครั้งละ2–3คำที่ปลดล็อก ไม่ซ้ำในชุด มีความคืบหน้า/หน้าจบและปุ่มเล่นอีกชุดหรือพัก ไม่มีการเริ่มชุดใหม่เอง. สถิติและmasteryยังบันทึกทีละคำด้วยสูตรเดิม; session อยู่ในหน่วยความจำเท่านั้น ไม่มีbonus/ฟิลด์เซฟใหม่. ปุ่มเก่าที่ซ่อนแล้วต้องไม่เปิด modal กลับเอง.
- รักษา englishAdventureV11/schema1, unknown fields, mastery, audioSettings, cursor และ ledger. save-store/เสียง/loader/ภาพ/vendor/SWtemplate รวม66ไฟล์ตรงbyteรอบ9; คำ10คำ, MonsterTimer/คิว, ParentDashboard, geometry/รางวัลด่าน, Continue/Replay คงเดิม. ไม่มีโค้ดหรือการเขียนพื้นที่V8.
- ทุกครั้งที่แก้เป้าหมาย/กระโดด/ทบทวน ตรวจ tests/playful-progress.test.cjs ร่วม regression. ผลรอบนี้ Node294/294; Windows Chromium158: เป้าหมาย4ด่าน, syntheticpointer4ด่านและrawเซฟfixture, review3คำ/หยุดชุด, viewportจำลอง12กรณี, cachehash64/64, เปิดใหม่/Continue/reloadเมื่อหยุดlocalhost8777 ผ่าน. แยกผลแบบจำลองและเว็บทดสอบออกจากเครื่องจริงเสมอ.
- ยังไม่ได้ทดสอบ Safari/iPhone/iPad จริง, นิ้วจริง, toolbar, Airplane Mode, restartแอป/OS, อัปเดตproduction profile หรือเด็กเล่นจริง. ห้ามอ้างว่าความสนุก/ผลเรียนรู้ได้รับการพิสูจน์. ดู ROUND10_REPORT.md; ZIPรอบ9เดิมคงhashเดิม.

## รอบที่ 9 — ปรับภาพสำหรับเด็กอนุบาล (8 ธันวาคม 2026)

ผู้ใช้อนุมัติปรับตัวละครและฉากให้น่ารัก สดใส โดยรักษาระบบเกมและเซฟเดิม. ทำบนสำเนา work/arcade-r9 จาก production main 0040b64a41a54f9083db38b0acb28d7d42ebd80d ที่ตรวจ remote แล้ว. BUILD=1153-r9p1, release=1153-r9p1-965a6ea43c7cd36d. ชุดนี้สำหรับตรวจ **ยังไม่ push/deploy**; คำอนุมัติเผยแพร่รอบ8ไม่ครอบคลุมภาพรอบ9โดยอัตโนมัติ.

- ตัวละครเด็กชาย/เด็กหญิงยังเป็น heroes.png 512×256: 4เฟรมต่อแถว แถวบนเด็กชาย แถวล่างเด็กหญิง frame128×128; idle0/4, walk1–2/5–6. เปลี่ยนเฉพาะภาพ ไม่เปลี่ยนhitbox/animation timing/ขนาดตัวละครในโลก.
- ภาพPNGรวม13ไฟล์ในloader/manifest (เดิม10): background.png + background-sky.png/cave/castle สำหรับด่าน1–4. แต่ละฉากใช้ภาพ16:9แบบเต็มเฟรมอยู่กับกล้อง ไม่วนภาพ/ลดสีจนมืด. รักษาจุดเกิดแท่น/เหรียญ/Checkpoint/Gate/หีบและรางวัลเดิม.
- CSSจัดcanvasให้พอดีพื้นที่เหนือปุ่มด้วยobject-fit:contain ทั้งStage1และStage2–4; ไม่ลดขนาดปุ่มสัมผัสหรือเปลี่ยนขนาดโลก960×540. ตรวจพื้นที่เตี้ย/แนวนอนทุกครั้งที่แก้layout. Monsterคงกติกาviewportเดิม.
- แคชruntime64ไฟล์ = HTML/CSS/JS/Phaser10 + PNG13 + MP3ช้า41 รวม8,898,535bytes. ทุกภาพใหม่ต้องอยู่ในboot-loaderและbuild-offlineพร้อมhash. ห้ามรายงานพร้อมจาก61ไฟล์แบบรุ่นก่อน. เก็บcacheเก่า ไม่ล้างเซฟ ไม่skipWaiting.
- 52ไฟล์สำคัญ (save/audio/vendor/SWtemplate/scene-loader) ตรงbyteรอบ8; main.jsนอกส่วนภาพ/สีตรงเดิม. key englishAdventureV11/schemaVersion1 ไม่เปลี่ยน. ไม่แตะV8.
- ผลจริงNode263/263, Windows Chromium: ภาพตัวละคร2×4ด่าน, PointerEventจำลอง4ด่านพร้อมrawเซฟfixtureตรงเดิม, แคชhash64/64, เปิดใหม่/ContinueCastlePath/reloadหลังปิดทุกแท็บเกมทดสอบและหยุดlocalhost8775 ผ่าน. ไม่มีSafari/iPhone/iPadจริง,นิ้วจริง,toolbarจริง,Airplane Modeหรือapp/OSrestart. ดูROUND9_REPORT.md.


## ชุดเผยแพร่รอบ8 — อนุมัติ 8 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy รอบ8 ในแชท Arcade โดยเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำสั่งนี้แทนข้อความห้ามเผยแพร่รอบ8ในประวัติด้านล่าง. ใช้ runtime จาก ZIP English-Adventure-Arcade-Round8-Review.zip (SHA-256 ebdf88dc8f604faf98d9e3d498ad3081b6d293ab36f53ce96ff91bacdcd5bbf4) ตรง byte ทุกไฟล์; BUILD1153-r8p1 / release1153-r8p1-b7d3dac3d8a87515.

ฐานก่อนเผยแพร่ main e0ffca0766424dcbbc18bdc0ddca25568530ab83 เก็บที่ archive/arcade-before-round8-20261208 และ ZIPรอบ7p1เดิม; รักษา URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. ไม่ล้าง cache/เซฟ ไม่ force reload/skipWaiting ไม่แก้V8. ชุดเผยแพร่ต่างจากชุดตรวจเฉพาะเอกสารสถานะอนุมัติและ DEPLOYMENT_ROUND8.md.

Node263/263, Windowsเสียง41/แคช61/PointerEventจำลอง4ด่าน/เปิดใหม่เมื่อหยุดlocalhost ผ่านในชุดตรวจ. ผลหลังเผยแพร่ต้องตรวจแยก; ยังไม่ทดสอบSafari/iPhone/iPadจริง สองนิ้วจริง toolbar Airplane Mode หรือrestartแอป/OS ดู SAFARI_DEVICE_CHECKLIST.md.

## รอบที่ 8 พร้อมส่งตรวจ — 8 ธันวาคม 2026

ผู้ใช้อนุมัติทำรอบ8ต่อ รวม MIME ของรอบ7p1 ตรวจเสียง ออฟไลน์ และเดินพร้อมกระโดด รักษาเซฟเดิม **ยังไม่ push หรือ deploy รอบ8**. ชุดนี้ BUILD=1153-r8p1, release=1153-r8p1-b7d3dac3d8a87515; production ยังเป็น main e0ffca0766424dcbbc18bdc0ddca25568530ab83 / 1153-r7p1 ตรวจ remote แบบอ่านอย่างเดียววันที่ 8 ธันวาคม 2026.

ผ่าน Node 263/263 และตรวจบน Windows ด้วยเสียง/แคช/Phaser จริง: เสียง41/41ทั้งออนไลน์และปิด fetch เสียง, hashแคช61/61, PointerEvent จำลองทั้ง4ด่าน, เปิดแท็บใหม่/Continue/reloadหลังหยุดเซิร์ฟเวอร์จริง และ rawเซฟfixtureคงเดิม. **ยังไม่ผ่านการทดสอบ Safari/iPhone/iPad เครื่องจริง** ดู ROUND8_REPORT.md และ SAFARI_DEVICE_CHECKLIST.md.

รอบ7เผยแพร่แล้วผ่าน PR#1/#2; การแก้ MIME รับ audio/mpeg หรือ audio/mp3 แบบตรงค่าและยังตรวจ SHA-256 ถูกนำมารวมในรอบ8แล้ว ไม่ขยาย scope ไม่ล้าง cache/localStorage. ข้อความสถานะของรอบก่อนด้านล่างเป็นประวัติ ณ ตอนนั้น.

## สถานะเผยแพร่ล่าสุด — 7 ธันวาคม 2026

- เจ้าของยืนยันให้เผยแพร่รอบ7ต่อแล้ว เสร็จที่ main e0ffca0766424dcbbc18bdc0ddca25568530ab83, BUILD1153-r7p1/release1153-r7p1-c3f0eba4ff772b83; PR#1/#2, Pages run47800716546 success ข้อความห้ามpush/deployในประวัติรอบ7ด้านล่างถูกแทนด้วยคำอนุมัตินี้เฉพาะรอบ7
- หลังเผยแพร่พบ Pagesส่ง audio/mp3 จึงแก้เฉพาะ service-worker-template ให้รับ audio/mpeg/audio/mp3 แบบตรงค่าและยังตรวจSHA256 พร้อมbump/rebuild/tests เอกสารชุดเผยแพร่อยู่ work/arcade-r7-pages-fix และ outputs/round7-published; sourceตรงremote121/121, tests234/234, livehash63/63 และSettingsพร้อม61/61
- คงสาขา archive/arcade-before-round7-20261206=f98e2d8d7b36a6920cde805f128e75395557134f และ release/arcade-round7=e123a4753487f5cac5b694fcfdee1ec770a51a8e; ZIPรอบ7เดิมห้ามแก้ย้อนหลัง รักษาURL/key/schemaเดิม ห้ามล้างcacheหรือเซฟเพื่ออัปเดต
- work/arcade เป็นงานรอบ8พร้อมส่งตรวจตามสถานะด้านบน ยังไม่อนุมัติเผยแพร่ รวม MIME จาก production แล้ว ห้ามนำไปpublishแทนรอบ7โดยไม่มีอนุมัติ
- รายงานหลังเผยแพร่อยู่ outputs/ROUND7_POST_DEPLOY_REPORT.md และZIPใหม่ชื่อ English-Adventure-Arcade-Round7-Published-R7p1.zip ผลจริงWindows/HTTP/Node ไม่ใช่Safari/iPhone/iPadจริง ยังต้องตรวจ physicalmultitouch, toolbar,airplane mode, browserrestart บนอุปกรณ์จริง


## สถานะล่าสุดรอบที่ 7

รอบที่ 7 แก้ F16 แล้วในชุดตรวจ: ใช้ Phaser 3.90.0 ภายในโปรเจกต์ มีหน้ารอโหลด/ข้อผิดพลาด/ลองใหม่ ตรวจภาพก่อนเปิดเกมและก่อนสร้างทั้ง4ด่าน และเพิ่ม Service Worker เก็บไฟล์เกม/ภาพ/เสียงครบ61ไฟล์ พร้อมตรวจ SHA256 ก่อนรับว่าพร้อมออฟไลน์ รักษาเซฟเดิมและเสียงรอบ6 ผ่าน230/230 tests และเปิดแท็บใหม่/Continue/reload ได้จริงเมื่อหยุดเซิร์ฟเวอร์localhost ยังไม่ commit/push/deploy ดู ROUND7_REPORT.md

ไฟล์ใหม่: boot-loader.js, scene-loader.js, offline-client.js, service-worker.js, offline-manifest.json, vendor/ และ tools/build-offline.cjs/tools/service-worker-template.js; index.htmlใช้สคริปต์ที่bootโหลดตามลำดับ query1153-r7 ภาพและเสียงไม่เปลี่ยน

workerลงทะเบียนในโฟลเดอร์เกม scope ./ ใช้แคชตามscope+releasehash เก็บ/ตรวจ61ไฟล์ก่อนactivate ไม่ลบแคชเก่าหรือเซฟ ไม่มีskipWaiting ต้องปิดแท็บเดิมเพื่อใช้รุ่นใหม่ การเปิดใหม่ออฟไลน์ต้องเคยเตรียมครบออนไลน์ก่อนผ่านHTTPS/localhost ดู OFFLINE_GUIDE.md

ผลล่าสุดและข้อจำกัดอยู่ ROUND7_REPORT.md ส่วนรอบก่อนด้านล่างเป็นประวัติ

อัปเดตวันที่ 2026-12-06 (Asia/Bangkok) • ฐาน V11.5.3 + รอบที่ 1–7 ในเครื่อง • ยังไม่ commit/push/deploy

## สถานะรอบที่ 6

รอบที่ 6 เปลี่ยน MP3 ครบ 41 ไฟล์เป็นชุด LJSpeech จังหวะช้าที่อนุมัติแล้ว: 38 ไฟล์ตรง hash ของชุด V8.2.5 และ 3 วลีสร้างใน Arcade ด้วยโมเดลเดียวกัน แคช/URL รุ่น piper-ljspeech-slow-r6, query หน้าเกม 1153-r6 ผ่าน Node 199/199 และ browser decode/hash/cache/playback พร้อมเซฟ fixture คง raw เดิมหลัง reload ยังไม่ commit/push/deploy ดู ROUND6_REPORT.md

main.js/audio-controller.js/save-store.js/style.css และภาพคง hash รอบ 5 จึงรักษาเกม ด่าน การควบคุม สูตรสถิติ และ ledger เดิม เปลี่ยนเสียงและดัชนีไฟล์/แคช พร้อมเครื่องมือสร้างและ tests เฉพาะที่เกี่ยวข้อง ไม่เพิ่มคำศัพท์ ไม่เปลี่ยน key/schema ไม่เขียนพื้นที่ V8

เสียง M/FISH ในชุดที่อนุมัติสั้นกว่าไฟล์ Arcade รอบ 5; รักษาต้นฉบับตามคำสั่ง 12–30% ของต้นทางอ้างฐาน V8.2.4 ไม่ใช้สรุปกับ Arcade ทั้งชุด Offline audio ต้องเตรียมครบก่อน ส่วน cold-start ทั้งเกมยังพึ่ง Phaser CDN ตาม F16

## สถานะรอบที่ 5

รอบที่ 5 ปรับ LJSpeech MP3 เป็นเสียงหลักทุกคำและ A–Z ทั้งออนไลน์และออฟไลน์แล้ว เสียงระบบใช้เมื่อ MP3 เล่นไม่ได้เท่านั้น เซฟเดิม mode=auto/piper ใช้ลำดับใหม่โดยไม่เขียนทับตอนเปิดเกม ผ่าน 191/191 tests และตรวจ browser ตาม ROUND5_REPORT.md ยังไม่ push/deploy

save-store.js, schemaVersion=1, englishAdventureV11, ภาพ/คำศัพท์/MP3 และโค้ด Dashboard/Monster/ด่าน/รางวัลรอบก่อนคงเดิม ใช้ cache เสียงรุ่นเดิมต่อ; เปลี่ยนเฉพาะนโยบายเลือกเสียง การเข้าถึงแคชของ HTMLAudio และ UI ตั้งค่า

## ข้อกำหนดเสียงที่รับหลังส่งมอบรอบที่ 4 (ประวัติ)

ผู้ใช้เลือกผ่านข้อความส่งต่อจากแชท V8 ให้ Piper LJSpeech (`en_US-ljspeech-high` v1.0.0) เป็นเสียงหลักทุกคำและ A–Z ทั้งออนไลน์และออฟไลน์ ใช้ MP3 ก่อน และเสียงระบบ/เสียงอัดเป็นสำรองเมื่อไฟล์หลักเล่นไม่ได้ ต้องเตรียมแคชให้ครบและรักษาการยกเลิกเสียง/ระยะห่างตัวอักษรเดิม ข้อกำหนดถาวรอยู่ใน AGENTS.md และรายละเอียดอยู่ใน AUDIO_STANDARD_UPDATE.md

ขณะรับข้อความครั้งแรกบันทึกเอกสารเท่านั้น ยังไม่เปลี่ยนโค้ดหรือ ZIP รอบที่ 4: main.js ยังเริ่มจาก mode=auto เมื่อไม่มีค่าที่เลือกไว้ และ audio-controller.js ยังเรียกเสียงระบบก่อน MP3 ในโหมดนี้ สถานะนั้นเปลี่ยนแล้วในรอบที่ 5 ตามด้านบน โดยงานครอบคลุมค่าเริ่มต้น เซฟ audioSettings เดิม UI เสียง ลำดับ fallback แคช และ regression tests โดยคง key/ข้อมูลเรียนรู้ ไม่เพิ่มคำศัพท์จากชุดเสียงของ V8 โดยอัตโนมัติ

## สถานะรอบที่ 4

แก้ F13–F15 แล้ว: Dashboard แยก Review accuracy/Monster win rate/Gate counts, Monster ใช้16วินาทีตามdeadlineพร้อมพักเกมแบบแตะเล่นต่อ และคิว6คำที่คงที่ต่อชุด บันทึกmonsterNextWordหลังชนะ เพิ่ม30 regression cases รวม157/157ผ่าน Browserตรวจสูตร/เวลา/เล่นครบ6คำ/reloadต่อEGG และPauseจำลองในiframe ดู ROUND4_REPORT.md

save-store.js, เซฟkey/schema, โค้ดผจญภัย/รางวัล/replayรอบ3, เสียงPiper/ภาพ/คำศัพท์เดิมไม่เปลี่ยน F16loaderและSafariจริงยังค้าง

## สถานะรอบที่ 3

เพิ่ม persistent reward IDs ต่อรอบผจญภัยใน save-store/main; บันทึกเหรียญ Checkpoint หีบ Gate และ finish ก่อนเปลี่ยนหน้า เพิ่ม completedScreen และ replay ที่รักษายอดสะสม/ข้อมูลเรียนรู้ PLAY ไปด่านล่าสุดหลังเลือกตัวละคร ทดสอบ Node 127/127 และ browser fixture/reload/replay/Stage 1 กับ Stage 3 จริง ดู ROUND3_REPORT.md

เซฟเก่าเติม adventure แบบ additive และสำรอง raw ก่อนเขียนตามกลไกรอบ 1; ไม่เปลี่ยน key/schemaVersion และไม่หักยอดย้อนหลัง การเก็บเหรียญ/หีบถ้ำก่อนรอบนี้ไม่มีประวัติรายจุด จึงเริ่มติดตามหลังอัปเกรด

## สถานะรอบที่ 2

แก้ Monster ให้ใช้ความสูงที่มองเห็นจริง (visualViewport/dvh), ปุ่มคำ 5 ตัวอยู่หนึ่งแถว 6–8 ตัวสองแถว และแยก layout แนวนอนเตี้ย หลังแพ้แสดง Retry แทนแป้นเดิม เพิ่ม audio-controller.js, audio-manifest.js และ audio/ รวม MP3 41 ไฟล์ มีการทดสอบ Node 89 กรณีและ browser layout 28 กรณี + Retry 2 กรณี ดู ROUND2_REPORT.md

## สถานะรอบที่ 1 (ประวัติ)

ผู้ใช้อนุมัติสถิติทบทวน Timer ช่อง Gate และการรักษาเซฟเดิมแล้ว โค้ดปัจจุบันมี regression tests 53 กรณีผ่านใน Node และตรวจ UI บางส่วนใน Edge จริง ดู ROUND1_REPORT.md สำหรับผลล่าสุด ข้อมูล baseline ด้านล่างที่ไม่ได้ระบุเปลี่ยนยังใช้ได้ แต่เลขบรรทัดอ้างอิงเดิมใน AUDIT_REPORT เป็นของ commit ฐาน

รอบที่ 1 เพิ่ม save-store.js และ tests/; รอบที่ 2 เพิ่มเสียง MP3 โดยรักษา WORDS เดิมทั้งหมด มาตรฐานเสียง Piper LJSpeech และข้อกำหนดถาวรอยู่ใน AGENTS.md

## แหล่งอ้างอิงและขอบเขต

[Repository](https://github.com/Tawan-Junjao/English-advanture-arcade) / [commit ที่ตรวจ](https://github.com/Tawan-Junjao/English-advanture-arcade/commit/f98e2d8d7b36a6920cde805f128e75395557134f)

สาขา `main` ตรงกับ commit `f98e2d8d7b36a6920cde805f128e75395557134f` ทั้งตอนเริ่มและก่อนจัดทำเอกสาร README และข้อความ Build ยืนยัน V11.5.3 ไม่พบ tag ใน clone ไม่ได้ตรวจหรือแก้ V8

สำเนาพัฒนาอยู่ที่ `work/arcade` ใต้ workspace ของงานนี้ เอกสารทั้ง 6 ไฟล์ถูกใส่ใน root ของสำเนาและคัดลอกเป็น deliverable ใน `outputs` ยังไม่ push/merge/deploy บน GitHub

## โครงสร้างไฟล์ทั้งหมดของ baseline

มี 14 ไฟล์ tracked ที่ root ไม่มี package.json, bundler, backend, test suite, CI config, service worker หรือไฟล์เสียงที่บันทึกไว้

| ไฟล์ | บทบาท | สิ่งที่ตรวจจริง |
|---|---|---|
| README.md | บันทึก V11.5.3 | อ่านทั้งหมดและเทียบ README สองเวอร์ชันก่อนหน้า |
| index.html | หน้าจอ/ปุ่ม/โมดัล และโหลดสคริปต์ | อ่านครบ 104 บรรทัด |
| style.css | layout และชุดแก้ iOS V11.2–11.5.3 | อ่านครบ รวมกฎที่ override ท้ายไฟล์ |
| main.js | state, เสียง, กิจกรรม, Phaser scenes, event handlers | อ่านครบ 548 บรรทัด; syntax check และจำลอง |
| background.png | พื้นหลังร่วม 1600×900 | เปิดดูและโหลด HTTP 200 |
| heroes.png | sprite 512×256, 4 คอลัมน์ × 2 แถว, frame 128×128 | เปิดดู เด็กชายแถว 0/เด็กหญิงแถว 1 |
| coin.png | เหรียญ 96×96 | เปิดดูและโหลด HTTP 200 |
| gate.png | ประตู 180×260 | เปิดดูและโหลด HTTP 200 |
| checkpoint.png | ธง 160×220 | เปิดดูและโหลด HTTP 200 |
| chest.png | หีบ 220×180 | เปิดดูและโหลด HTTP 200 |
| stone-platform.png | แท่นหิน 320×120 | เปิดดูและโหลด HTTP 200 |
| logo.png | โลโก้ 1200×360 | เปิดดูและแสดงในเมนู |
| mascot.png | นก 420×360 | เปิดดูและแสดงในเมนู |
| monster.png | สัตว์ประหลาด 220×220 | เปิดดูและแสดงใน Monster Escape |

ปัจจุบันรอบ7ใช้ Phaser3.90.0 ที่ vendor/phaser-3.90.0.min.js; boot-loaderโหลด dependencies ตามลำดับและตรวจภาพก่อนmain มีerror/retryและscene guards CSS/JSใช้query v=1153-r7 ภาพยังอยู่ระดับเดียวกับHTML ไม่ต้อง npm install เพื่อเล่น ส่วนข้อมูลตารางข้างต้นเป็นไฟล์baselineก่อนรอบแก้ไข

## สถาปัตยกรรมและ flow

`main.js` เป็น IIFE เดียว ตัวแปร state/scene ซ่อนใน closure ใช้ DOM สำหรับเมนู หนังสือ Dashboard, Gate modal และ Monster Escape ส่วนเกมเดินใช้ Phaser Arcade Physics ขนาดฐาน 960×540, gravity 1400, Scale.FIT

```mermaid
flowchart TD
    Menu[Menu] --> Play[PLAY / เลือกเด็กชายหรือเด็กหญิง]
    Play --> World[World / Stage 1]
    World --> Gate[Spelling Gate]
    Gate --> S2[Stage 2 Sky Bridge]
    S2 --> S3[Stage 3 Stone Cave]
    S3 --> S4[Stage 4 Castle Path]
    S4 --> Completed[หน้าจบ / state.stage = 5]
    Completed --> Replay[ผจญภัยอีกครั้ง / เลือกตัวละคร]
    Replay --> World
    Continue --> Completed
    Menu --> Continue[CONTINUE ตาม state.stage]
    Continue --> World
    Continue --> S2
    Continue --> S3
    Continue --> S4
    Menu --> Monster[Monster Escape / 6 รอบ]
    Menu --> Book[Vocabulary Book / Review]
    Menu --> Parents[Parent Dashboard]
    Menu --> Settings[เสียง]
```

Monster เป็นกิจกรรม DOM แยกจากการเดิน ไม่ใช่ Phaser scene; รอบที่ 1 `show()` สลับ `.screen.active`/`game-active` พร้อมปิดกิจกรรมเก่า ยกเลิก timer/เสียง ล้างปุ่มเดิน และ destroy Phaser ที่ออกจากหน้า แต่ละ timer scope มี generation กัน callback เก่า

`game`/`scene` ใช้ World; `stage2Game`/`stage2Scene` ใช้ร่วมกันทั้ง Stage 2–4; หน้าด่าน 2–4 ใช้ `stage2Screen` เดียวแล้วเปลี่ยนชื่อ/scene

## ด่านทั้งหมด

| ด่าน | โลก/เริ่มต้น | แท่น/เหรียญ | จุดหลัก/รางวัล | จบด่านและ Continue |
|---|---|---|---|---|
| Stage 1 / World | 3200×540; x=100 หรือ 1860 เมื่อ checkpointReached | 4 แท่น; 10 เหรียญ (เหลือ 3 หลัง Checkpoint) | Checkpoint x1860: +1 ดาว; หีบ x2480: +10 เหรียญ/+2 ดาว; Gate x2850 | สะกดถูก +1 ดาว/+1 words/+15 mastery; บันทึก stage=2 ทันที; เปลี่ยนฉากหลัง 700ms |
| Stage 2 / Sky Bridge | 3600×540; x=110 | 9 แท่น/13 เหรียญ | finish ธง x3430 | +3 ดาว; stage=3; เปลี่ยนฉากหลัง 1100ms |
| Stage 3 / Stone Cave | 3700×540; x=100 | 10 แท่น/12 เหรียญ | หีบ x2450: +12 เหรียญ/+1 ดาว; finish x3500 | +3 ดาว; stage=4; เปลี่ยนฉากหลัง 1100ms |
| Stage 4 / Castle Path | 3900×540; x=100 | 10 แท่น/12 เหรียญ | finish ประตู x3650 | +5 ดาว; stage=5; physics pause ไม่มีฉาก Stage 5 |

Continue: 1→World, 2→Stage2, 3→Stage3, 4→Stage4, 5→completedScreen โดยไม่สร้างฉากหรือให้รางวัลเพิ่ม ทั้ง Stage 2–4 ยังไม่บันทึกพิกัด/Checkpoint ระหว่างทาง แต่จำเหรียญ/หีบที่เก็บแล้วในรอบ

PLAY เลือกตัวละครแล้วเล่นต่อด่านที่บันทึกไว้ หาก stage=5 ไปหน้าจบ ปุ่มผจญภัยอีกครั้งพาเลือกตัวละครแล้วจึงบันทึก stage=1/checkpoint=false และล้างเฉพาะ ledger ของรอบใหม่ ยอดสะสมและข้อมูลเรียนรู้ไม่ถูกล้าง

ตำแหน่งแพลตฟอร์ม/เหรียญและโค้ดฉากตรวจครบ; การกระโดดผ่านทุกแพลตฟอร์มจริงยังไม่ผ่านการทดสอบครบ

## การควบคุม

`bindHoldButton()` main.js:15–36 ผูก pointerdown/up/cancel/lostpointercapture ใช้ setPointerCapture และป้องกัน touch default การเดินใช้ boolean ซ้าย/ขวา (ซ้ายชนะเมื่อทั้งสองเป็น true) ความเร็ว 260/270/270/275 ตามด่าน กระโดด -620 เมื่อ `body.blocked.down` ไม่มี keyboard binding ใน source

มีการป้องกัน contextmenu/selectstart/dragstart/gesture และ touchmove ขณะ game-active CSS ใช้ user-select:none, touch-callout:none, safe-area, dvh และปุ่ม sticky/fixed การรองรับ input สองนิ้วตรวจจำลอง handler แล้ว แต่ยังไม่ทดสอบนิ้วจริง

## เสียงและคำศัพท์

ใช้ audio-controller.js สำหรับคิวเสียง โดย LJSpeech MP3 มาก่อนทุกครั้งแม้เซฟเดิม mode=auto/piper เสียงระบบใช้เฉพาะเมื่อ MP3 โหลด/ถอดรหัส/เล่นไม่ได้ และใช้เฉพาะเสียงติดตั้งในเครื่องเมื่อออฟไลน์ Settings แสดงเสียงหลักตายตัว พร้อมเลือกเสียงระบบสำรอง/ความเร็ว มี MP3 41 ไฟล์: A–Z 26, คำเดิม 10, กิจกรรม 5 พร้อม metadata/hash ใน audio/manifest.json ไม่ใช่ระบบ speech recognition

`speak()`/`spell()` เริ่ม request ใหม่จะยกเลิกอันเก่าด้วย generation; อ่านอักษรแยกแต่ละเสียง รอ onend แล้วพัก 350ms จึงอ่านตัวถัดไป ระบบเสียงเครื่องมี watchdog รอเริ่ม1,600ms และรอจบ10,000ms; Piper เล่นผ่าน AudioContext ที่ resume จาก gesture และมี HTMLAudio fallback ยกเลิกเมื่อเปลี่ยนหน้า/hidden/pagehide/blur ค่าตั้งเสียงเก็บใน state.audioSettings ส่วน key/schema เซฟเดิมยังอยู่

เริ่มเตรียม Cache Storage จาก gesture แรก หรือปุ่มเตรียมใน Settings รายงานพร้อมเมื่อครบ41/41 เท่านั้น ออฟไลน์นี้ครอบคลุมไฟล์เสียงขณะเกมเปิดอยู่ ไม่ใช่การเปิดเกม cold-start offline และยังไม่รับรองความถาวรของ cache

WORDS มี 10 คำไม่ซ้ำ ยาว 3–5 ตัวอักษร รอบที่ 2 เติมชื่ออักษรและ MP3 ครบ A–Z; Z ใช้ zee ตามเสียงอังกฤษอเมริกัน รายการเต็ม/แผนเพิ่มอยู่ใน VOCABULARY.md

Gate ยังเลือก `WORDS[state.words % WORDS.length]`; Monster สร้างคิว6คำตามลำดับจาก monsterNextWord เมื่อเริ่มชุด แล้วใช้ queue[round-1] ตลอดชุด ชนะบันทึก ID คำถัดไป Retryไม่เลื่อนคิว เซฟที่ไม่มีcursorใช้ words % WORDS.length เฉพาะเลือกจุดเริ่มเดิม

## State และ localStorage

primary key ยังคง `englishAdventureV11`; save-store.js โหลดและตรวจชนิดข้อมูล เติม defaults/schemaVersion=1 โดยไม่เขียนตอน load เก็บ unknown fields และ word IDs ไว้ สำรอง raw เดิมก่อนบันทึกรูปแบบใหม่ `save()` เปลี่ยน lastPlayed เมื่อเขียนสำเร็จและแจ้งข้อผิดพลาดทาง UI

คีย์สำรอง: `englishAdventureV11.backup.<reason>.<timestamp>[.<suffix>]`; `englishAdventureV11.beforeReset` เก็บชื่อคีย์สำรองล่าสุดก่อนล้าง ไม่มีการลบสำรองอัตโนมัติ หากสำรองไม่ได้จะไม่เขียนทับ primary อ่านรายละเอียดนโยบายและข้อจำกัดใน ROUND1_REPORT.md

| ฟิลด์ | ค่าเริ่มต้น | ความหมาย/ผู้เขียนปัจจุบัน |
|---|---|---|
| coins, stars | 0, 0 | รางวัลจากโลก ประตู Monster และจบด่าน |
| words | 0 | จำนวนครั้งผ่าน Gate/ชนะ Monster สะสม ไม่ใช่ unique words |
| character | boy | boy/girl จากหน้าเลือกตัวละคร |
| unlocked | [] | ชื่อคำที่ผ่าน Gate หรือชนะ Monster |
| mastery | {} | ชื่อคำ→0–100; ผ่าน Gate/Monster +15; review ถูก +10/ผิด -4 |
| reviewCorrect, reviewTotal | 0, 0 | รอบที่ 1 เพิ่ม total หนึ่งครั้งต่อข้อ; correct เพิ่มเฉพาะตอบถูก |
| gateCorrect, gateWrong | 0, 0 | จำนวนคำผ่านประตู / จำนวนการกดตัวอักษรผิด (คนละหน่วย) |
| monsterWins, monsterLosses | 0, 0 | จำนวนรอบที่ชนะ/แพ้ |
| monsterNextWord | ไม่มีในเซฟเก่า | ID คำถัดไปของ Monster บันทึกพร้อมรางวัลหลังชนะ |
| lastPlayed | empty string | ISO timestamp ของทุก save รวมการเปลี่ยนตัวละคร/reset |
| checkpointReached | false | World กลับ x1860 และไม่สร้างเหรียญ x<1860 |
| chestsOpened | 0 | เพิ่มเฉพาะหีบ Stage1; หีบ Stage3 ไม่เพิ่มตัวนี้ |
| stage | 1 | 1–4 สำหรับด่าน; เขียน 5 เมื่อจบ Castle Path |

รอบที่ 3 เพิ่ม adventure.version=1, run และ rewards[] เป็นรายการ ID รางวัลรอบปัจจุบัน เช่น stage1.coin.350, stage1.checkpoint, stage1.chest, stage1.finish, stage3.chest, stage4.finish ตัวล็อก scene เริ่มจากเซฟและตรวจ ownership ของ scene ก่อนรับรางวัล เก็บรางวัลและ stage ใน JSON เดียวกัน ยังไม่มี timestamp รายคำหรือประวัติรอบเก่ารายรายการ

รอบที่ 1 เซฟเก่าที่ถูกชนิด round-trip ได้พร้อมสำรองต้นฉบับ; field ผิดชนิดถูก normalize หลังสำรอง; JSON เสีย/รูปร่างผิด/รุ่นไม่รองรับจะเข้า protected mode เล่นใน memory ได้แต่ไม่เขียนทับเซฟเดิม Storage error ถูกจับและแจ้งผู้ใช้ มีการเทียบ primary ก่อนเขียนเพื่อไม่ทับข้อมูลจากแท็บอื่นที่ตรวจพบ แต่ไม่ใช่ atomic lock ข้ามแท็บ

localStorage แยกตาม origin จึงต้องรักษา origin เมื่ออัปเดตหรือจัดทำ migration โดยเฉพาะ ไม่ถือว่าการเปลี่ยน host จะพบเซฟเก่าอัตโนมัติ ([HTML Standard](https://html.spec.whatwg.org/multipage/webstorage.html#the-localstorage-attribute))

## หนังสือ การทบทวน และ Dashboard

Book แสดงคำที่ยังล็อกเป็นแม่กุญแจ; รายละเอียดคำเปิดให้ฟังคำ/สะกดและดูประโยค Review ต้องปลดล็อก >=2 คำ สุ่มคำกับตัวเลือกสูงสุด 4 คำ ตอบแล้วเปลี่ยนหลัง 900ms รอบที่ 1 ล็อกคำตอบหนึ่งครั้งต่อข้อและ cleanup เมื่อปิด modal/เปลี่ยนหน้า Book refresh Mastery ทันที

Dashboard แสดงความแม่นยำทบทวน = reviewCorrect/reviewTotal ×100; Monster rate = wins/(wins+losses) แยกต่างหาก; Gateแสดงคำที่ผ่าน/ครั้งที่กดผิด ไม่รวมหน่วยให้เป็นเปอร์เซ็นต์เดียว ไม่มีข้อมูลแสดง — ส่วน mastery เฉลี่ยและ weak words ยังใช้สูตรเดิม

ข้อจำกัดที่ยังอยู่: สถิติ review ย้อนหลังที่ไม่เคยบันทึกกู้คืนไม่ได้, accuracy รวมหน่วยต่างกัน, คำที่ผ่านอาจซ้ำ, เวลา “เล่นล่าสุด” เป็นเวลาบันทึก ไม่ใช่เวลาเริ่ม session

## หลักฐานรอบที่ 2

Node 89/89 ผ่าน; browser ในแอป Codex เล่น CAT/เปิด Phaser Stage1/เก็บค่าเสียงหลัง reload ได้, layout 5–8 ตัวครบ28กรณีและ Retry2กรณี, ถอดรหัส MP3ครบ41ไฟล์, เล่น APPLE และ A–Z จาก cache เมื่อ test harness ปิด network loader สำเร็จ ยังไม่ได้ทดสอบ Safari/อุปกรณ์จริงหรือฟังประเมินคุณภาพโดยมนุษย์

## หลักฐานรอบที่ 1 (ประวัติ)

- `node --test tests/save-store.test.cjs tests/game-regression.test.cjs`: 53/53 ผ่าน (mock DOM/Phaser/speech/storage/clock ไม่ใช่ Safari จริง)
- Edge: เซฟจากงาน audit เดิมโหลดได้; CAT review เพิ่ม 25→35 และจำนวนทบทวน 0→1; reload ยังคงค่า; Monster APPLE ชนะที่ 1024×900 แล้วกลับเมนูได้
- ยังไม่ยืนยัน reset/restore ผ่าน browser UI: เครื่องมือค้างที่ native confirm; ไม่ถือว่าผ่านด้วยเหตุที่ชุดจำลองผ่าน ดูรายงานรอบที่ 1

## วิธีตรวจและหลักฐาน baseline (ประวัติก่อนแก้)

- Node v24.22.3: `node --check main.js` ผ่าน
- `work/audit-probes.cjs`: รันซอร์สใน VM โดยจำลอง DOM/Phaser/speech/storage/clock และเปิด access เฉพาะใน memory ไม่แก้ main.js ผล 21 probes ใน `evidence/audit-results.json`
- Edge desktop ผ่าน CUA, localhost:8765 ซึ่งแยกจาก origin เกมจริง: เมนู ตัวละครหญิง ฉาก Stage1, Phaser/CDN, Monster หลายรอบ, Book, Review, Dashboard, reload, Settings และ viewport 375×667/375×812
- ภาพทั้ง 10 เปิดตรวจ; server log ยืนยันคำขอไฟล์เกมและภาพทั้งหมด HTTP 200; ไม่พบ error/warn ใน log ที่ browser tool ส่งกลับช่วงตรวจ
- ไม่มี Safari/iOS/iPadOS จริงในรอบนี้ ไม่ได้ฟังเสียงจริง ไม่ได้เล่นผ่านทุกด่าน end-to-end และไม่ได้ทำ upgrade บนเซฟจริง

รายละเอียดปัญหา/ลำดับงานอยู่ใน AUDIT_REPORT.md; เกณฑ์ทดสอบและรายการที่ยังค้างอยู่ใน TEST_PLAN.md
