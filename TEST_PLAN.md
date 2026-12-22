# TEST_PLAN — English Adventure Arcade

## อนุมัติเผยแพร่รอบ 21 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy กิจกรรมไดโนเป่าฟองรอบ 21 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r21-d625edf1e0915d78 เก็บรอบ 20 ที่สาขา archive/arcade-before-round21-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND21.md) · [ผลทดสอบในเครื่อง](ROUND21_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 21 · ไดโนเป่าฟอง · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** · รุ่น 1153-r21

1. รัน `node --test tests/*.test.cjs` ด้วย Node.js 24 ตรวจทั้งเกมและไดโนในทุกด่าน
2. ในโปรไฟล์ทดสอบแยก รัน `node tests/serve-round21.cjs` แล้วเปิด http://127.0.0.1:8788/arcade/ รอ Settings แจ้งพร้อม 64 ไฟล์และเสียง 41 ไฟล์
3. เปิด tests/play-round21-manual.html จากที่อยู่เดียวกัน เลือก “ตรวจรอบ 21 ต่อเนื่อง” ตรวจ dino, dinoSize, dinoPreview และชุดเดิม หน้านี้เขียนเซฟจำลอง ห้ามใช้กับเซฟผู้เล่น
4. ตรวจรังหลังเก็บเหรียญครบและหลัง reload ลองเล่นกับผู้มาเยี่ยมก่อนฟัก ทดสอบตอบผิด ปุ่มเก่า พักและเล่นต่อ ฟังตัวแรก สะกดหลังตอบถูก กดฟังจากรูปเมื่อเห็นสายรุ้ง และเทียบสถิติก่อนกับหลัง
5. ปิดแท็บทดสอบทั้งหมด หยุดเซิร์ฟเวอร์ ตรวจการเชื่อมต่อถูกปฏิเสธ เปิด URL เกมเดิมในแท็บใหม่ เล่นไดโนและ Continue เทียบ Dashboard อีกครั้ง

---


## อนุมัติเผยแพร่รอบ 20 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy กิจกรรมกระต่ายต่อดาวรอบ 20 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r20-b14e490469192f09 เก็บรอบ 19 ที่สาขา archive/arcade-before-round20-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND20.md) · [ผลทดสอบในเครื่อง](ROUND20_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 20 · กระต่ายต่อดาว · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** · รุ่น 1153-r20

1. รัน node --test tests/orbit.test.cjs และไฟล์ .test.cjs เดิมทั้งหมดจากรากซอร์ส
2. เปิด node tests/serve-round20.cjs ที่เครื่องทดสอบ เปิด http://127.0.0.1:8787/arcade/ รอเตรียมออฟไลน์ครบ ใช้โปรไฟล์สำหรับทดสอบเท่านั้น
3. เปิด http://127.0.0.1:8787/arcade/tests/play-round20-manual.html กดตรวจรอบ 20 ต่อเนื่อง รอจนจบก่อนกดปุ่มอื่น เครื่องมือนี้ใส่ข้อมูลจำลองใน origin ทดสอบ ห้ามใช้กับเว็บจริง
4. ตรวจเซฟ 4 ด่าน แตะและลากทั้ง 10 รูป กดผิด ใบ้ หยุดแล้วกลับมา ตรวจปุ่มเก่า ภาพรางวัล และเลือกฟังซ้ำ ทดสอบจอแนวตั้งและแนวนอน
5. ตรวจการใช้งานจากแคชหลังหยุดเซิร์ฟเวอร์ด้วยแท็บใหม่ และตรวจบนอุปกรณ์จริงแยกตาม SAFARI_DEVICE_CHECKLIST.md

---


## อนุมัติเผยแพร่รอบ 19 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy ว่าวสายรุ้งและการแก้ป้ายเหนือเพื่อนรอบ 19 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r19-673f16d282f0b16a เก็บรอบ 18 ที่สาขา archive/arcade-before-round19-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND19.md) · [ผลทดสอบในเครื่อง](ROUND19_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 19 · ทดสอบก่อนส่ง

1. ใช้โปรไฟล์จำลองแยก รัน Node tests ทั้งหมด รวม tests/kite-and-caption.test.cjs
2. รัน node tests/serve-round19.cjs เข้า /arcade/ เพื่อเตรียมแคช ตรวจชื่อรุ่น แล้วเปิด /arcade/tests/play-round19-manual.html บน 127.0.0.1:8786 แตะตรวจต่อเนื่อง รอจบก่อนสั่งชุดอื่นเพื่อไม่เปลี่ยน iframe หรือเซฟระหว่างทดสอบ
3. ตรวจ initial, waiting, hunt, one, rescued และกล้องเคลื่อนจริง ตรวจว่าวทุกด่าน การกระโดดกลางอากาศ การหยุดชั่วคราว ภาพอยู่หลังตัวละคร และข้อมูลจำลองก่อนหลังตรงกัน
4. ทดสอบเปิดใหม่ออฟไลน์หลังปิดแท็บและเซิร์ฟเวอร์ด้วยเซฟจำลองด่าน 4 ตรวจ Dashboard, Continue และ Settings
5. แยกหลักฐาน Windows, การสัมผัสจำลอง และการตรวจบน Safari จริงเสมอ

---


## อนุมัติเผยแพร่รอบ 18 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy วงดนตรีใต้ทะเลและหน้าแรกใหม่รอบ 18 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r18-0960a6e9c61a3ab7 เก็บรอบ 17 ที่สาขา archive/arcade-before-round18-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND18.md) · [ผลทดสอบในเครื่อง](ROUND18_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 18 · วงดนตรีใต้ทะเล · 22 ธันวาคม 2026

รัน node --test tests/reef-band.test.cjs และไฟล์ .test.cjs ทั้งหมด เปิดหน้า tests/play-round18-manual.html เฉพาะโปรไฟล์ทดสอบที่ยอมให้แทนเซฟใน 127.0.0.1:8785 เท่านั้น รอข้อมูลผลทดสอบของปุ่มที่กดครั้งล่าสุดก่อนเริ่มอีกปุ่ม เพราะทุกชุดใช้ iframe เดียวกัน

ตรวจโหมดคำและอักษรแรก การตอบผิด ใบ้ ปุ่มเก่า แตะซ้ำ เปิดวง แต่งเพลงเกิน 8 ตัว ย้อน ตามดาว คืนเพลงเดิม ปิดเพลงระหว่างเล่น พักแล้วไปต่อ ออกระหว่างเล่นซ้ำ และ Continue ด้วยเซฟสี่ด่าน ตรวจ 12 ขนาดกับ 7 สถานะพร้อมป้ายเซฟเก่า ตรวจระบบเดิม แคช เสียง และเปิดหลังหยุดเซิร์ฟเวอร์

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 18](ROUND18_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 17 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy บอลลูนล่าดาวรอบ 17 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r17-4fe66036e75bf9d8 เก็บรอบ 16 ที่สาขา archive/arcade-before-round17-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND17.md) · [ผลทดสอบในเครื่อง](ROUND17_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 17 · บอลลูนล่าดาว · 22 ธันวาคม 2026

1. รัน `node --test tests/sky-flight.test.cjs` และชุดทดสอบ .test.cjs ทั้งหมด
2. รัน `node tests/serve-round17.cjs` แล้วใช้ `http://127.0.0.1:8784/arcade/tests/play-round17-manual.html` เฉพาะโปรไฟล์ทดสอบที่ยอมให้แทนเซฟจำลองได้ ห้ามใช้กับเซฟผู้เล่น
3. ตรวจบอลลูนทั้ง 4 ด่าน กดเดินค้างตอนเข้า ลองผิด ขอใบ้ ฟังซ้ำ แตะสองครั้ง พักตอนกำลังบิน แล้วสะกดให้ครบ ตรวจอักษรซ้ำใน APPLE และห้ามมีคำเฉลยก่อนจบ เปิดคำถัดไปแล้วออกกลางคัน ตรวจฉาก ตำแหน่ง และเซฟดิบ
4. ตรวจ 8 ขนาดใน 5 สถานะ ตรวจการเดินกระโดด เมฆ ทางลับ เพื่อน รถไฟ ผีเสื้อ การสะกดและหยุดเสียง แคช และการเปิดเกมหลังหยุดเซิร์ฟเวอร์
5. ตรวจรายการที่เหลือบนเครื่องจริงตาม SAFARI_DEVICE_CHECKLIST.md

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 17](ROUND17_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 16 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy สวนผีเสื้อจับคู่รอบ 16 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r16-2cd909a0a28ce190 เก็บรอบ 15 ที่สาขา archive/arcade-before-round16-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND16.md) · [ผลทดสอบในเครื่อง](ROUND16_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 16 · สวนผีเสื้อจับคู่ · 22 ธันวาคม 2026

1. ในโฟลเดอร์เกม รัน `node --test tests/butterfly-garden.test.cjs` และรันไฟล์ .test.cjs ทั้งหมดใน tests ร่วมกัน
2. เปิด `node tests/serve-round16.cjs` ที่ 127.0.0.1:8783 ในโปรไฟล์ทดสอบแยก เปิด /arcade/ ให้แคชพร้อมก่อน แล้วเปิด /arcade/tests/play-round16-manual.html หน้าเครื่องมือนี้เขียนเซฟจำลอง ห้ามใช้กับเซฟจริง
3. ตรวจสวนผีเสื้อและจอผีเสื้อ ต้องไม่เปิดคำก่อนคู่ถูก ไม่คิดคะแนน ไม่ตอบจากปุ่มเก่า ผ่าน 40 ขนาดและสถานะรวมโดยไม่เลื่อน จากนั้นตรวจรถไฟ การเดินกระโดด เมฆ เพื่อน ทางลับ รอผลแต่ละชุดจบก่อนทำขั้นถัดไป
4. ตรวจ hash เกมและเล่นเสียงจากแคช ใส่เซฟจำลอง Stage 4 ปิดทุกแท็บเกม หยุด server เปิด URL เกมเดิม ทดสอบผีเสื้อ ด่าน 4 และ Dashboard หลัง reload แยกผลจากอุปกรณ์จริงเสมอ

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 16](ROUND16_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 15 — 10 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ15 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ15ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ15 SHA-256 d0edfb54b354f39ae0dcca4c80ef498dfe50412429d28219b7ca4afefddee352; BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; เก็บสาขา archive/arcade-before-round15-20261210 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. รถไฟอยู่ในหน่วยความจำเท่านั้น ไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked.

ผลlocalhost401/401 รถไฟ/Continue4fixture ปุ่มเดินกระโดด/เมฆ4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## รอบที่ 15 — รถไฟคำศัพท์ในสวน

รัน node --test tests/*.test.cjs รวมgarden-train21กรณี. Browserใช้serve-round15.cjsพอร์ต8782: train/trainLayout/controls/clouds/inspect/offlineAudio แล้วปิดแท็บหยุดserverและเปิดใหม่. ตรวจrawfixtureไม่เปลี่ยนจากรถไฟ, 3คำไม่ซ้ำ, ข้อผิด/ใบ้/พัก/ปุ่มเก่า/ยกเลิกเสียงและContinue4ด่าน. อย่าใส่fixtureบนเว็บจริง.

BUILD1153-r15/release1153-r15-ad2443a2d4b859da. **ยังไม่push/deployรอบ15**. Productionรอบ14 c5b3ccbf5377a1bf605bab011f0a7ecd24be481a ยังเดิม; ข้อความอนุมัติเผยแพร่ด้านล่างเป็นของรอบก่อน. ผลและข้อจำกัดดู ROUND15_REPORT.md.

## อนุมัติเผยแพร่รอบ 14 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ14 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ14ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ14 SHA-256 af29685a827587e4c989929927ef23f9031090abe2d20adb0664273cee3ee7bf; BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=93cee661ed46bd3ac95da3eb8aa20571c049fae9; เก็บสาขา archive/arcade-before-round14-20261209 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. Flagsดอกไม้ในledgerเดิมรักษาunknownfields/mastery/audioSettings/cursor.

ผลlocalhost380/380 เมฆ/ดอกไม้/ภารกิจเดิม4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## สถานะล่าสุด — รอบ14 สำหรับตรวจ 9 ธันวาคม 2026

เพิ่ม node --test tests/cloud-garden.test.cjs และรัน regression tests/*.test.cjs. ใช้ tests/serve-round14.cjs ที่8781และplay-round14-manual.htmlสำหรับfixtureแยก. ตรวจขึ้นเมฆ/พาhero/กระโดดเก็บครบ/พักbackground/ตัวนับ/เก็บซ้ำ/partialreload/replay/quota/conflict/rawsave. ตรวจภารกิจเดิม4ด่านและcache64/เสียง41/cold-offline. ผลและข้อจำกัดดูROUND14_REPORT.md.

BUILD1153-r14/release1153-r14-c3912b659ed30d3b; ฐานproduction13 main93cee661ed46bd3ac95da3eb8aa20571c049fae9. **รอบ14ยังไม่push/deploy**. ข้อความรอบก่อนด้านล่างเป็นประวัติ.

## อนุมัติเผยแพร่รอบ 13 รวมรอบ 11–12 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ 13 รวมรอบ 11–12 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ 11–13 ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ 13 SHA-256 98566da9bb1bf0656578602b27b7bbbaa180f66653bd79d5e5c1baf43f9cfaef; BUILD 1153-r13 / release 1153-r13-4136923af72a6fbb / 64 ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน main ก่อนเผยแพร่=146a630820543093b2cb4af6295c57cc27f1d313; เก็บสาขา archive/arcade-before-round13-20261209 และ ZIP เดิมทั้งหมด. คง URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. save-store.js เดิม, unknown fields, mastery, audioSettings, cursor และ reward ledger คงอยู่. ไม่ reset เซฟ/cache, force activate worker หรือเปลี่ยน origin/path; ไม่แตะ V8.

ชุดนี้รวมเสียงคำเต็มช้ารอบ 11 ทางลับ/ปริศนารอบ 12 และช่วยเพื่อน/สวนรอบ 13. ผล localhost 354/354 และผลตรวจเว็บจริงต้องแยกกัน. Safari/iPhone/iPad จริง นิ้วจริง Airplane Mode app/OS restart และเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่สำหรับผลจริงและวิธีย้อนรุ่น.

## เพิ่มการตรวจรอบ13

รันnode --test tests/*.test.cjsรวมfriend-adventure.test.cjs. ตรวจ no-writeตอนโหลด/ผิด/ใบ้, partial/complete reload, savefail/conflict, stale overlap, lifecycle, replay,คำและด้านสลับตามrun. Browser: node tests/serve-round13.cjs; URL127.0.0.1:8780/arcade/tests/play-round13-manual.html. ทดสอบด้วยเซฟจำลองเท่านั้น; ปุ่มfriendsใช้PhaserGame.step60Hz+PointerEvent ตรวจแต่ละภาพหลังreloadครบ4ด่าน; previewทดสอบ2ภาพต่อเนื่องStage1. ตรวจfriendLayout12กรณี/controls4/layout12/discover4/cache64/audio41และcold startเมื่อหยุดserver. เครื่องจริงต้องลองฟังขณะเดิน สองนิ้ว กระโดดใกล้ขอบแท่น ใบ้ ตอบผิด สลับแอป และเปิดใหม่ออฟไลน์. ห้ามล้างข้อมูลเว็บเพื่ออัปเดต.

## รอบ12 — เพิ่มการตรวจทางลับ

รัน node --test tests/*.test.cjs รวม discovery-adventure.test.cjs, playful-progress, Safari/audio/offline/monster/save regression. เปิด node tests/serve-round12.cjs และเข้า http://127.0.0.1:8779/arcade/tests/play-round12-manual.html เฉพาะเซฟจำลอง. ปุ่มตรวจทางลับและcontrolsใช้Phaser3.90.0จริงที่เดินด้วยGame.stepแบบ60HzในharnessและPointerEventสังเคราะห์ ไม่ใช่เวลาจริงหรือนิ้วจริง. วางตัวละครที่ป้ายเริ่มหนึ่งครั้งแล้วกระโดดไปตามขั้นจริง ไม่teleportไปรับตรา. เลือกผิด/ใบ้/ตอบถูก/ยืนยันถัดไป/เปิดทาง/เก็บตรา/reloadต้องไม่เพิ่มสถิติหลัก. ตรวจhashmainก่อนทุกloadเพื่อไม่ใช้workerเก่าทดสอบsourceใหม่. ปิดทุกแท็บtestแล้วเปิดใหม่เมื่อมีworkerรอ ไม่forceactivate. ตรวจmodal375×667/667×375/768×1024ทุก4ด่าน, cache64ไฟล์, เสียง41ไฟล์และcold offline. เพิ่มรายการเครื่องจริง: นิ้วสองนิ้ว, กดเปิดทางขณะเดิน, สลับแอประหว่างปริศนา/เสียง, toolbarและหมุนจอ, โหลดซ้ำหลังเก็บตรา, เล่นซ้ำ, เด็กหาเส้นทางด้วยตัวเอง.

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

## รอบ10 — ตรวจเป้าหมายสั้นและการกระโดด

ผลจริงล่าสุด: Node294/294, แคช64/64. รายละเอียดและข้อจำกัดอยู่ ROUND10_REPORT.md.

1. รัน node --test tests/*.test.cjs; playful-progress ตรวจรางวัลซ้ำ/reload/unknown fields/save failure, ตราเดิม/Replay, coyote100ms/buffer140ms/หมดเวลา/ห้ามdoublejump/lifecycle, review2–3คำ/ไม่ซ้ำ/สถิติ/หยุดชุด/ปุ่มเก่าที่ซ่อน.
2. รัน node tests/serve-round10.cjs 8776 แล้วเปิด /arcade/tests/play-round10-manual.html. ใช้เฉพาะlocalhost8776หรือ8777พร้อมเซฟจำลองและสำรองraw ไม่ใช้บนproduction. harnessเปลี่ยนตำแหน่งheroเพื่อทดสอบoverlap และใช้PointerEventสังเคราะห์ ไม่ใช่เด็กเล่นจริง.
3. ตรวจเป้าหมาย3เหรียญแต่ยังผ่านด่านได้เมื่อไม่ครบ; ตราตรงด่านที่ผ่าน, reloadไม่แจกใหม่, Replayไม่เสียคำศัพท์. ตรวจหน้าจบชุดทบทวนทั้งตอบถูกและผิด, เล่นอีกชุด/พัก/ปิด/ออกหน้าระหว่างรอ.
4. ตรวจ375×667,667×375,768×1024: canvasไม่ทับcontrols ปุ่มไม่น้อยกว่า60pxและไม่ล้น. ตรวจReview summary/เมนูใหม่แยกจากด่าน. ผลviewportจำลองไม่ใช่iOS.
5. ตรวจSettingsพร้อม64ไฟล์และhashตรงmanifest; ปิดแท็บทั้งหมด หยุดเซิร์ฟเวอร์ แล้วเปิดลิงก์เดิมในแท็บใหม่ Continue/reload/ParentDashboard. เก็บข้อมูลก่อนหลัง; ห้ามล้างstorage/cacheเพื่อทำให้ผ่าน.
6. บนอุปกรณ์จริงที่ยังรอ: Safariสองนิ้ว เดิน/กระโดดต้น-ท้ายแท่น, pointercancel, toolbarแนวตั้ง/นอน, blur/background, LJSpeechและช่องว่างเสียง, airplane mode/restartbrowser. ให้เด็กทดลองช่วงสั้นกับผู้ปกครอง สังเกตว่าเข้าใจเป้าหมายและเลือกพักได้ ไม่สรุปความสนุกจากผลอัตโนมัติ.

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

### วิธีทดสอบรอบ8ซ้ำ

1. ใน arcade/: รัน node tools/build-offline.cjs แล้ว node --test tests/*.test.cjs (PowerShell รุ่นที่ไม่ขยาย wildcard ให้ส่งรายชื่อ .test.cjs ผ่าน Get-ChildItem).
2. รัน node tests/serve-round8.cjs 8772 แล้วเปิด http://127.0.0.1:8772/arcade/tests/safari-round8-manual.html; ปุ่มเขียน fixture เฉพาะ origin นี้ และเก็บ JSON ใน round8-evidence/browser ที่อยู่ข้างโฟลเดอร์ arcade.
3. ตรวจ controls, audio, offlineAudio, gap, cancel, suspend แล้ว resume; inspect ต้อง61/61. รอแต่ละงานเสร็จก่อนกดถัดไป. หากมีแคชเก่าให้เปิดเกมรอข้อความอัปเดต ปิดทุกแท็บแล้วเปิดใหม่ ห้ามล้าง storage.
4. เก็บ inspect ก่อน ใส่ fixture Stage4 เปิดเกมรอ61/61 ปิดแท็บทั้งหมด หยุด server เปิดแท็บใหม่เข้า /arcade/ ตรวจ Continue/reload/Dashboard. เปิด server กลับแล้ว inspect เพื่อเทียบ raw ก่อน/หลัง.
5. กรณี HTTP/MIME/hash/partial/update/quota/range ใช้ tests/offline-game.test.cjs ซึ่งเป็น API simulation. ฟังเสียงคุณภาพ/นิ้วจริง/toolbar/airplane/restart ให้ใช้ SAFARI_DEVICE_CHECKLIST.md.

## อัปเดตการเผยแพร่รอบ 7 — 7 ธันวาคม 2026

เจ้าของอนุมัติ push/merge/deploy เฉพาะรอบ 7 แล้ว และยืนยันให้ทำต่อวันที่ 7 ธันวาคม 2026 ข้อความห้ามเผยแพร่ในรายงานรอบก่อนด้านล่างเป็นประวัติ ส่วนรอบ 8 ยังไม่อนุมัติเผยแพร่ ห้ามนำมารวมกับชุดนี้

PR #1 เผยแพร่ snapshot รอบ 7 ที่ commit 78cac858ad8415b532e24c3693d587367cc13f2b แล้ว แต่ตรวจเว็บจริงพบ GitHub Pages ส่ง MP3 เป็น audio/mp3 ขณะที่ worker เดิมรับเฉพาะ audio/mpeg ทำให้แคชเกมไม่ครบ ชุดแก้การเผยแพร่นี้ใช้ BUILD=1153-r7p1 / release=1153-r7p1-c3f0eba4ff772b83 รับสอง MIME นี้เฉพาะ MP3 พร้อมตรวจ SHA-256 ทุกไฟล์เหมือนเดิม ไม่รับ MIME ปลอมหรือ byte เสีย

ผ่าน Node tests 234/234 รวมกรณี header ของ Pages จริง, พารามิเตอร์/ตัวพิมพ์ใหญ่, offline และ range; เป็น API simulation ในเครื่อง ไม่ใช่ Safari/iPhone/iPad จริง ต้องตรวจผลเว็บหลัง deploy แยกต่างหาก ขณะจัดชุดนี้ยังไม่อ้างผลหลังเผยแพร่ patch

main.js, save-store.js, audio-controller.js, audio-manifest.js, CSS, Phaser, PNG10 และ MP3 41 ไฟล์ตรง byte รอบ 7 เดิม ไม่มีการเปลี่ยนเกม/ด่าน/เซฟ ใช้ englishAdventureV11/schemaVersion1 และ origin/path เดิม ห้ามล้างข้อมูลเว็บไซต์เพื่อรับอัปเดต เก็บรุ่นก่อนที่ archive/arcade-before-round7-20261206 และชุดรอบ7แรกที่ release/arcade-round7 พร้อม ZIP เดิม

กติกาถาวร: ทดสอบ Content-Type จากโฮสต์จริงด้วย โดยอนุญาต audio/mpeg หรือ audio/mp3 แบบตรงค่า หลังตัดพารามิเตอร์และปรับตัวพิมพ์เล็ก เงื่อนไข MIME ไม่แทน hash; เปลี่ยน runtime/template ต้อง rebuild worker/manifest และอัปเดต BUILD/query ให้ครบ ยังคง scope เฉพาะ Arcade ไม่มี skipWaiting/cache deletion/localStorage reset ดู DEPLOYMENT_ROUND7.md


## ผลรอบที่ 7 ที่รันจริง — 2026-12-06

- Windows Nodev24.22.3:230/230ผ่าน ไม่มีfail/skip (เดิม199+ใหม่31), syntax12ไฟล์ผ่าน, gitdiffcheckผ่าน; mainต่างจากรอบ6เฉพาะloader guards/preview error/ready signal;57ไฟล์ป้องกันhashตรงรอบ6
- tests/offline-game.test.cjs 19กรณี: manifest61/vendorhash, installก่อนactivate, fresh workerอ่านทุกไฟล์ออฟไลน์, root/index/query, scopeและURLอื่น, 404/MIMEผิด/hashผิด, partial/retry, updateเสียคงcacheเก่า, eviction/corruption, Thaierrornavigation, quota, MP3range, prepareร่วมกัน, scene loaderror/missingtexture/timeout/cleanup/complete
- tests/boot-offline-client.test.cjs 12กรณี: dependency/ภาพ/Phaserผิดรุ่น/initไม่สำเร็จ/retry, readyเฉพาะครบและcontrolled, insecure/registrationfail/partial/waitingupdate/wrongbuild โดยไม่อ่านเขียนเซฟ
- BrowserบนWindowsที่localhost8770/arcade/:hashCache61/61;decodePNG10และMP3 41,minRMS.07394594;เปิดContinueStage1/2/3/4และดูภาพจริงครบ
- Faultserver HTTP503ที่Phaser/ภาพ:แสดงerrorและลองใหม่ได้;ภาพหายระหว่างเข้าStage4หยุดcreateพร้อมretry,cache60/61ไม่พร้อม,คืนserver/repairได้61/61และเข้าStage4ได้
- ปิดแท็บเกม/หน้าทดสอบทั้งหมด แล้วหยุดprocessserver8770จริง เปิดแท็บใหม่ที่path/arcade/:เมนู/Settingsพร้อม61/ContinueCastle Pathและreloadซ้ำสำเร็จ Dashboard137เหรียญ42ดาวwords14/review80%; ไม่ใช่การปิดWi-Fiหรือrestartbrowserapp
- หลังเปิดserverเพื่ออ่านfixture rawเซฟstage4ก่อน/หลังfault/coldstart/reloadตรงทุกbyte รวมrate.72,mastery,cursor,rewardIDsและunknown fields;อีกorigin8771ใช้fixturestage3ยืนยันbootfailไม่เปลี่ยนrawและretryเข้าถ้ำได้
- viewportร้องขอ375×667:documentclient/scrollwidth360เท่ากัน (scrollbar),ปุ่มprepareสูง53.33px,status61/61เข้าถึงได้ผ่านการเลื่อน viewportคืนค่าแล้ว ไม่ใช่Safariจริง
- ยังไม่ทดสอบSafari/iPhone/iPadจริง,Wi-Fiปิด/airplanemodeจริง,restartbrowserapp/OS,iOSstorageeviction/Private Browsing,ฟังโดยมนุษย์,เล่นphysics/multi-touchครบ4ด่าน,เซฟผู้เล่นจริงหรือproductionupgrade

### วิธีรันรอบที่ 7 ซ้ำ

1. ในcheckoutรัน node tools/build-offline.cjs หลังเปลี่ยนruntime จากนั้น node --test tests/*.test.cjs
2. เปิดออนไลน์ทั่วไปด้วย node tools/serve.cjs 8770 แล้วไป http://127.0.0.1:8770/ รอSettingsแสดงพร้อม61ไฟล์ ปิดแท็บ หยุดserver แล้วเปิดURLเดิมใหม่ ตรวจContinue/reload ข้อมูลเดิม
3. สำหรับfault fixturesเท่านั้นใช้ node tests/serve-offline.cjs 8770 และเปิด http://127.0.0.1:8770/arcade/tests/offline-round7-manual.html; 8771ใช้แยกbootstrapfaultก่อนมีworker สำรองrawก่อนแทนfixture ไม่ใช้กับโดเมนเกมจริง
4. บนSafariเครื่องจริงที่ได้รับอนุญาต:เปิดHTTPSURLเดิมออนไลน์รอพร้อมครบ ปิดแท็บ/ปิดแอป ตัดเน็ต เปิดลิงก์เดิมหรือHome Screen ตรวจทั้ง4ด่าน/ภาพ/เสียง/สองนิ้ว/toolbar/เซฟ จากนั้นทดสอบเน็ตกลับ/อัปเดตโดยไม่ล้างข้อมูลเว็บไซต์

ผลรอบก่อนด้านล่างเป็นประวัติ

## ผลรอบที่ 6 ที่รันจริง — 2026-12-06

- Windows / Node v24.22.3: 199/199 ผ่าน ไม่มี fail/skip (รอบ 5 191 + ใหม่ 8), syntax 7 ผ่าน; diff check ผ่าน เทียบ hash ไฟล์ป้องกัน 24 ไฟล์รวม main/controller/save/CSS/ภาพตรงรอบ 5
- ตรวจ 38 MP3 เทียบไฟล์ต้นทาง V8.2.5 และ source manifest hash จริง; 5 approved samples ตรง byte; 3 วลีใหม่มีอัตราช่วงออกเสียงประมาณ 1.20–1.29 และ tail .15s; MP3 ทั้ง 41 ผ่านโครงสร้าง/sha/metadata
- Cache upgrade ใน Node: แคชเก่าครบไม่ทดแทนแคชใหม่, ทุก URL มี version, ไฟล์ใหม่ครบ 41, ขาด 1 แสดง partial, offline ใช้ทุกไฟล์ใหม่, fallback ไม่ใช้เสียงเก่า, ซ่อมโหลดเฉพาะไฟล์ขาด
- Browser ในแอปบน Windows: decode 41/41, min RMS=.07394594; ตรวจ SHA256 จาก Cache Storage จริง 41/41; เล่น A–Z 26/10 คำ/5 วลีสำเร็จทั้งออนไลน์และปิด loader เสียงจำลอง โดย Piper ครบ ระบบ 0 และ network fetch 0 หลัง precache
- HTMLAudio อ่าน blob จากแคชแล้วสะกด APPLE ครบ 5 รวม P ซ้ำ; MP3 เสียจำลองเรียกเสียงระบบติดตั้งจริงครบ 5 (ไม่ได้ใช้ fakeSystem); Stop หลังเริ่ม A/B ยัง idle เมื่อรอ 3s
- Browser legacy-cache fixture เป็น sentinel 41 รายการ ไม่ใช่ไฟล์ MP3 เก่า: เตรียมได้ใหม่ 41/41; ลบ Z ใน origin ทดสอบได้ partial 40/41, กลับออนไลน์ซ่อมแล้ว hash ตรง 41/41 แคชเก่ายังครบ
- Fixture mode=auto, rate=.72, stage3, coins137/stars42/words14 พร้อม mastery/cursor/reward IDs/unknown fields: raw string ก่อนและหลังเปิดเกม ฟัง APPLE ดู Dashboard และ reload ตรงทุก byte; Dashboard Review80%/Monster75%/Mastery62%; console error/warn ไม่พบในแท็บที่ตรวจ
- ยังไม่ทดสอบ: Safari/iPhone/iPad จริง, ฟังคุณภาพโดยมนุษย์, ปิด Wi-Fi จริง/lockscreen/background จริง, เซฟผู้เล่นจริง, physics และ multi-touch ครบ Stage1–4 ในรอบนี้ ไม่ใช้ผลจำลองแทนรายการเหล่านี้

### วิธีตรวจรอบที่ 6 ซ้ำ

ใน checkout ใช้ node --test tests/*.test.cjs และ node tools/serve.cjs 8769 แล้วเปิด http://127.0.0.1:8769/tests/audio-round6-manual.html เฉพาะ origin ทดสอบ ปุ่ม fixture สำรอง raw ก่อนแทนข้อมูล ห้ามใช้กับเกมจริง ปุ่ม inspectCaches ตรวจ hash จริง; seedOld/dropZ เป็น fault fixture สำหรับทดสอบเท่านั้น

บน iPhone/iPad ที่ได้รับอนุมัติให้ทดสอบ: เตรียมจน 41/41 ขณะออนไลน์ แล้วฟัง 10 คำ/A–Z/APPLE ซ้ำและวลี ใช้ลำโพงจริงเทียบตัวอย่าง จากนั้นปิดเน็ตขณะหน้าเกมยังเปิด ฟังซ้ำ ทดสอบเปลี่ยนหน้า/พัก/กลับเข้าเกมและ Safari toolbar พร้อมเดิน+กระโดดสองนิ้ว ตรวจเซฟ origin เดิม ไม่ถือว่าเกม cold-start offline ได้

ผลรอบก่อนด้านล่างเป็นประวัติ

Baseline V11.5.3 / `f98e2d8d7b36a6920cde805f128e75395557134f` • 2026-12-06 • ภาษาไทย

## ผลรอบที่ 5 ที่รันจริง

- Node v24.22.3 บน Windows: 191/191 ผ่าน ไม่มี fail/skip (เดิม 157 + เพิ่ม 34); syntax 7 ไฟล์ผ่าน, git diff --check ผ่าน; เทียบ hash ไฟล์คงเดิม 62 ไฟล์
- primary MP3 แม้มีเสียงระบบ/เซฟ mode เก่า, A–Z ออนไลน์/แคชออฟไลน์, APPLE/P ซ้ำ, คำเดิม 10 + วลี 5, gap 350ms, rate, cancel ระหว่างโหลด/เสียง/gap, hidden และ watchdog
- fallback เมื่อ MP3 ขาด/เล่นไม่ได้/decoder ผิด/blocked; เสียงระบบล้มเหลวไม่วนซ้ำ; ออฟไลน์ใช้เฉพาะ localService; cache quota/HTML ผิดชนิด/ไม่มี API ไม่รายงานพร้อมเท็จ
- เซฟโหมดไม่มีค่า/auto/piper/piper-first โหลดแล้วไม่เขียน storage; เปลี่ยนความเร็วคงข้อมูลเรียนรู้/unknown nested fields; เขียนล้มเหลวคง raw
- browser ในแอป Codex บน Windows: ถอดรหัส 41/41, cache 41/41, A–Z Piper 26/เสียงระบบ 0, คำเดิม Piper 10/ระบบ 0; จำลองปิดตัวโหลดเสียงแล้วยัง A–Z 26 และ HTMLAudio APPLE 5 จากแคชโดย fetch 0
- MP3 เสียและออฟไลน์แบบจำลอง ใช้เสียงระบบติดตั้งจริงอ่าน APPLE สำเร็จ 5 เสียง (ไม่ได้ใช้ fakeSystem); Stop คง idle หลังรอ 3s; fixture auto ปรับ .72→.73/reload คงยอด 137/42/words14 และข้อมูลเรียนรู้
- Settings ที่ viewport 375×667 อ่านได้ ปุ่มสูง 53.33px ไม่มีแนวนอนล้น; ไม่ใช่ Safari จริง Console error/warn ที่อ่านจากแท็บทดสอบและเกมว่าง
- ยังไม่ทดสอบการฟังโดยมนุษย์, iPhone/iPad/Safari, ปิด Wi-Fi/lockscreen จริง, physics ครบทุกด่าน หรือเซฟผู้เล่นจริง ดู ROUND5_REPORT.md และ evidence

## ผลรอบที่ 4 ที่รันจริง

- Node157/157ผ่าน (เดิม127 + Dashboard/Monster30) ไม่มีfail/skipped; syntax7ไฟล์และdiff checkผ่าน; hash62ไฟล์ที่คงเดิมตรงรอบ3 โค้ดWorld–Stage4/รางวัล/replayและWORDSตรงเดิม
- สูตรReview0/0,0/4,2/3,8/10,4/4; Monsterแยกตัวหาร; renderไม่เขียนเซฟ; เซฟเก่าคงข้อมูลและledger
- Timerที่12sยังเหลือ4,แพ้ที่16s,wrong3หัวใจหมด,ก่อน/ตรงdeadline, callbackล่าช้า, pauseเศษเวลา, win-delayพัก, อักษรซ้ำ, staleResume/Retry และHome
- คิวเริ่มจากทุกคำ10ตำแหน่ง,6คำไม่ซ้ำ,ชุดถัดไปวนท้าย,Retry,Home/reload,saveล้มแล้วretry,reset/restorecursor
- BrowserจริงในแอปCodexบนWindows localhost:8767: Dashboard80%/75%และGate2คำ/99ครั้งหลังreload;เวลา16→4ยังไม่แพ้→0แพ้;wrong3แสดงหัวใจหมด;เล่น6คำครบและreloadเริ่มEGG
- Browseriframeใช้blurจำลอง:พัก17sแล้วคงเวลาและAP, resumeใช้Pที่เหลือจนAPPLEสำเร็จ;ปุ่มResumeสูง44pxอยู่ครบที่375×500และ568×320 นี่ไม่ใช่การสลับแอปจริง
- มีconsoleMutationObserver2รายการไม่มีsourceในแท็บiframeระหว่างnavigation ไม่พบคำสั่งนี้ในไฟล์โครงการและหน้าเกมตรงconsoleerror/warnว่าง แต่ยังระบุต้นทางข้อความไม่ได้ บันทึกไว้ในรายงาน ไม่สรุปว่าconsoleสะอาดทุกการทดสอบ
- ยังไม่ทดสอบSafari/iPhone/iPadจริง,backgroundจริง,เสียงมนุษย์หรือphysicsครบ4ด่าน รอบ4ไม่เปลี่ยนระบบเหล่านี้



## ผลรอบที่ 3 ที่รันจริง

- Node127/127ผ่าน: ของเดิม89 + adventure-progress24 + adventure-save14 ไม่มี fail/skipped; syntax6ไฟล์ผ่าน; หลักฐาน evidence/tests.tap และ verification.json
- จำลอง reload/duplicate physics callback ของเหรียญ Stage1–4, Checkpoint/หีบทั้งสองด่าน, finish/destination, Homeระหว่างรอ, callbackเก่าข้ามrun, PLAYทุกด่าน, replayสองรอบ, reset/restoreledger, write failure/conflict และ migrationเซฟเก่าstage1–5
- Browser ในแอป Codex บน Windows localhost:8766: completedหลังContinue/PLAY/reloadไม่มีรางวัลเพิ่ม; ยกเลิกreplayได้; เลือกเด็กชายแล้วstage1/run2/checkpointfalseพร้อมยอด137/42และข้อมูลเรียนรู้เดิม; เซฟCheckpointจริงreloadยัง137/42; PLAYเลือกเด็กหญิงจากstage3เปิดStone Caveจริง
- หน้าจบตรวจ375×667,320×568,568×320,768×1024 ปุ่มreplayสูง53.33px แนวนอนเตี้ยเลื่อนหน้าไปกดHomeได้; เป็นviewport desktop ไม่ใช่Safari
- หน้าfixture tests/adventure-manual.html เขียนเฉพาะ127.0.0.1หรือlocalhost:8766 เก็บต้นฉบับครั้งแรก รัน node tools/serve.cjs 8766; ห้ามใช้originเซฟจริง
- ยังไม่เล่นStage1–4ด้วยphysicsจริงครบเส้นทาง, ไม่ใช่การทดสอบSafari/สองนิ้ว/เสียงมนุษย์หรือstorageเต็มจริง; ตรวจmigrationด้วยfixtureเท่านั้น
- ยังต้องตรวจG01–G09บนอุปกรณ์จริง โดยเน้นเก็บของ→reload, จบ→Homeก่อนtransition, replay→reload และยืนยันค่าบนDashboardก่อนเผยแพร่



## ผลรอบที่ 2 ที่อนุมัติแล้ว

- Node tests ทั้งหมด89/89ผ่าน: เซฟ25 + เกมเดิม28 + audio controller28 + integration5 + audio assets3
- รันจาก checkout: `node --test tests/*.test.cjs` ไม่ต้องติดตั้ง dependency สำหรับ tests
- Browser ในแอป Codex บน Windows: layoutคำ5–8 ผ่าน28กรณี (375×667,320×568,375×500,568×320,667×375,768×1024,1024×768); คำ5หนึ่งแถว คำ6–8สองแถว ปุ่มสูง58–76px
- Retry+ข้อความเสียง ที่568×320และ375×500ผ่านหลังแก้; ปุ่มRetryสูง44px
- Browser decoderอ่านMP3ครบ41ไฟล์/RMSไม่เป็นศูนย์; APPLEและA–Zจบครบเมื่อtest harnessตัดเครือข่ายตัวโหลดเสียงแล้วอ่านcache; ไม่ใช่flight modeจริง
- เกมจริงในbrowserกดCATชนะได้, เปิดPhaserStage1ได้, เลือกPiperแล้วreloadยังจำค่า; consoleerror/warnช่วงตรวจว่าง
- **ยังไม่ทดสอบ** Safari/iPhone/iPadจริง, toolbar/safeareaจริง,สองนิ้วจริง,เสียงที่มนุษย์ฟัง, silentmode/backgroundaudioจริง, cold-startofflineทั้งเกม
- ก่อนreleaseต้องให้ผู้ใช้ฟังตัวอย่างA–Z/APPLE และทดสอบโทรศัพท์/แท็บเล็ตจริงทั้งportrait/landscape/toolbar เปิดปิด โดยเฉพาะA/I/L/W/Zและpause350ms
- หน้าmanualเฉพาะทดสอบ: tests/audio-manual.html และ tests/layout-fixture.html?letters=8 ไม่เชื่อมเซฟผู้เล่น/ไม่เพิ่มคำในเกม

## ผลรอบที่ 1 ที่อนุมัติแล้ว (ประวัติ)

- ผ่าน 53/53 automated tests: save-store 25 กรณี และเกมผ่าน VM 28 กรณี ด้วย Node v24.22.3
- รันใน checkout รอบที่ 1: `node --test tests/save-store.test.cjs tests/game-regression.test.cjs` ไม่ต้องติดตั้ง npm dependencies
- Syntax check main.js/save-store.js และ git diff --check ผ่าน; ดูผลดิบในชุดส่งมอบ round1/evidence
- Edge จริง: โหลดเซฟทดสอบเดิม ตอบ CAT ถูก ปิด review ก่อนเปลี่ยนข้อ ตรวจ Book/Dashboard และ reload ค่าคงอยู่; Monster APPLE สำเร็จแล้วกลับเมนูได้ที่ viewport 1024×900
- หน้าเตี้ยยังตัดปุ่ม Monster (F05) ไม่อ้างว่ารอบนี้แก้; native confirm แสดงจริง แต่การ dismiss/accept ผ่านเครื่องมือค้าง จึงยังไม่ยืนยัน reset/restore UI บน Edge
- ยังไม่ทดสอบ Safari/iPhone/iPad, เสียงที่ได้ยินจริง, multi-touch จริง, ทุกด่าน end-to-end, storage เต็มจริง และ migration กับเซฟผู้เล่นจริง
- ขั้นก่อน release: ทดสอบ manual reset cancel→confirm→restore→reload ด้วยเซฟทดสอบ; Monster win→Home แล้วรอ >20s ตรวจสถิติ; เล่น Gate→Stage2→3→4 จริงบน Safari พร้อมเซฟเก่าและกรณี storage error

การทดสอบรอบที่ 1 รันจาก source ใหม่; คำสั่ง audit-probes และตาราง P/B ด้านล่างเป็นหลักฐาน baseline เดิมเท่านั้น ห้ามใช้เป็น acceptance tests ของ source ใหม่

## สถานะการทดสอบรอบรับช่วง (ประวัติก่อนแก้)

| กลุ่ม | สถานะ |
|---|---|
| อ่านซอร์ส 4 ไฟล์และเปิดภาพ10ไฟล์ | ทำจริงครบ |
| Syntax `node --check main.js` | ผ่าน |
| Probes P01–P21 | รันจริงใน simulation; พบปัญหาตาม AUDIT_REPORT ไม่ใช่เกมผ่านทุกข้อ |
| Edge UI B01–B07 | ทำจริงบางกิจกรรม: Phaser/Stage1/Monster/Book/Review/Dashboard/reload/Settings/viewport |
| Safari/iPhone/iPad | ยังไม่ทดสอบ |
| เสียงที่ได้ยินจริง | ยังไม่ทดสอบ |
| เล่นครบ4ด่าน end-to-end | ยังไม่ทดสอบ; ตรวจ sourceและจำลอง transitionแล้ว |
| อัปเกรดกับข้อมูลผู้เล่นจริง | ยังไม่ทำ; ตรวจ round-tripด้วยfixtureเท่านั้น |

ชุดทดสอบนี้กำหนด acceptance ที่ต้องผ่านหลังได้รับอนุมัติแก้เกม ไม่อนุญาตให้เพิ่มคำหรือเปลี่ยนเกมเพื่อให้ทดสอบในรอบรับช่วง

## วิธีรันหลักฐานซ้ำ

ใช้ checkout ของ Arcade ที่ baseline ข้างต้นและ Node.js สคริปต์ไม่ต้องติดตั้ง npm package ไม่ติดต่อเครือข่าย และไม่ใช้ localStorage ของ browser จริง สคริปต์เปิด access ภายใน IIFE เฉพาะสำเนาใน memory และจำลอง DOM/Phaser/WebSpeech/clock

```powershell
# ทำงานใน checkout Arcade ที่ตรวจแล้วว่าเป็น repository ถูกต้อง
node --check main.js
$env:ARCADE_REPO = (Get-Location).Path
node 'PATH_TO_HANDOFF/evidence/audit-probes.cjs'
Remove-Item Env:ARCADE_REPO
git diff --exit-code -- index.html main.js style.css
```

แทน PATH_TO_HANDOFF ด้วยตำแหน่งที่แตกชุดเอกสาร ผลรันเขียน audit-results.json ในโฟลเดอร์เดียวกับสคริปต์ ควรคัดลอกโฟลเดอร์หลักฐานก่อนรันหากต้องการรักษาผล baseline เดิม สคริปต์เป็น diagnostic baseline; บาง assert ยืนยันพฤติกรรมบั๊กเดิม หลังแก้ต้องปรับเป็น acceptance assertions ที่คาดหวังใหม่ ไม่ใช้ผล “observed” เป็น CI pass โดยตรง

หากเปิดด้วย HTTP ให้ใช้สำเนาเกมและ origin ทดสอบแยก ไม่ใช้ปุ่ม reset กับเซฟจริง บันทึก commit, URL, OS/device, browser version, voice, orientation, viewport, toolbar state, expected/actual และหลักฐานทุกครั้ง

## รายการจำลองที่รันแล้ว

| Probe | ตรวจ | ผล baseline |
|---|---|---|
| P01 | คำซ้ำและ mapping | 10คำไม่ซ้ำ; ขาดเฉพาะ U–Z จาก alphabetเต็ม |
| P02 | ข้อความ TTS/rate/cancel | AILถูก; UVWXYZว่าง; speakทุกครั้งcancel |
| P03 | reviewซ้ำและสถิติ | สองtapได้mastery20; counters0 |
| P04 | ปิดreviewระหว่างรอ | callback/เสียงยังทำงาน |
| P05 | Monsterไม่ตอบ | แพ้12s, timerเหลือ4 |
| P06 | Monster win→Homeเร็ว | รอบใหม่/แพ้เกิดหลังออก |
| P07 | คำ6รอบ | cat fish bee egg lion cat |
| P08 | เซฟเก่าขาดfield/extra field | defaultsเติม, ข้อมูลเดิมคงอยู่หลังsave/load |
| P09 | JSONเสีย/null unlocked | fallbackdefaults/เกิดerrorตามลำดับ |
| P10 | setItemล้ม | errorหลุดจากsave |
| P11 | ContinueหลังCheckpoint | เหลือเหรียญx2100/2420/2660; ดาวCheckpointซ้ำได้ |
| P12 | เปิดหีบWorldหลังสร้างใหม่ | รับ20เหรียญ/4ดาวจาก2ครั้ง |
| P13 | ทุกscene/transition2→3→4 | สร้างและเปลี่ยนได้ในmock; จบเป็นstage5 |
| P14 | Continue1–5 | World/Stage2/Stage3/Stage4/Stage4; rewardStage4ซ้ำได้ |
| P15 | Stage2 finish→Home | เด้งกลับStage3 |
| P16 | PLAYเซฟstage4/checkpoint | Worldแต่stageยัง4และspawn1860 |
| P17 | Monster→Gate | เติมslotMonsterแทนGate |
| P18 | input handlerแยกนิ้ว | เดิน+กระโดดพร้อมกันในmock; cancelเดินได้ |
| P19 | ไม่มีspeech API | bootstrapล้ม |
| P20 | Gateตอบถูก/ฟังช่วงหน่วง | stage2ถูก; ฟังDOGขณะโจทย์CATเพิ่งจบ |
| P21 | เก็บเหรียญStage2แล้วสร้างใหม่ | เหรียญเดิมเกิดใหม่ |

## อุปกรณ์ที่จะต้องทดสอบหลังอนุมัติ

| อุปกรณ์ | เงื่อนไข |
|---|---|
| iPhone จอเล็ก | Safariแนวตั้ง/แนวนอน; toolbarขยาย/ย่อ; safearea; viewportสั้น |
| iPhone จอสูง/มีรอยบาก | สองนิ้ว/gesture/หมุนจอขณะกด/กลับจากlockscreen |
| iPad | Safariแนวตั้ง/แนวนอน; Split View หากรองรับ; ปุ่มใหญ่ครบ |
| Edge/Chromium desktop | regressionพื้นฐานและconsole/network ไม่ใช้แทนSafari |

บันทึกรุ่นอุปกรณ์/OS/Safariจริง เลือกรุ่นเก่าสุดที่ต้องรองรับร่วมกับผู้ใช้ก่อนประกาศ support matrix ไม่เดาจากขนาดหน้าจออย่างเดียว

## เสียงและการสะกด

| ID | ขั้นตอน | ผลที่ต้องได้ | สถานะตอนรับช่วง |
|---|---|---|---|
| A01 | เปิดSafariใหม่ → PLAY/Monster → ฟังคำ | เสียงเริ่มได้หลังการโต้ตอบ ไม่ค้างเงียบ | N |
| A02 | ฟังA/I/LและA–Zทีละตัวบนเสียงอังกฤษที่เลือก | A ay, I eye, L ell; ไม่มีcapital; ทุกตัวครบ | ข้อความAILในmockผ่าน; เสียงจริงN |
| A03 | ฟังcat, apple, lion, milk, fixture6/7/8 | ลำดับครบ แยกจังหวะ ไม่มีเสียงขาด/สลับ | N |
| A04 | กดฟังคำ/สะกดสลับเร็ว10ครั้ง | ไม่มีqueueค้าง/เสียงซ้อน; คำปัจจุบันถูก | N; พบความเสี่ยงcancelจากS |
| A05 | เริ่มเสียงแล้วHome/ปิดreview/เปลี่ยนด่าน | หยุดตามกิจกรรม; ไม่มีเสียงเก่าย้อนกลับ | baselineล้มในP04/P06 |
| A06 | voice listว่าง/โหลดช้า/เสียงที่เลือกหาย | รอหรือfallbackพร้อมข้อความที่เหมาะสม; เกมไม่ล้ม | N |
| A07 | ล็อกจอ/สลับแอป/กลับมา/เน็ตหาย | จัดการpause/resume/errorได้ ไม่มีtimerเสียงเก่า | N |
| A08 | Gateตอบถูกแล้วกดฟังระหว่างหน่วง | ไม่อ่านคำโจทย์ถัดไปก่อนเข้าstageใหม่ | baselineล้มP20 |

การจับระยะเสียง: อัดเสียงหรือจับเหตุการณ์ utteranceจริงเพื่อวัด gap พร้อมให้ผู้ปกครองประเมินว่าเด็กฟังแยกได้ อย่าถือcommaเป็นระยะเวลาแน่นอน ค่าpauseใหม่เป็นสิ่งที่ต้องทดลอง ไม่ล็อกตัวเลขก่อนฟัง

## Touch และ layout

| ID | ขั้นตอน | ผลที่ต้องได้ |
|---|---|---|
| U01 | APPLEที่จอเล็กทั้งGate/Monster | 5ปุ่มครบหนึ่งแถว ทุกปุ่มกดได้; EdgeMonster375×812ผ่านเฉพาะlayout |
| U02 | fixture6/7/8ในทั้งสองกิจกรรม | 2แถว ปุ่มยังใหญ่ ช่องคำครบ; ยังไม่รันbrowserเพราะไม่มีคำจริงยาว6–8 |
| U03 | 375×667/แนวนอน/toolbarขยาย | ปุ่ม/Retryไม่ถูกบังหรืออยู่นอกพื้นที่กด; baselineMonsterล้มB02 |
| U04 | กดเดินค้างนิ้ว1 กระโดดนิ้ว2สลับซ้ายขวา | เดินไม่หลุด กระโดดทำงาน ปล่อยแต่ละนิ้วถูกต้อง |
| U05 | ลากนิ้วออก/ยกนิ้ว/กดค้าง/หมุน/สลับแอป | ไม่เดินค้าง ไม่มีเมนู/เลือกข้อความหรือภาพลาก |
| U06 | เปิดMonsterแล้วกลับไปGate | ตัวอักษรเติมเฉพาะช่องGate; baselineล้มP17 |
| U07 | โจทย์P/P,E/Eและtapเร็ว | ใช้ปุ่มที่ซ้ำแยกกันได้ ตอบครั้งเดียว; BEEผ่านUIบางส่วน |

## การทบทวนและ Dashboard

| ID | Fixture/ขั้นตอน | ผลที่ต้องได้ |
|---|---|---|
| R01 | unlocked0/1คำ → Review | ไม่เริ่มก่อนมี2คำ; ข้อความเข้าใจได้ |
| R02 | unlocked2คำ; ถูก1/ผิด1 | total2/correct1, masteryตามสูตร แล้วreloadค่าเดิม |
| R03 | doubletapคำตอบภายใน900ms | นับเพียงครั้งเดียว เปลี่ยนโจทย์ครั้งเดียว |
| R04 | ตอบแล้วปิด/เปิดใหม่ทันที | callbackเดิมไม่เปลี่ยนโจทย์ใหม่หรือส่งเสียง |
| R05 | mastery0,96,100 → ถูก/ผิด | clamp0–100; ค่าBook/detail/Dashboardตรงกัน |
| R06 | ใส่countersที่ทราบผล | accuracyตรงสูตรที่อนุมัติ และแยกหน่วยอักษร/คำ/รอบชัด |
| R07 | wordsสะสมมากกว่าunlocked | “คำที่ผ่าน”กับ“คำที่ปลดล็อก”ไม่ใช้แทนกัน |

## Monster และการเปลี่ยนหน้า

| ID | ขั้นตอน | ผลที่ต้องได้ |
|---|---|---|
| M01 | จับเวลาจาก16โดยไม่ตอบ | เวลากับdangerสอดคล้องกติกาที่อนุมัติ; baselineแพ้12sเหลือ4 |
| M02 | ตอบผิด3ครั้ง/ตอบถูกลดdanger | แพ้/ชนะครั้งเดียว ไม่มีrewardซ้ำ |
| M03 | ชนะ→Homeภายใน1100ms | ไม่เริ่มรอบใหม่/บันทึกแพ้/พูดหลังออก |
| M04 | เข้า→Homeก่อน250ms; restartเร็ว | ไม่มีspeech/timerเก่ารบกวนsessionใหม่ |
| M05 | เล่นจบ6รอบและRetry | จำนวนรอบ/ชนะ/แพ้ตรงเหตุการณ์ คำกระจายตามแบบที่อนุมัติ |
| M06 | backgroundหลายวินาทีแล้วกลับ | นโยบายpauseชัดเจน ไม่ทำโทษเด็กจากtimerที่มองไม่เห็นโดยไม่ตั้งใจ |

## Stage1–4, Continue และรางวัล

| ID | ขั้นตอน | ผลที่ต้องได้ |
|---|---|---|
| G01 | ตัวละครทั้งสองเดิน/กระโดดทุกplatform | physics/animationถูก ไม่ติดหรือผ่านพื้นผิด |
| G02 | Stage1เก็บเหรียญ→Checkpoint→reload | spawn1860; ไม่สร้างเหรียญx<1860; ยอดเดิมอยู่ |
| G03 | Continueซ้ำหลังCheckpoint/เปิดหีบ | ไม่มีดาว/หีบซ้ำตามนโยบายrunที่อนุมัติ |
| G04 | Gateถูก → Stage2 → Stage3 → Stage4 | เปลี่ยนอัตโนมัติครั้งเดียว; rewardถูก; stageเซฟล่าสุด |
| G05 | Home/รีโหลดระหว่าง700/1100ms | ไม่มีเด้งกลับจากcallbackเก่า Continueไปสถานะที่นิยามไว้ |
| G06 | เก็บของStage2/3/4แล้วreload | ตามนโยบายreplay/persistent IDs; ไม่เพิ่มเงินโดยผิดพลาด |
| G07 | หีบStone Cave | +12เหรียญ/+1ดาวครั้งเดียวต่อเงื่อนไขrun; ตัวนับหีบมีความหมายชัด |
| G08 | จบCastlePath→Home→Continue | completed/replayชัด ไม่ต้องสร้างStage5เพื่อแก้ปัญหา |
| G09 | เซฟstage3/4→PLAYเลือกตัวละคร→Home→Continue | ด่านแสดงกับsaved stageสอดคล้อง ห้ามล้างความก้าวหน้าเงียบๆ |

## เซฟเก่าและการอัปเดต

| ID | Fixture | ผลที่ต้องได้ |
|---|---|---|
| S01 | เซฟV11.5.3ครบทุกfield; coins/stars/masteryไม่เป็นศูนย์ | upgrade/load/save/reloadคงค่าเดิม |
| S02 | เซฟที่ขาดfieldใหม่/มีunknown field | เติมdefaultที่ขาดเท่านั้น; ไม่ลบข้อมูลที่ยังไม่รู้จัก |
| S03 | JSONเสีย, null/array/stringแทนobject, null unlocked/mastery | ไม่ทับข้อมูลต้นฉบับ; แจ้ง/กู้ได้ตามแบบ |
| S04 | countersเป็นstring/ติดลบ/NaN; stageนอกช่วง | validateตามนโยบาย; ไม่เกิดการต่อstringแทนบวกตัวเลข |
| S05 | getItem/setItemโยนexception/storageเต็ม | เกมไม่ล้ม; ผู้ใช้รู้ว่าบันทึกไม่ได้; ข้อมูลก่อนหน้าคงอยู่ |
| S06 | เพิ่มคำใหม่หลังปลดล็อก10คำเดิม | IDs/masteryเดิมอยู่; จำนวนรวม/เปอร์เซ็นต์ใหม่ถูก |
| S07 | หน้าเก่า/ใหม่จากcacheผสม, reloadระหว่างdeploy | schemaเข้ากันหรือกู้คืนได้; ไม่reset |
| S08 | หลายแท็บและเปลี่ยนorigin | ไม่อ้างว่าซิงก์เอง; ทดสอบแนวทางรองรับ/ข้อจำกัดที่ประกาศ |
| S09 | ผู้ปกครองกดresetบนfixture | ขั้นยืนยัน/backup/การยกเลิกทำงานตามที่อนุมัติ |

ก่อนอัปเกรดจริง: สำรองข้อมูลทดสอบที่ได้รับอนุญาตและตรวจว่าไม่มีข้อมูลส่วนบุคคลในรายงาน ห้ามใช้ `localStorage.clear()` เป็นขั้นตอนติดตั้งหรือทดสอบ migration

## Phaser และ assets

| ID | ขั้นตอน | ผลที่ต้องได้ |
|---|---|---|
| L01 | Cold loadทุกsceneและทั้งตัวละคร | Phaserโหลดถูกversion; PNGครบ; sprite8framesถูก |
| L02 | จำลองCDNล่ม | มีerror/retryที่ใช้ได้ ไม่หน้าเงียบ/ปุ่มตาย |
| L03 | ภาพใดภาพหนึ่ง404/ชื่อcaseผิด | loaderรายงานและมีแนวrecover; ไม่ปล่อยตัวละครหาย |
| L04 | เน็ตช้า/cacheเดิม→อัปเดต | HTML/CSS/JSอ้างversionสอดคล้อง ไม่แก้ด้วยลบเซฟ |
| L05 | GitHub Pagesจริง | pathญาติทั้งหมดถูก; ตรวจnetwork/error/deviceจริงแยกจากlocal |

## เกณฑ์ก่อนส่งรุ่นแก้ไข

ไม่มี P1 ที่อยู่ในขอบเขต release ค้างโดยไม่แจ้ง, ผ่าน save migration fixtures, ไม่มีข้อมูล/รางวัลเพิ่มหลังออกกิจกรรม, countersตรงDashboard และผ่านSafariจริงตามอุปกรณ์ที่ตกลง แนบผลทดสอบจริงพร้อมรายการค้าง ห้ามเปลี่ยนคำว่า “ยังไม่ทดสอบ” เป็น “ผ่าน” เพียงเพราะ sourceดูถูกต้อง
