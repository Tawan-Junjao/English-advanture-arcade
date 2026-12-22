# AGENTS — English Adventure Arcade

## อนุมัติเผยแพร่รอบ 21 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy กิจกรรมไดโนเป่าฟองรอบ 21 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r21-d625edf1e0915d78 เก็บรอบ 20 ที่สาขา archive/arcade-before-round21-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND21.md) · [ผลทดสอบในเครื่อง](ROUND21_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 21 · ไดโนเป่าฟอง · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** · รุ่น 1153-r21

- ฐานรอบ 20 บน main คือ c8fc3b12843e2d824f9bea7fde74453b4e74e75e ตรวจต้นทาง 227 ไฟล์ก่อนทำสำเนาแยกใน work/arcade-r21 เก็บ ZIP และ snapshot เดิมไว้ทุกชุด คำอนุมัติก่อนหน้านี้ใช้กับรอบเดิมเท่านั้น ห้าม push หรือ deploy รอบนี้จนกว่าเจ้าของจะอนุมัติ ห้ามแก้ V8
- ด่าน 1–4 แสดงไข่และลูกไดโนจาก stageCoinCount(stage) ของรอบผจญภัยปัจจุบัน ครบ 3 เหรียญจึงมีเพื่อนเดินทาง นับเฉพาะเหรียญตาม ledger เดิม ไม่นับจากยอดสะสมหรือหีบ ห้ามเพิ่มรางวัล รายการเซฟ หรือเงื่อนไขผ่านด่าน เมื่อ replay เริ่มรอบใหม่ ไข่เริ่มใหม่ตาม ledger เดิม
- ไดโนในฉากเป็นภาพ Phaser อยู่หลังผู้เล่น ไม่มีฟิสิกส์หรือปุ่มใหม่ ปล่อยฟองเมื่อกระโดดสำเร็จ หยุดเมื่อ modal/blur/hidden ซ่อนระหว่างช่วยเพื่อน ไม่เล่นเสียงแทรก ไม่ขยับดอกไม้หรือเปลี่ยน hitbox การเปิดโหมดลดการเคลื่อนไหวก่อนเข้าเกมจะตัดฟองและการลอยตกแต่ง
- หน้าไดโนเป่าฟองให้เล่นได้ทันที เปลี่ยนผู้มาเยี่ยมได้ 4 ตัว การมาเยี่ยมไม่ปลดล็อกไดโนประจำด่าน ฟังคำแล้วเลือกตัวแรกจาก 2 ตัว ชุดละ 3 คำ หมุนจนครบ WORDS 10 คำก่อนวนซ้ำ ใช้ MP3 เดิมเท่านั้น ไม่บอกคำเต็มเป็นตัวหนังสือก่อนตอบถูก ไม่จับเวลา ไม่บันทึกผลใน Accuracy, Mastery, Review, จำนวนคำ, การปลดล็อก หรือรางวัลใด
- รับ pointerdown หลักและการกดคีย์บอร์ด ป้องกันปุ่มเก่าด้วย session, turn, phase และหน้าปัจจุบัน ออกจากหน้าต้องหยุดเสียงและล้างกิจกรรม เมื่อ blur/pagehide/hidden ให้พักจนแตะเล่นต่อ
- คง URL และ englishAdventureV11 schemaVersion 1, save-store.js, audioSettings, ฟิลด์ที่ไม่รู้จัก และ LJSpeech จังหวะช้า ห้ามล้างเซฟ ล้างแคช หรือบังคับสลับ worker เมื่อ runtime เปลี่ยนให้รัน node tools/build-offline.cjs และตรวจ hash ใหม่
- รัน tests/dino.test.cjs รวมกับชุดเดิม ทดสอบหน้าจอและ cache เฉพาะโปรไฟล์จำลองที่ 127.0.0.1:8788/arcade/ แยกผลทดสอบจาก iPhone/iPad และเด็กเล่นจริง อ่าน ROUND21_REPORT.md ก่อนส่งมอบ

---


## อนุมัติเผยแพร่รอบ 20 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy กิจกรรมกระต่ายต่อดาวรอบ 20 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r20-b14e490469192f09 เก็บรอบ 19 ที่สาขา archive/arcade-before-round20-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND20.md) · [ผลทดสอบในเครื่อง](ROUND20_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 20 · กระต่ายต่อดาว · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** · รุ่น 1153-r20

- พัฒนาจาก c1fcaa7a90581ad34cac1a4e164d133c5c4d0f7a ในสำเนาแยก ซอร์สรอบ 19 ตรงกับ GitHub ทั้ง 215 ไฟล์ เก็บรุ่นก่อนหน้าและ ZIP เดิมไว้ทุกชุด ข้อความอนุมัติเผยแพร่รอบก่อนใช้เฉพาะรุ่นนั้น ห้ามแก้ V8
- หน้ากระต่ายต่อดาวเป็นกิจกรรมเลือกเล่นจากเมนู 3 ภาพต่อชุด เลือกจาก WORDS เดิม 10 คำ ตัวเลือก 2/3/3 ภาพ ผิดแล้วลองใหม่ได้ ห้ามแสดงคำเขียนหรือปุ่มสะกดก่อนต่อรูปเสร็จ ห้ามบังคับเวลา หักคะแนน หรือเริ่มชุดใหม่เอง
- ใช้ภาพ wingPicture เดิมกับจุด ORBIT_PATHS ในพิกัด 96 × 96 ถ้าเพิ่มคำให้เพิ่มเส้นทางและตรวจเสียงกับภาพให้ครบ กำหนดเพียงดาวปัจจุบันที่ใช้งานได้ แตะ ลาก หรือกดปุ่มช่วยได้ รับ pointer หลักหนึ่งนิ้ว ยกเลิกเมื่อ pointercancel, lostpointercapture, blur, hidden, pagehide เปลี่ยนหน้า หรือจบรูป
- พักแล้วต้องแตะเล่นต่อ เปลี่ยนหน้าต้องหยุดเสียงและล้างกิจกรรม ปุ่มเก่าและการแตะข้ามข้อไม่มีผล สถานะภาพกับตำแหน่งชุดอยู่ในหน่วยความจำเท่านั้น ห้ามเขียนเซฟ เหรียญ ดาว คำปลดล็อก ledger หรือสถิติการเรียนรู้จากกิจกรรมนี้
- รักษา URL และ englishAdventureV11 schemaVersion 1 คง save-store.js และระบบ LJSpeech จังหวะช้าเดิม ห้ามรีเซ็ตข้อมูลหรือบังคับสลับ service worker หลังปรับ runtime ให้รัน node tools/build-offline.cjs ตรวจ cache hash และการเปิดออฟไลน์
- รัน tests/orbit.test.cjs ร่วมกับชุดเดิม ใช้ tests/serve-round20.cjs ที่ 127.0.0.1:8787 เฉพาะโปรไฟล์ทดสอบ ผลทดสอบจอจำลองและเหตุการณ์สังเคราะห์ต้องแยกจาก iOS และเด็กเล่นจริง

---


## อนุมัติเผยแพร่รอบ 19 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy ว่าวสายรุ้งและการแก้ป้ายเหนือเพื่อนรอบ 19 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r19-673f16d282f0b16a เก็บรอบ 18 ที่สาขา archive/arcade-before-round19-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND19.md) · [ผลทดสอบในเครื่อง](ROUND19_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 19 · ว่าวสายรุ้งและป้ายเพื่อน · 22 ธันวาคม 2026

เจ้าของขอพัฒนาและทดสอบในเครื่องพร้อม ZIP **ยังไม่ push หรือ deploy รอบ 19** ฐาน main รอบ 18 5731943030310823f3575f0fc9a78e4d8e79316c ซอร์ส 204 ไฟล์ตรงชุดเผยแพร่ เก็บ ZIP และ snapshot เดิมทุกชุด ห้ามกระทบ V8 การอนุมัติรอบ 18 ใช้เฉพาะรอบ 18

- กิจกรรมเลือกเล่นจากหน้าแรก เลือกภาพจาก WORDS เดิม 10 คำกับสีปีก 4 ชุด กดฟังหรือสะกดได้ด้วยระบบ MP3 เดิม เป็นกิจกรรมเลือกรูปอิสระ ไม่มีข้อสอบ ไม่เปลี่ยนการซ่อนคำตอบในเกมอื่น
- kiteDraft คือแบบที่กำลังเลือก ย้อนกลับทิ้งเฉพาะแบบร่าง kiteChoice อยู่ในหน่วยความจำจนเก็บว่าวหรือโหลดหน้าใหม่ ปุ่มนำไปเล่นใช้ continueAdventure เดิม ถ้าจบเกมแล้วต้องยืนยันเล่นรอบใหม่ผ่านหน้าเดิม ไม่มีการเริ่มรอบใหม่เอง
- ใช้การกระโดดที่ jumpAssistStep รับจริงเท่านั้น นับโบสูงสุด 3 ต่อฉาก ไม่เปลี่ยนฟิสิกส์และไม่สร้าง hitbox เพิ่ม ว่าวอยู่หลังตัวละคร ปิดภาพชั่วคราวระหว่างภารกิจฟังหาเพื่อน เคารพการพักเกมและ reduced motion ไม่มีลูปหรือตัวจับเวลาแยก
- ป้ายผูกกับกล้อง Phaser ในเหตุการณ์ followupdate ก่อนการคัดวัตถุเพื่อวาดภาพ จำกัดขอบโดยอิงความกว้างป้ายจริง บวกพื้นที่ห่างขอบ 12 หน่วยของเกม ซ่อนเมื่อจุดกึ่งกลางเพื่อนพ้นจอ ห้ามย้ายตัวเพื่อน จุดกระโดด หรือวัตถุเก็บภาพเพื่อแก้ป้าย
- คง englishAdventureV11, schemaVersion 1 และ save-store.js เดิม ห้ามเขียนแบบว่าว โบ ลงเซฟหรือ ledger ห้ามนับเป็นการปลดล็อก คะแนน Accuracy หรือ Mastery ของผู้เล่น
- BUILD 1153-r19 หลังแก้ runtime ให้ใช้ node tools/build-offline.cjs ไม่แก้เฉพาะไฟล์ที่สร้างอัตโนมัติ ไม่ล้างข้อมูลเว็บไซต์หรือบังคับสลับ worker
- ดู ROUND19_REPORT.md สำหรับผลทดสอบและข้อจำกัด ชุด tests/play-round19-manual.html ใช้เฉพาะเซฟจำลองที่ http://127.0.0.1:8786/arcade/ ห้ามนำไปใช้กับผู้เล่นจริง ตรวจ tests/kite-and-caption.test.cjs ร่วมกับชุดเดิมเสมอ

---


## อนุมัติเผยแพร่รอบ 18 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy วงดนตรีใต้ทะเลและหน้าแรกใหม่รอบ 18 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r18-0960a6e9c61a3ab7 เก็บรอบ 17 ที่สาขา archive/arcade-before-round18-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND18.md) · [ผลทดสอบในเครื่อง](ROUND18_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 18 · วงดนตรีใต้ทะเล · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** คำอนุมัติรอบ 17 ครอบคลุมเฉพาะรอบ 17 ใช้ฐาน main e56351d82ab2c4178ac4b214f7f0d00606bc4f50 ตรวจ 194 ไฟล์กับชุดเผยแพร่เดิมแล้ว เก็บชุดเก่าแยกทั้งหมด ห้ามแก้ V8

- หน้าแรกใช้ภาพและตัวละครเดิม จัดปุ่มเลือกตัวละคร เล่นต่อ วงดนตรี และผีเสื้อไว้เหนือแผนที่ ใช้สองคอลัมน์บนจอแคบ คงทุกด่านและกิจกรรมเดิม
- วงดนตรีเป็นกิจกรรมเลือกเล่น ฟังคำเต็มหรือชื่ออักษรแรกจาก LJSpeech เดิม ชุดละ 3 คำไม่ซ้ำ หมุนเวียน WORDS ทั้ง 10 คำ ตัวเลือก 2/3/3 ภาพ ต้องมีอักษรแรกต่างกันในแต่ละข้อ ไม่เผยคำเขียนก่อนตอบถูก ไม่มีจับเวลาตอบ ไม่มีหักคะแนน ถัดไปและเริ่มเที่ยวใหม่ด้วยการแตะเท่านั้น
- หลังตอบครบ ชวนปลาการ์ตูน เต่า วาฬมาเล่นโด มี ซอล แต่งเองได้ 8 โน้ต มีปุ่มย้อน เล่นตามดาว 3 แบบ เมื่อกลับจากโหมดตามดาวให้คืนเพลงแต่งเอง การเล่นซ้ำห่าง 520 มิลลิวินาทีต่อโน้ต ไม่มีเล่นวนเอง
- โน้ตเกิดจาก oscillator ใน AudioContext เดิมเมื่อผู้เล่นแตะเท่านั้น ไม่เปิดไมโครโฟน ไม่อัดเสียง ไม่เพิ่มไฟล์เสียงพูดหรือเปลี่ยนตัวควบคุมเสียง ใช้การเต้นและสีเป็นทางเลือกหาก Web Audio ไม่พร้อม หยุดโน้ตเดิมก่อนเริ่มตัวถัดไป
- ตรวจ session, turn, screen, phase และการซ่อนหน้า ป้องกันปุ่มเก่าหรือแตะซ้ำข้ามคำ blur, hidden, pagehide หยุดเสียงและ timer คงเพลงไว้จนแตะเล่นต่อ ไม่เล่นเพลงเอง เริ่มเที่ยวใหม่หรือออกจากทะเลทิ้งเพลงเดิม
- เก็บสถานะในหน่วยความจำเท่านั้น ไม่แตะ ledger, coins, stars, mastery, review, unlocked, cursor หรือเซฟ englishAdventureV11 แบบ schemaVersion 1 คง save-store.js เดิม ไม่ล้างข้อมูลหรือบังคับเปิด worker
- BUILD 1153-r18 แคช 1153-r18-0960a6e9c61a3ab7 64 ไฟล์ 9,051,433 ไบต์ แก้ runtime แล้วรัน node tools/build-offline.cjs ทุกครั้ง ตรวจ tests/reef-band.test.cjs และชุดเดิมทั้งหมด หน้า tests/play-round18-manual.html ใช้กับเซฟจำลองบน 127.0.0.1:8785 เท่านั้น รันทีละกิจกรรม รอผลชุดปัจจุบันก่อนเริ่มใหม่ ดู ROUND18_REPORT.md

---

## สถานะ production รอบ 17 · เผยแพร่สำเร็จ 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy รอบ 17 แล้ว ข้อความก่อนอนุมัติในบันทึกชุดตรวจเป็นประวัติเดิม เปิด https://tawan-junjao.github.io/English-advanture-arcade/ กดเล่นต่อ แล้วขึ้นบอลลูนในด่าน 1–4 รุ่น 1153-r17 ชุดแคช 1153-r17-4fe66036e75bf9d8 ไฟล์เกม 64 รายการ

- PR #9 main e56351d82ab2c4178ac4b214f7f0d00606bc4f50 GitHub Pages run 50938187952 success สาขา release/arcade-round17 ที่ a50d860d66c4e085839d999c7d7ca4783943bcd9 เก็บ archive/arcade-before-round17-20261222 ที่ 1e7d43bba398e2ab1d214cdc8842be1fb306082c และ ZIP รอบ 16 ทั้งสองชุดกับ ZIP Review รอบ 17 ครบ ห้ามเขียนทับ
- ซอร์สเผยแพร่ตรง main 194/194 ที่ work/arcade-r17-publish และ outputs/round17-published/arcade ต่างจากชุดตรวจรอบ 17 เพียงเอกสารสถานะ 9 ไฟล์และ DEPLOYMENT_ROUND17.md ไม่มีการแก้ runtime เพิ่ม เซฟ englishAdventureV11, schemaVersion 1, save-store.js และ origin/path คงเดิม ไม่ล้างแคช/เซฟหรือบังคับเปิดใช้ worker ไม่แก้ V8
- git archive จาก release ผ่าน 445/445 เว็บจริง 66/66 HTTP/MIME/ขนาด/SHA-256 รวม MP3 41 และ PNG 13 หน้าแรกตรง index.html Edge โปรไฟล์เดิมจากรอบ 16 เปลี่ยนเป็นรอบ 17 เมื่อออกจากทุกหน้า Arcade แล้วเปิด URL เดิม ลอง Continue ด่าน 1 ใบ้ CAT สะกดคำ บินอีกคำ กลับด่านเห็นดาวคู่หู Settings พร้อม 64/41 Dashboard เท่าเดิมหลังอัปเกรด หลังเล่น และหลังรีโหลด โปรไฟล์นี้มีสถิติศูนย์ ไม่อ่านค่าเซฟจริงโดยตรง
- ผลเล่นเสียงแคชครบ เปิดใหม่ออฟไลน์ เดินกระโดด และเทียบเซฟจำลอง 4 ด่านเป็น localhost ยังไม่ทดสอบ Safari/iPhone/iPad นิ้วจริง toolbar โหมดเครื่องบิน app/OS restart เว็บจริงขณะตัดเครือข่าย เซฟจริงที่มีความคืบหน้าทุกแบบ การฟังครบทุกคลิป เด็กเล่นจริง หรือ rollback จริง
- ชุดเผยแพร่ outputs/English-Adventure-Arcade-Round17-Published.zip ขนาด 8,465,542 ไบต์ SHA-256 c10011c1a7c7c9b5863008029aaa9cf82434ce1d7fb9d85da912ca6efbf1d17e ตรวจครบ 224/224 ไฟล์ ห้ามเขียนทับ snapshot หรือ ZIP นี้ ดู outputs/ROUND17_POST_DEPLOY_REPORT.md และ outputs/ROUND17_PUBLISHED_PACKAGE_VERIFICATION.json

---

## รอบ 17 · บอลลูนล่าดาว · 22 ธันวาคม 2026

**ชุดตรวจในเครื่อง ยังไม่ push หรือ deploy** คำอนุมัติรอบ 16 ใช้เฉพาะรอบ 16 ฐานคือ main ที่ 1e7d43bba398e2ab1d214cdc8842be1fb306082c เก็บเวอร์ชันและ ZIP เก่าทั้งหมด แยกสาย Arcade จาก V8 ตลอดงาน

- เปิดบอลลูนจากมุมขวาบนของพื้นที่เล่นในด่าน 1–4 เกมหยุดฟิสิกส์ด่านเดิมและปล่อยปุ่มเดินที่ค้างไว้ กลับด่านเดิมโดยไม่สร้างฉากใหม่ พักปุ่มบอลลูนระหว่างภารกิจเก็บภาพช่วยเพื่อน ห้ามเปิดซ้อนประตู ปริศนา หรือหน้าช่วยเพื่อน
- ฟังชื่ออักษรทีละตัวผ่าน spell() เด็กเลือกดาวสองดวงที่มีอักษรต่างกัน ขอใบ้หรือฟังซ้ำได้ ไม่แสดงคำเฉลยจนสะกดครบ ใช้ WORDS เดิม 10 คำและเสียง LJSpeech ช้าชุดเดิม ไม่มีเวลาเร่ง ไม่มีหักคะแนน และไม่มีการเริ่มคำใหม่เอง
- กดถูกแล้วล็อกปุ่มระหว่างบิน 980 มิลลิวินาที ตรวจ session, turn, owner, stage และสถานะหน้าก่อนรับการแตะ เมื่อ blur, pagehide หรือซ่อนหน้าให้หยุดเสียงและจับเวลา คงตัวที่แตะถูกไว้ รอเด็กแตะเล่นต่อก่อนดำเนินขั้นถัดไป ปิดกิจกรรมต้องยกเลิกงานค้าง
- ดาวคู่หูเป็นภาพประกอบ Phaser ไม่มี physics body ปรากฏได้เพียงชุดเดียวต่อฉาก ซ่อนระหว่างตามหาภาพ และหายเมื่อออกจากฉากหรือโหลดใหม่ จำนวนเที่ยวและกระดานอยู่เฉพาะในหน่วยความจำ ไม่มีการเขียนเซฟ คะแนน รางวัล Accuracy, Mastery หรือการปลดล็อก ระบบเดิมคง englishAdventureV11, schemaVersion 1 และ save-store.js
- BUILD 1153-r17 รุ่นแคช 1153-r17-4fe66036e75bf9d8 ใช้ไฟล์เกม 64 รายการ สร้างใหม่ด้วย node tools/build-offline.cjs เมื่อแก้ runtime ห้ามล้างเซฟ แคช หรือบังคับสลับ worker
- ทดสอบ tests/sky-flight.test.cjs พร้อมชุดเดิม ใช้ tests/serve-round17.cjs เฉพาะ 127.0.0.1:8784 ในโปรไฟล์ทดสอบ ดู ROUND17_REPORT.md สำหรับผลและข้อจำกัด ห้ามใช้หน้าเครื่องมือกับเซฟจริง

ชุดตรวจอยู่ที่ outputs/round17/arcade และ outputs/English-Adventure-Arcade-Round17-Review.zip ขนาด 8,400,398 ไบต์ SHA-256 6270c6015c68ec9da8b9b90c0112282d95c8b7f3493d0c9bd4512fa8c3e1931e ตรวจ 214/214 รายการตรงต้นฉบับ 193 ไฟล์ซอร์ส ห้ามเขียนทับ ZIP หรือ snapshot ที่ส่งตรวจแล้ว ตรวจ main ก่อนและหลังยังตรงรอบ 16 สอง ZIP รอบ 16 มี hash เดิม ฐานแยก work/arcade-r17

ผลในเครื่องผ่าน 445/445 ทั้งก่อนจัดชุดและหลังแตก ZIP เซฟจำลองและตำแหน่งหลังกลับจากบอลลูนตรงกัน 4 ด่าน ปุ่ม 40/40 กรณี แคช 64/64 และเล่นเสียงจากแคช 41/41 ไม่เรียกเครือข่าย ปิดทุกแท็บทดสอบ หยุดเซิร์ฟเวอร์ 8784 ยืนยัน ECONNREFUSED เปิดใหม่จากแคช Continue ด่าน 4 เก็บดาว APPLE กลับด่าน ตรวจ Dashboard และ Settings ผ่าน UI หลังโหลดใหม่ ไม่อ่านเซฟดิบซ้ำหลังปิดเซิร์ฟเวอร์ ดู outputs/ROUND17_REPORT.md, outputs/ROUND17_PACKAGE_VERIFICATION.json และ outputs/ROUND17_EXTRACTED_TESTS.txt

ยังไม่ได้ทดสอบ Safari บน iPhone/iPad จริง นิ้วจริง แถบเครื่องมือ โหมดเครื่องบิน ลดการเคลื่อนไหวระดับระบบ รีสตาร์ตแอป/เครื่อง การอัปเกรดเว็บไซต์จริง เซฟผู้เล่นจริง การฟังประเมินครบทุกไฟล์ หรือเด็กเล่นจริง

---

## สถานะ production รอบ 16 · เผยแพร่สำเร็จ 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy รอบ 16 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ด้านล่างเป็นประวัติเดิม สวนผีเสื้อจับคู่อยู่ที่ https://tawan-junjao.github.io/English-advanture-arcade/ รุ่น 1153-r16 แคช 1153-r16-2cd909a0a28ce190 รวม 64 ไฟล์

- PR #8 รวมเข้า main ที่ 1e7d43bba398e2ab1d214cdc8842be1fb306082c สำเร็จ GitHub Pages run 50929271970 สำเร็จทั้ง build และ deploy ตรง main
- เก็บ archive/arcade-before-round16-20261222 ที่ 2ba3a4d598685cd7a3d367937ccce97a688097c5 และ release/arcade-round16 ที่ bd4707b4c323e10b73c9a2e69b5e0506ce750d61 ซอร์สตรง main ที่ work/arcade-r16-publish กับ outputs/round16-published/arcade ครบ 185/185 ไฟล์ ชุดเผยแพร่ต่างจาก ZIP Review เฉพาะเอกสารอนุมัติ 9 ไฟล์และ DEPLOYMENT_ROUND16.md เพิ่มใหม่
- ZIP outputs/English-Adventure-Arcade-Round16-Published.zip ขนาด 8,422,233 ไบต์ SHA-256 76daeaead4b639746fbc1403cb154a74083efb94814c33f3896c59d45acb60aa ตรวจตรง 212/212 รายการ ดู outputs/ROUND16_PUBLISHED_PACKAGE_VERIFICATION.json และ outputs/ROUND16_POST_DEPLOY_REPORT.md ห้ามเขียนทับ ZIP และ snapshot ทั้งชุดส่งตรวจและชุดเผยแพร่
- ทดสอบจาก git archive ผ่าน 422/422 เว็บจริง HTTP 200 ตรง SHA-256 ขนาด และ MIME 66/66 รวมภาพ PNG 13 และ MP3 41 บน Edge โปรไฟล์เดิมเปิดครั้งแรกยังเห็นรอบ 15 พอปิดทุกแท็บเกมแล้วเปิด URL เดิมได้รอบ 16 เล่นครบ 2 และ 3 คู่ ใช้ใบ้และดอกไม้ Continue ด่านแรก และ reload สถิติ Dashboard ตรงเดิมทุกครั้ง โปรไฟล์นี้เริ่มต้น 0 ไม่มีผลทบทวน ไม่อ่านเซฟดิบจริง Settings พร้อม 64 และ 41 ไฟล์
- คง URL, englishAdventureV11, schemaVersion 1 และ save-store.js ไม่ล้างข้อมูล ไม่บังคับ activate worker ไม่แตะ V8 สวนผีเสื้อเก็บกระดานในหน่วยความจำเท่านั้น
- ยังไม่ได้ทดสอบ iPhone/iPad จริง นิ้วจริง toolbar โหมดเครื่องบิน การเปิด production หลังตัดเครือข่าย รีสตาร์ตแอปหรือเครื่อง การย้ายเซฟจริงที่มีความคืบหน้าทุกเครื่อง ฟังครบทุกคลิปบน production การย้อนรุ่น หรือเด็กเล่นจริง ผลเซฟจำลอง 4 ด่านและการเปิดใหม่หลังหยุด server เป็นการทดสอบในเครื่อง

## รอบที่ 16 · สวนผีเสื้อจับคู่ · 22 ธันวาคม 2026

เป็นชุดให้เจ้าของตรวจในเครื่องเท่านั้น **ยังไม่ push หรือ deploy** คำอนุมัติรอบ 15 ใช้กับรอบ 15 เท่านั้น ฐานของงานนี้คือ main รอบ 15 ที่ 2ba3a4d598685cd7a3d367937ccce97a688097c5 เก็บรุ่นเดิมและ ZIP เก่าทั้งหมด ห้ามแก้ V8 หรือผสมโค้ดข้ามสาย

- เพิ่มกิจกรรมเสริมจากเมนูใต้ปุ่มเล่นต่อ เริ่ม 2 คู่แบบเปิดภาพ เลือกซ่อนภาพ ขอใบ้ ฟังซ้ำ และเปลี่ยนเป็น 3 คู่ได้หลังเติมสีปีกครบ กดไปหาดอกไม้และเลือกชุดใหม่เอง ไม่มีเวลาเร่ง หักคะแนน หรือบังคับเล่นเพื่อผ่านด่าน
- ใช้ WORDS เดิม 10 คำ ภาพ SVG ภายในเกม และเสียงคำเต็ม LJSpeech ช้าชุดเดิมผ่าน speak() คำเขียนปรากฏเฉพาะคู่ที่ถูกแล้ว เสียงหลักยังเป็น MP3 ทั้งออนไลน์และออฟไลน์ คงระบบสำรองเดิม
- wingSession กับ wingCursor อยู่ในหน่วยความจำ ออกจากหน้าจบกระดาน โหลดใหม่เริ่มลำดับคำใหม่ ห้ามนับเป็น Accuracy, Mastery หรือสถิติทบทวน ห้ามเขียนรางวัล เหรียญ ดาว ปลดล็อก หรือความคืบหน้าด่าน คง englishAdventureV11, schemaVersion 1 และ save-store.js เดิม ห้ามล้างเซฟหรือแคชและห้ามบังคับ activate worker
- รับ pointerdown เฉพาะตัวชี้หลัก ป้องกันปุ่มเก่าข้ามรอบด้วย session และ turn เมื่อ blur, pagehide หรือซ่อนหน้าต้องหยุดเสียง พัก และรอแตะเล่นต่อ รองรับ prefers-reduced-motion
- BUILD 1153-r16 รุ่นแคช 1153-r16-2cd909a0a28ce190 รวม 64 ไฟล์ เมื่อแก้ runtime ให้รัน node tools/build-offline.cjs ใหม่ ห้ามแก้เฉพาะไฟล์ที่สร้างอัตโนมัติ
- ทดสอบ Node รวม tests/butterfly-garden.test.cjs และทดสอบเบราว์เซอร์ด้วย tests/serve-round16.cjs ที่ 127.0.0.1:8783 เท่านั้น ห้ามรันชุดจำลองเซฟบนเว็บจริง ดูผลและข้อจำกัดใน ROUND16_REPORT.md ยังไม่มีผลทดสอบจาก Safari บนเครื่องจริงหรือเด็กเล่นจริง

ชุดส่งตรวจที่เก็บไว้ใน outputs/round16 และ outputs/English-Adventure-Arcade-Round16-Review.zip ขนาด 8,359,424 ไบต์ SHA-256 10b6c98cac1dc0c76148a51efc82621bc1a2519ff97461bf73cbe209e6426911 ตรวจ ZIP กับ snapshot ตรง 202/202 รายการ รวมซอร์ส 184 ไฟล์ ห้ามเขียนทับ ZIP หรือ snapshot นี้ งานอยู่ใน work/arcade-r16 รายงาน outputs/ROUND16_REPORT.md และ outputs/ROUND16_PACKAGE_VERIFICATION.json

Node ผ่าน 422/422 ใช้ Chromium 159 บน Windows ทดสอบเซฟจำลองและ Continue ครบ 4 ด่าน เซฟดิบก่อนและหลังตรงกัน จอจำลอง 40 กรณีผ่านโดยไม่เลื่อน ปุ่มเดินกระโดด เมฆ เพื่อน และทางลับผ่าน 4 ด่านด้วยตัวชี้สังเคราะห์ ตรวจแคช 64/64 และเล่นเสียง 41/41 จากแคชโดยบล็อกการดึงเสียง เมื่อปิดแท็บทั้งหมดและหยุด server 8783 ยืนยัน ECONNREFUSED แล้วเปิดแท็บใหม่ เล่นสวนผีเสื้อและ Continue ด่าน 4 ผ่าน ตรวจ Dashboard หลังโหลดใหม่จากหน้าจอเท่านั้น ไม่ได้ตรวจเซฟดิบซ้ำในขั้นนี้ ยังไม่ได้ทดสอบบน iPhone/iPad จริง เว็บจริง การเปิดหลังรีสตาร์ตเครื่อง หรือเด็กเล่นจริง

## สถานะ production รอบ 15 — เผยแพร่สำเร็จ 10 ธันวาคม 2026

- ZIPเผยแพร่ English-Adventure-Arcade-Round15-Published.zip ขนาด8,369,419bytes SHA-256 1b9154917a7075f50060e55358c04c5601880b5969099c53f71670d5aba47cda; ตรวจ203/203entriesตรงsnapshot. ผล outputs/ROUND15_PUBLISHED_PACKAGE_VERIFICATION.json. ห้ามเขียนทับชุดนี้หรือZIPreviewเดิม.
- เจ้าของอนุมัติ push/deploy รอบ15แล้ว. PR#7 main 2ba3a4d598685cd7a3d367937ccce97a688097c5; Pages run48430880484 success. BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์. ข้อความยังไม่เผยแพร่รอบ15ด้านล่างเป็นประวัติที่ถูกแทนแล้ว.
- Sourceตรงmain177/177; Nodeจากgit archive401/401; liveHTTP/MIME/hash66/66รวมMP3ช้า41ไฟล์และPNG13. RuntimeตรงZIPreviewรอบ15เดิม; ชุดเผยแพร่ต่างเฉพาะเอกสารอนุมัติ9ไฟล์และDEPLOYMENT_ROUND15.mdใหม่. ห้ามเขียนทับZIP/snapshotเก่า.
- Edgeโปรไฟล์เดิมอัปเกรดR14→R15หลังปิดแท็บเกมแล้วเปิดURLเดิม ไม่ล้างcache/storageหรือforceactivate. รถไฟCAT/DOG/FISHครบ3คำผ่านใบ้/ถัดไป/ออกเที่ยว, ContinueStage1แสดงhero/ฉาก/เมฆ/ดอกไม้, Settingsเกม64/เสียง41. Dashboardก่อนอัปเกรดและหลังรถไฟ/Continue/reloadตรงกัน. โปรไฟล์นี้สถิติเริ่มต้น0 ไม่อ่านrawเซฟจริงและไม่อ้างแทนเซฟที่มีความคืบหน้าทุกเครื่อง.
- กดAPPLEและA–Zผ่านUIแล้วออกจากSettings; ไม่พบconsoleerror/warning แต่ไม่ได้ฟังครบทุกเสียงหรือยืนยันA–Zจบครบ26ตัวบนเว็บจริง. ออฟไลน์productionตรวจไฟล์+UIพร้อม ไม่ได้ตัดnetworkหรืออ่านCacheStorageโดยตรง.
- คงorigin/path/keyenglishAdventureV11/schemaVersion1/save-store.jsเดิม; ไม่migration/reset/cacheclear/forceactivate. รถไฟmemory-onlyไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked. ไม่แตะV8.
- เก็บarchive/arcade-before-round15-20261210=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a และrelease/arcade-round15=0ef666074610720dcaf06c16cbbbe288c1c2372d; ZIPรุ่นเก่าครบ. ซอร์สตรงmainอยู่work/arcade-r15-publishและoutputs/round15-published/arcade. รายงานoutputs/ROUND15_POST_DEPLOY_REPORT.md.
- ยังไม่ทดสอบSafari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestart reducedmotionOS เว็บproductionขณะตัดnetwork อัปเกรดเซฟจริงทุกเครื่อง rollback หรือเด็กเล่นจริง. ผลfixed-step/synthetic/cachedecode/coldofflineเป็นlocalhostเท่านั้น.

## อนุมัติเผยแพร่รอบ 15 — 10 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ15 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ15ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ15 SHA-256 d0edfb54b354f39ae0dcca4c80ef498dfe50412429d28219b7ca4afefddee352; BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; เก็บสาขา archive/arcade-before-round15-20261210 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. รถไฟอยู่ในหน่วยความจำเท่านั้น ไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked.

ผลlocalhost401/401 รถไฟ/Continue4fixture ปุ่มเดินกระโดด/เมฆ4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## รอบที่ 15 — รถไฟคำศัพท์ในสวน (9 ธันวาคม 2026)

ชุดตรวจพร้อมส่ง: outputs/English-Adventure-Arcade-Round15-Review.zip ขนาด8,319,246bytes SHA-256 d0edfb54b354f39ae0dcca4c80ef498dfe50412429d28219b7ca4afefddee352; ตรวจ192/192entriesตรงsnapshot outputs/round15 (source176ไฟล์). รายงาน outputs/ROUND15_REPORT.md และ ROUND15_PACKAGE_VERIFICATION.json. ห้ามเขียนทับ snapshot/ZIP นี้. Remote mainก่อนส่งยังc5b3ccbf5377a1bf605bab011f0a7ecd24be481a; ไม่มีpush/deploy. Server8782หยุดแล้ว.

เจ้าของอนุมัติพัฒนารอบ15 ทดสอบส่งZIP **ยังไม่push/deploy**. ฐานproduction14 main c5b3ccbf5377a1bf605bab011f0a7ecd24be481a ตรวจremoteก่อนเริ่ม; คำอนุมัติเผยแพร่รอบ14ไม่ครอบคลุมรอบ15. งานอยู่work/arcade-r15 เก็บsnapshot/ZIPเก่าครบ ไม่แตะV8.

- รถไฟเป็นกิจกรรมเสริมจากสวน ใช้WORDSเดิม10คำและMP3เดิม. ชุดละ3คำไม่ซ้ำ ตัวเลือก2/3/3ภาพ ฟังซ้ำ/ใบ้ได้. ไม่แสดงคำเขียนเป้าหมายก่อนเลือกถูก ไม่เพิ่มคำหรือเสียงใหม่.
- กดถัดไป/ออกเที่ยว/เล่นอีกชุดเอง ไม่มีtimerบังคับ ไม่มีหักคะแนน ไม่มีautoplayชุดใหม่. เพื่อนที่ช่วยแล้วเป็นเพื่อนร่วมทาง; ผู้เล่นใหม่ก็เปิดได้. รถไฟเคลื่อนครั้งเดียว2.6s รองรับCSSreduced-motion.
- trainSession/trainTripอยู่ในหน่วยความจำเท่านั้น ไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked/สถิติใด. Reloadกลับเมนูและไม่จำตู้ค้าง; คำหมุนระหว่างชุดในช่วงเปิดเกมเดียวกัน. ห้ามนับกิจกรรมนี้เป็นAccuracyโดยไม่มีขอบเขตและสูตรที่อนุมัติใหม่.
- guard session+question+phase+screen+hidden; กดซ้ำ/ปุ่มเก่าห้ามตอบข้ามข้อ. blur/pagehide/hiddenหยุดเสียง/animationและพักการตอบ ต้องแตะเล่นต่อเอง. เปลี่ยนหน้าล้างsession/cancelเสียง. ไม่เพิ่มloopหรือตัวจับเวลาที่ค้างข้ามหน้า.
- mainเพิ่ม78บรรทัด ไม่แก้ตรรกะด่าน/ฟิสิกส์/รางวัลเดิม. คงenglishAdventureV11/schemaVersion1/save-store.js, unknownfields/audioSettings/cursor/mastery. protected61ไฟล์เกมเดิม+3MP3fixture=64ตรงbyteproduction14; ไม่มีmigration/reset/cacheclear/forceactivate.
- BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์8,973,124bytes. Rebuildด้วยtools/build-offline.cjsเมื่อruntimeเปลี่ยน ห้ามแก้generatedworkerอย่างเดียว.
- regression401/401รวมtrain21กรณี. WindowsChromium158: train+Continue4fixture rawsaveตรงเดิม, controls4/เมฆ4ด้วยfixed60Hz+syntheticpointers, จอรถไฟ12กรณี (320×568ถึง768×1024), cachehash64/เสียง41network0, ปิดทุกแท็บ8782/หยุดserverECONNREFUSED/เปิดใหม่รถไฟ3คำ+ContinueCastlePath/reload/Dashboard/Settingsผ่าน. หลังcoldอ่านUIไม่อ่านrawซ้ำ.
- Harness tests/play-round15-manual.htmlและserve-round15.cjsเฉพาะ127.0.0.1:8782 ใช้fixtureและaudit hooksเฉพาะในหน่วยความจำ ไม่ใช้กับproduction. รันtests/garden-train.test.cjsร่วมregressionเมื่อแก้รถไฟ.
- ยังไม่ทดสอบSafari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestart productionupgrade/offline reducedmotionOS หรือเด็กเล่นจริง. ห้ามอ้างความสนุก/ผลเรียนรู้จากเด็กได้รับการพิสูจน์. ดูROUND15_REPORT.md.

## สถานะ production รอบ 14 — เผยแพร่สำเร็จ 9 ธันวาคม 2026

- ZIPเผยแพร่ English-Adventure-Arcade-Round14-Published.zip ขนาด8,474,277bytes SHA-256 8c06246d0659cf67e9013e88ad0d38cd05f74bfe93a526f4975de3edabaced51; ตรวจ194/194entriesตรงsnapshot. ผล outputs/ROUND14_PUBLISHED_PACKAGE_VERIFICATION.json. ห้ามเขียนทับชุดนี้.
- เจ้าของอนุมัติ push/deploy รอบ14แล้ว. PR#6 main c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; Pages run48245480812 success. BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์. ข้อความยังไม่เผยแพร่รอบ14ด้านล่างเป็นประวัติที่ถูกแทนแล้ว.
- Sourceตรงmain170/170; Nodeจากgit archive380/380; liveHTTP/MIME/hash66/66รวมMP3ช้า41ไฟล์และPNG13. RuntimeตรงZIPreviewรอบ14เดิม; ชุดเผยแพร่ต่างเฉพาะเอกสารอนุมัติ9ไฟล์และDEPLOYMENT_ROUND14.mdใหม่. ห้ามเขียนทับZIP/snapshotเก่า.
- ผู้ใช้เลือกข้ามการตรวจ Edge โปรไฟล์เดิม. ก่อนเปลี่ยนรุ่นเห็นDashboardR13สถิติเริ่มต้น0และSettings64/41; reloadยังเป็นR13เพราะมีแท็บเก่าค้าง. เครื่องมือรายงานCDPtimeout/หน้าต่างถูกย่อ ไม่ใช่automatic approval review rejection. จึงยังไม่ยืนยันR14activeworker/Continue/Dashboard/audio/offlineUIบนproduction. อย่านำผลlocalhostมาอ้างว่าproductionUIผ่าน.
- คงorigin/path/keyenglishAdventureV11/schemaVersion1/save-store.jsเดิม; ไม่migration/reset/cacheclear/forceactivate. ไม่อ่านหรือแก้rawเซฟผู้เล่นจริง. Flagsดอกไม้ในledgerเดิมตามกติกาด้านล่าง. ไม่แตะV8.
- เก็บarchive/arcade-before-round14-20261209=93cee661ed46bd3ac95da3eb8aa20571c049fae9 และrelease/arcade-round14=db1cde253806f5e6244839216b49ae5b9bf76143; ZIPรุ่นเก่าครบ. ซอร์สตรงmainอยู่work/arcade-r14-publishและoutputs/round14-published/arcade. รายงานoutputs/ROUND14_POST_DEPLOY_REPORT.md.
- ยังไม่ทดสอบSafari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestart เว็บproductionขณะตัดnetwork อัปเกรดเซฟจริงทุกเครื่อง rollback หรือเด็กเล่นจริง. ผลfixed-step/synthetic/cachedecode/coldofflineเป็นlocalhostเท่านั้น.

## อนุมัติเผยแพร่รอบ 14 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ14 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ14ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ14 SHA-256 af29685a827587e4c989929927ef23f9031090abe2d20adb0664273cee3ee7bf; BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=93cee661ed46bd3ac95da3eb8aa20571c049fae9; เก็บสาขา archive/arcade-before-round14-20261209 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. Flagsดอกไม้ในledgerเดิมรักษาunknownfields/mastery/audioSettings/cursor.

ผลlocalhost380/380 เมฆ/ดอกไม้/ภารกิจเดิม4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## รอบที่ 14 — ขี่เมฆและสวนดอกไม้ (9 ธันวาคม 2026)

ชุดส่งตรวจพร้อมแล้ว: outputs/English-Adventure-Arcade-Round14-Review.zip ขนาด8,436,412bytes SHA-256 af29685a827587e4c989929927ef23f9031090abe2d20adb0664273cee3ee7bf. ZIP187/187entriesตรงsnapshot outputs/round14 (source169ไฟล์). ผลตรวจ outputs/ROUND14_PACKAGE_VERIFICATION.json และ outputs/ROUND14_REPORT.md. ห้ามเขียนทับZIP/snapshotที่ส่งแล้ว. Remote mainก่อนส่งยัง93cee661ed46bd3ac95da3eb8aa20571c049fae9; รอบ14ยังไม่push/deploy.

พัฒนาตามคำสั่งให้เกมน่าเล่นและสนุกขึ้น บนสำเนา production R13 main93cee661ed46bd3ac95da3eb8aa20571c049fae9 ที่ตรวจ remote ก่อนเริ่ม. งานอยู่ work/arcade-r14; BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์8,962,852bytes. **รอบ14ยังไม่ push/deploy**; การอนุมัติรอบ13ไม่ครอบคลุมงานใหม่. เก็บชุดเผยแพร่/ZIPเก่าทั้งหมด ไม่แก้V8.

- เพิ่มกิจกรรมเสริมขี่เมฆเก็บดอกไม้3ดอกต่อด่านทั้ง4ด่าน โดยใช้ปุ่มเดิน/กระโดดเดิม ไม่มีปุ่มใหม่ เวลาเร่ง หรือเงื่อนไขบังคับผ่านด่าน. เมฆรอที่x220จนขึ้นสำเร็จ แล้ววิ่งไปกลับถึงx720ที่60px/s บนy365. ตัวรองรับ174×22 ชนเฉพาะบน ใช้ immovable/friction ของ Phaser3.90.0. รูปตกแต่งไม่มีbody. ดอกไม้อยู่[340,270],[490,220],[650,240]. ห้ามเพิ่มแรงกระโดดหรือย้ายแท่นเดิมเพื่อให้ขึ้นเมฆได้.
- ตรวจพื้นสำหรับ jumpAssist รวมการสัมผัสบนเมฆจริง (touching ทั้งสองbody+ขอบบนและช่วงxทับกัน) คงimpulse-620/early140ms/coyote100ms/ห้ามกระโดดซ้ำกลางอากาศ. คงฟิสิกส์ แรงโน้มถ่วง ความเร็ว hitbox และgeometryเดิมทุกด่าน. เมื่อblur/pagehide/hiddenหยุดเมฆและต้องแตะใหม่; ขณะmodal/จบด่าน/ออกจากหน้าเมฆต้องไม่วิ่ง. ไม่เพิ่มloop/timerเพื่อขยับเมฆแยกจากPhaser.
- บันทึก stageN.flower.0/1/2 ในadventure.rewardsเดิมเท่านั้น. saveสำเร็จก่อนซ่อนดอกไม้และนับสวน. quota/conflictคืนledger ปล่อยดอกไม้ให้เก็บซ้ำหลัง1.5s ไม่ทับข้อมูลอีกแท็บ. Reloadเก็บดอกเดิมไม่ได้ซ้ำและเมฆกลับรอขึ้นที่ท่า. Replayเริ่มดอกไม้ของรอบใหม่ตามledgerเดิม คงคะแนนสะสม/การเรียนรู้.
- สวนหน้าแรกแสดงดอกไม้ของแต่ละด่านและยอด0–12; Dashboardแยกดอกไม้จากAccuracy/Mastery. ดอกไม้ไม่เพิ่มเหรียญ/ดาว/คำ/การปลดล็อก/สถิติทบทวน และไม่สั่งเสียงมาขัดคำศัพท์. Emojiอาจต่างตามOS. ไม่เพิ่มคำศัพท์หรือเสียงใหม่.
- keyenglishAdventureV11/schemaVersion1/save-store.jsเดิม. protected61ไฟล์ตรงbyteproduction13: save/audio/loader/vendor/SWtemplate/PNG13/MP3ช้ารอบ11ทั้งหมด41. รักษาunknownfields/audioSettings/mastery/cursor/ledger. แคชสร้างด้วยtools/build-offline.cjs ไม่ล้างcache/เซฟ ไม่skipWaiting. Runtimeยัง64ไฟล์.
- เพิ่มtests/cloud-garden.test.cjsร่วมregression. Harness tests/play-round14-manual.htmlและserve-round14.cjsเฉพาะ127.0.0.1:8781/arcade/และเซฟจำลอง ตรวจhashmainก่อนin-memoryinstrumentation; ห้ามใช้fixtureกับproduction. Phaserจริงfixed60Hz+PointerEventสังเคราะห์ผ่านเมฆ/ดอกไม้/บันทึก4ด่าน ภารกิจเพื่อน4 ทางลับ4 และปุ่ม4. Node380/380; จอจำลองHUD12+สวน/คู่มือ12; hashแคช64; เสียงcached41/41 network0. ปิดทุกแท็บเกมทดสอบ หยุดserverECONNREFUSED แล้วเปิดแท็บใหม่/ContinueCastlePath/reload/Dashboard/Settingsผ่าน. หลังcoldตรวจUI ไม่อ่านrawซ้ำ.
- ยังไม่ได้ทดสอบSafari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestart productionupgrade/networkoff เด็กเล่นจริง หรือความสนุก/ผลการเรียนรู้. Fixed-stepผ่านไม่ได้พิสูจน์ความง่ายสำหรับเด็ก. ดูROUND14_REPORT.mdและSAFARI_DEVICE_CHECKLIST.md; ชุดส่งตรวจ outputs/round14 และ ZIPRound14-Review ห้ามแก้ย้อนหลังเมื่อส่งแล้ว.


## สถานะ production รอบ 13 — เผยแพร่สำเร็จ 9 ธันวาคม 2026

- ชุดส่งมอบ English-Adventure-Arcade-Round13-Published.zip ขนาด8,380,268bytes SHA-256 cbd9486932cc0bcfca52649b9bba2c61dd8f293e8346d07136df153f7aa622be; ZIP192/192entriesตรงsnapshot. ผลตรวจ outputs/ROUND13_PUBLISHED_PACKAGE_VERIFICATION.json. ห้ามเขียนทับ snapshot/ZIP ที่ส่งมอบแล้ว.
- เจ้าของอนุมัติ push/deploy รอบ13รวม11–12แล้ว. PR#5 main93cee661ed46bd3ac95da3eb8aa20571c049fae9; Pages run48220106338 success. BUILD1153-r13/release1153-r13-4136923af72a6fbb/runtime64ไฟล์. ข้อความยังไม่เผยแพร่รอบ11–13ด้านล่างเป็นประวัติที่ถูกแทนแล้ว.
- Sourceตรงmain164/164; Nodeจากgit archive354/354; liveHTTP/MIME/hash66/66รวมMP3ชุดคำเต็มช้า41ไฟล์. RuntimeตรงZIPreviewรอบ13เดิม; ชุดเผยแพร่ต่างเฉพาะเอกสารอนุมัติ9ไฟล์และDEPLOYMENT_ROUND13.mdใหม่. ห้ามเขียนทับZIPเดิม.
- Edgeโปรไฟล์เดิมอัปเกรดR10→R13หลังปิดทุกแท็บรวมSleeping; ไม่ล้างcache/storageหรือforceactivate. เห็นสวนเพื่อน/ทางลับ, ContinueStage1/คู่มือเพื่อน/APPLE/A–Z UI smoke, Settingsเกม64/เสียง41, Dashboardหลังreloadตรงสถิติเดิม (ยกเว้นบรรทัดกิจกรรมใหม่). โปรไฟล์นี้มีสถิติเริ่มต้น0; ไม่อ่านrawเซฟผู้เล่นและไม่อ้างแทนเซฟจริงทุกเครื่อง.
- คงorigin/path/keyenglishAdventureV11/schemaVersion1/save-store.jsเดิม; ไม่มีmigration/reset. Ledgerของทางลับและเพื่อนตามรอบ12/13. ไม่เปลี่ยนV8. เก็บarchive/arcade-before-round13-20261209=146a630820543093b2cb4af6295c57cc27f1d313 และrelease/arcade-round13=ec1e6b90e2e8cab5534e9cb453fe759f15b4ecdd. ZIPเก่าครบ.
- ซอร์สเผยแพร่ตรงmainอยู่work/arcade-r13-publishและoutputs/round13-published/arcade; work/arcade-r13และoutputs/round13เป็นชุดreviewเดิม. รายงานoutputs/ROUND13_POST_DEPLOY_REPORT.md.
- ยังไม่ทดสอบSafari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestart เว็บproductionขณะตัดnetwork เซฟจริงที่มีความคืบหน้าทุกเครื่อง rollback หรือเด็กเล่นจริง. ผลfixed-step/synthetic/cachedecodeของlocalhostแยกจากเว็บจริงเสมอ.

## อนุมัติเผยแพร่รอบ 13 รวมรอบ 11–12 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ 13 รวมรอบ 11–12 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ 11–13 ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ 13 SHA-256 98566da9bb1bf0656578602b27b7bbbaa180f66653bd79d5e5c1baf43f9cfaef; BUILD 1153-r13 / release 1153-r13-4136923af72a6fbb / 64 ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน main ก่อนเผยแพร่=146a630820543093b2cb4af6295c57cc27f1d313; เก็บสาขา archive/arcade-before-round13-20261209 และ ZIP เดิมทั้งหมด. คง URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. save-store.js เดิม, unknown fields, mastery, audioSettings, cursor และ reward ledger คงอยู่. ไม่ reset เซฟ/cache, force activate worker หรือเปลี่ยน origin/path; ไม่แตะ V8.

ชุดนี้รวมเสียงคำเต็มช้ารอบ 11 ทางลับ/ปริศนารอบ 12 และช่วยเพื่อน/สวนรอบ 13. ผล localhost 354/354 และผลตรวจเว็บจริงต้องแยกกัน. Safari/iPhone/iPad จริง นิ้วจริง Airplane Mode app/OS restart และเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่สำหรับผลจริงและวิธีย้อนรุ่น.

## รอบที่ 13 — ช่วยเพื่อนกลับสวน (9 ธันวาคม 2026)

ชุดส่งตรวจเก็บแล้วที่ outputs/round13/arcade (source163ไฟล์) และ English-Adventure-Arcade-Round13-Review.zip ขนาด8,388,408bytes SHA-256 98566da9bb1bf0656578602b27b7bbbaa180f66653bd79d5e5c1baf43f9cfaef. ตรวจZIP182/182entriesตรงsnapshot; runtime64ไฟล์ตรงmanifest. ZIPรอบ11/12คงhashเดิม. รายงาน outputs/ROUND13_REPORT.md และ ROUND13_PACKAGE_VERIFICATION.json. ห้ามเขียนทับชุดส่งตรวจนี้; ยังไม่push/deploy.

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

ผลรอบ12: Node321/321; Windows Chromium158 Phaser fixed-step4ด่าน/PointerEventสังเคราะห์4ด่าน; modal12+HUD12กรณี; แคชhash64/64; เสียงcached41/41 network0; ปิดแท็บ/หยุดserver8779 ECONNREFUSED/เปิดใหม่ ContinueCastlePath/reload/Dashboardผ่าน. หลังcoldตรวจUIไม่อ่านrawซ้ำ. release1153-r12-bf252f424b34d91a. ยังไม่push/deployหรือทดสอบSafari/iPhone/iPadจริง. รายงานoutputs/ROUND12_REPORT.md.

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

ผลชุดตรวจสุดท้าย: Node295/295; Windows Chromium158 decode/play/hash41/41ทั้งonlineและปิดfetchเสียง, cacheเกม64/64และrawfixtureตรงเดิม; ปิดแท็บ/หยุดserver8778/เปิดแท็บใหม่ ContinueCastlePath/reloadDashboardผ่าน. ข้อมูลหลังcoldตรวจUIไม่อ่านrawซ้ำ. รายงานoutputs/ROUND11_REPORT.md; ZIP English-Adventure-Arcade-Round11-Review.zip. ไม่มีpush/deployและยังไม่ทดสอบSafariหรือฟังโดยมนุษย์ครบทุกคำ.

ผู้ใช้แจ้งว่าเสียงอ่านคำศัพท์เร็วเกินไป และยืนยันว่าหมายถึง **คำเต็ม ไม่ใช่การสะกดทีละตัว**. จัดทำชุดตรวจจาก production main146a630820543093b2cb4af6295c57cc27f1d313; ตรวจremoteตรงฐานวันที่9ธันวาคม2026. **ยังไม่push/deployรอบ11** และชุดนี้ยังรอเจ้าของฟังความชัดเจน. คำอนุมัติเผยแพร่รอบ10ไม่ใช่การเผยแพร่เสียงใหม่ครั้งนี้.

- เปลี่ยนเฉพาะMP3คำเดิม10คำ cat/dog/fish/apple/bee/car/egg/hat/lion/milk ด้วยPiper en_US-ljspeech-high v1.0.0 โมเดลเดิม. เพิ่มlength_scaleจนช่วงออกเสียงยาวขึ้น30–40%เทียบรอบ10 โดยหักquiet tailที่วัดได้ออกก่อนเทียบ; ผลจริง30.6–38.6%. sentence_silenceยัง0.15s ไม่มีการแปลงplayback rateหรือเพิ่มแต่ความเงียบ.
- A–Z26ไฟล์และวลีกิจกรรม5ไฟล์คงbyteเดิม; A=ay/I=eye/L=ell/Z=zee ไม่มีcapital. audio-controllerเดิมและช่องว่างสะกด350msไม่เปลี่ยน. ค่าrate/voiceName/unknown fieldsในเซฟยังคงเดิม ไม่บังคับรีเซ็ตความเร็ว. ค่าเริ่มต้นrate.78เล่นไฟล์ที่1×; หากผู้เล่นปรับความเร็วเอง ผลการเล่นยังเป็นไปตามค่าที่บันทึก.
- audio version=piper-ljspeech-word-pace-r11; เปลี่ยนqueryทุกMP3และcache namespaceใหม่ทั้ง41ไฟล์ เพื่อไม่รายงานพร้อมจากชุดก่อน. เก็บcacheเก่า ไม่ล้างlocalStorage. BUILD=1153-r11/release=1153-r11-f768867e69bb9f48, runtime64ไฟล์. service-workerสร้างด้วยtools/build-offline.cjs.
- main.js/save-store.js/audio-controller.js/style.css/loader/ภาพ/Phaser/SWtemplateไม่เปลี่ยน; รักษาenglishAdventureV11/schema1,รางวัล,Monster,Dashboard,Continue/Replay,masteryและunknown fields. ไม่แตะV8.
- สร้างเสียงด้วยtools/generate-audio.cjs→build-word-pace.cjsเท่านั้น. ใช้model/encoderในworkspaceArcade; WAVใหม่อยู่work/audio-build/word-pace-r11. audio/word-pace-baseline.jsonเก็บmetadata/hashก่อนเปลี่ยน. build-slow-audio.cjsรอบ6ถูกกันไม่ให้ย้อนทับชุดใหม่โดยเงียบ. การสังเคราะห์ซ้ำอาจให้byteต่างจากเดิม ต้องrebuild/hash/testและฟังใหม่ทุกครั้ง.
- ผลทดสอบ/ข้อจำกัดให้ดูROUND11_REPORT.mdและevidence; ห้ามอ้างว่าทดสอบSafari/iPhone/iPadหรือฟังโดยมนุษย์แล้วจากผลAPI. เก็บZIPรอบ10และproductionเดิม.

## สถานะ production รอบ10 — เผยแพร่สำเร็จ 8 ธันวาคม 2026

- เจ้าของอนุมัติpush/deployรอบ10รวมภาพรอบ9แล้ว: main146a630820543093b2cb4af6295c57cc27f1d313 ผ่านPR#4, Pages run47993317063 success; BUILD1153-r10/release1153-r10-ef96aaac94a9f53e. ข้อความยังไม่เผยแพร่รอบ9/10ด้านล่างเป็นประวัติที่ถูกแทนแล้ว.
- sourceตรงremote144/144, Nodeจากgit archive294/294, liveHTTP/MIME/hash66/66. Edgeโปรไฟล์เดิมอัปเกรดR8→R10โดยรอปิดทุกแท็บและเปิดใหม่; Settingsเกม64/เสียง41,ContinueStage1/reload/Dashboardเดิมผ่าน. ไม่ล้างข้อมูล/ไม่forceactivate.
- คงsave-store/keyenglishAdventureV11/schema1และเสียงช้า41ไฟล์เดิม. ProductionตรวจDashboardสถิติเริ่มต้น ไม่อ่านrawเซฟผู้เล่น; ไม่อ้างว่าพิสูจน์เซฟจริงทุกเครื่อง. Localfixture/cold-offlineแยกในรายงาน.
- เก็บarchive/arcade-before-round10-20261208=0040b64a41a54f9083db38b0acb28d7d42ebd80d และZIPเก่าครบ. release/arcade-round10=38478ca6d826d41a58fd786a547e8ec0c83beaf5. ไม่มีงานV8.
- ชุดเผยแพร่ตรงmainอยู่work/arcade-r10-publishและoutputs/round10-published/arcade; work/arcade-r10กับoutputs/round10เป็นชุดreviewเดิม อย่าเขียนZIPย้อนหลัง. สถานะล่าสุด outputs/ROUND10_POST_DEPLOY_REPORT.md.
- ยังไม่ทดสอบSafari/iPhone/iPadจริง,นิ้วจริง,toolbar,AirplaneMode,OS/browserrestart,เว็บproductionขณะตัดnetwork,rollbackหรือเด็กเล่นจริง. เสียงผ่านUIเป็นsmokeไม่ใช่ฟังครบ41ไฟล์.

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


## สถานะ production รอบ8 — 8 ธันวาคม 2026

- ผู้ใช้อนุมัติpush/deployรอบ8แล้ว สำเร็จผ่านPR#3 main 0040b64a41a54f9083db38b0acb28d7d42ebd80d, Pages run47952475728 success; BUILD1153-r8p1/release1153-r8p1-b7d3dac3d8a87515. ข้อความห้ามเผยแพร่รอบ8ด้านล่างเป็นประวัติที่ถูกแทนแล้ว.
- RuntimeตรงZIPreviewรอบ8; production129ไฟล์รวมเอกสารอนุมัติ ตรวจGit129/129, Nodeจากremote263/263, liveHTTP/MIME/hash63/63 และEdgeSettings61/61+เสียง41/41,Continue/reloadผ่าน. เก็บarchive/arcade-before-round8-20261208=e0ffca0766424dcbbc18bdc0ddca25568530ab83และZIPเดิมครบ.
- ข้อจำกัดจริง: IABโปรไฟล์ที่เปิดรอบ7p1ยังรอworkerแม้ปิดแท็บที่เครื่องมือมองเห็น ยังไม่ยืนยันสาเหตุ/อัปเกรดโปรไฟล์นี้; Edgeโหลดรอบ8ได้. ห้ามอ้างว่าผ่านทุกโปรไฟล์หรือforceactivate/ล้างstorageเพื่อทดสอบ.
- ไม่ทดสอบSafari/iPhone/iPadจริง,physicalmultitouch,toolbar,Airplane Mode,app/OSrestartหรือrollbackจริง. ผลเว็บจริงใช้UI/HTTPและเซฟสถิติเริ่มต้น ไม่ใช่rawเซฟผู้เล่นทุกbyte.
- sourceเผยแพร่ตรงremoteอยู่work/arcade-r8-publishและoutputs/round8-published/arcade; งานwork/arcadeมีruntimeตรงแต่เอกสารสถานะอาจต่าง. รายงาน outputs/ROUND8_POST_DEPLOY_REPORT.md. รักษาURL/key/schemaเดิม ไม่แก้V8 ไม่เปลี่ยนZIPที่ส่งแล้ว.

## ชุดเผยแพร่รอบ8 — อนุมัติ 8 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy รอบ8 ในแชท Arcade โดยเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำสั่งนี้แทนข้อความห้ามเผยแพร่รอบ8ในประวัติด้านล่าง. ใช้ runtime จาก ZIP English-Adventure-Arcade-Round8-Review.zip (SHA-256 ebdf88dc8f604faf98d9e3d498ad3081b6d293ab36f53ce96ff91bacdcd5bbf4) ตรง byte ทุกไฟล์; BUILD1153-r8p1 / release1153-r8p1-b7d3dac3d8a87515.

ฐานก่อนเผยแพร่ main e0ffca0766424dcbbc18bdc0ddca25568530ab83 เก็บที่ archive/arcade-before-round8-20261208 และ ZIPรอบ7p1เดิม; รักษา URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. ไม่ล้าง cache/เซฟ ไม่ force reload/skipWaiting ไม่แก้V8. ชุดเผยแพร่ต่างจากชุดตรวจเฉพาะเอกสารสถานะอนุมัติและ DEPLOYMENT_ROUND8.md.

Node263/263, Windowsเสียง41/แคช61/PointerEventจำลอง4ด่าน/เปิดใหม่เมื่อหยุดlocalhost ผ่านในชุดตรวจ. ผลหลังเผยแพร่ต้องตรวจแยก; ยังไม่ทดสอบSafari/iPhone/iPadจริง สองนิ้วจริง toolbar Airplane Mode หรือrestartแอป/OS ดู SAFARI_DEVICE_CHECKLIST.md.

## รอบที่ 8 พร้อมส่งตรวจ — 8 ธันวาคม 2026

ผู้ใช้อนุมัติทำรอบ8ต่อ รวม MIME ของรอบ7p1 ตรวจเสียง ออฟไลน์ และเดินพร้อมกระโดด รักษาเซฟเดิม **ยังไม่ push หรือ deploy รอบ8**. ชุดนี้ BUILD=1153-r8p1, release=1153-r8p1-b7d3dac3d8a87515; production ยังเป็น main e0ffca0766424dcbbc18bdc0ddca25568530ab83 / 1153-r7p1 ตรวจ remote แบบอ่านอย่างเดียววันที่ 8 ธันวาคม 2026.

ผ่าน Node 263/263 และตรวจบน Windows ด้วยเสียง/แคช/Phaser จริง: เสียง41/41ทั้งออนไลน์และปิด fetch เสียง, hashแคช61/61, PointerEvent จำลองทั้ง4ด่าน, เปิดแท็บใหม่/Continue/reloadหลังหยุดเซิร์ฟเวอร์จริง และ rawเซฟfixtureคงเดิม. **ยังไม่ผ่านการทดสอบ Safari/iPhone/iPad เครื่องจริง** ดู ROUND8_REPORT.md และ SAFARI_DEVICE_CHECKLIST.md.

รอบ7เผยแพร่แล้วผ่าน PR#1/#2; การแก้ MIME รับ audio/mpeg หรือ audio/mp3 แบบตรงค่าและยังตรวจ SHA-256 ถูกนำมารวมในรอบ8แล้ว ไม่ขยาย scope ไม่ล้าง cache/localStorage. ข้อความสถานะของรอบก่อนด้านล่างเป็นประวัติ ณ ตอนนั้น.

### กติกาถาวรที่เพิ่มในรอบ8

- bindHoldButton ติดตาม pointerId แยกแต่ละปุ่ม; ปล่อยนิ้วหนึ่งต้องไม่ปล่อยอีกนิ้ว ห้ามให้ pointerup/lostpointercapture เก่าไปยกเลิกนิ้วใหม่. เมื่อเปลี่ยนหน้า/blur/pagehide/hidden ให้ปล่อยสถานะทั้งหมด และต้องกดใหม่เมื่อกลับมา. มี document pointerup/pointercancel เป็นทางสำรองเมื่อ capture ไม่สำเร็จ.
- เรียกปลดล็อกเสียงใน gesture รวม pointerdown และรอ AudioContext.resume แบบ async ก่อนเลือก decoder โดยจำกัดรอ 1500ms. ยกเลิกระหว่างรอแล้วห้ามเริ่มเสียงเก่า/เสียงสำรองทีหลัง; เมื่อ context suspended/interrupted/closed ให้หยุดคิวและรอแตะใหม่ ไม่เล่นคิวค้างอัตโนมัติ.
- รักษา MP3-first, A=ay/I=eye/L=ell/Z=zee, gap350ms, เสียงช้า41ไฟล์ และ fallback เดิม. ไม่สังเคราะห์/เปลี่ยน byte เสียงในรอบ8.
- เพิ่ม tests/safari-readiness.test.cjs และ audio-safari-states.test.cjs ใน regression ทุกครั้งที่แก้ปุ่มหรือ lifecycle เสียง; ทดสอบ MIME ของ Pages ด้วย offline-game.test.cjs. อย่าแก้ generated service-worker.js อย่างเดียว ให้ rebuild ด้วย tools/build-offline.cjs.
- หน้าทดสอบ tests/safari-round8-manual.html ใช้ได้เฉพาะ 127.0.0.1:8772 และใช้เซฟจำลอง มี backup ของ raw เดิมใน origin ทดสอบ; ห้ามนำไปใส่เซฟบนเว็บจริง. ไม่รวม tests/หลักฐานไว้ในแคช61ไฟล์.
- ผล PointerEvent สังเคราะห์, AudioContext.suspend ที่เรียกจาก harness และ viewport desktop ไม่ใช่ผลทดสอบนิ้วจริง/สลับแอป/toolbar บน iOS. ห้ามกล่าวว่ารองรับ Safari ผ่านครบจนมีบันทึกเครื่องจริง. ผู้ใช้ไม่ได้ระบุรุ่น iPhone/iPad หรือเวอร์ชัน OS ขั้นต่ำ.
- key englishAdventureV11/schemaVersion1 และ save-store.js คงเดิม; ห้ามล้างเซฟ/แคชเก่าเพื่ออัปเดต. รักษาข้อมูลที่ไม่รู้จัก, audioSettings, mastery, cursor และ reward ledger.
- เก็บ outputs/round7 และ round7-published/ZIP เดิมไว้; outputs/round8 เป็น snapshot รอบ8สำหรับตรวจ ไม่ใช่ production และยังไม่มีอนุมัติให้เผยแพร่. ห้ามแก้ V8 หรือรวมซอร์ส V8.

## สถานะเผยแพร่ล่าสุด — 7 ธันวาคม 2026

- เจ้าของยืนยันให้เผยแพร่รอบ7ต่อแล้ว เสร็จที่ main e0ffca0766424dcbbc18bdc0ddca25568530ab83, BUILD1153-r7p1/release1153-r7p1-c3f0eba4ff772b83; PR#1/#2, Pages run47800716546 success ข้อความห้ามpush/deployในประวัติรอบ7ด้านล่างถูกแทนด้วยคำอนุมัตินี้เฉพาะรอบ7
- หลังเผยแพร่พบ Pagesส่ง audio/mp3 จึงแก้เฉพาะ service-worker-template ให้รับ audio/mpeg/audio/mp3 แบบตรงค่าและยังตรวจSHA256 พร้อมbump/rebuild/tests เอกสารชุดเผยแพร่อยู่ work/arcade-r7-pages-fix และ outputs/round7-published; sourceตรงremote121/121, tests234/234, livehash63/63 และSettingsพร้อม61/61
- คงสาขา archive/arcade-before-round7-20261206=f98e2d8d7b36a6920cde805f128e75395557134f และ release/arcade-round7=e123a4753487f5cac5b694fcfdee1ec770a51a8e; ZIPรอบ7เดิมห้ามแก้ย้อนหลัง รักษาURL/key/schemaเดิม ห้ามล้างcacheหรือเซฟเพื่ออัปเดต
- work/arcade เป็นงานรอบ8พร้อมส่งตรวจตามสถานะด้านบน ยังไม่อนุมัติเผยแพร่ รวม MIME จาก production แล้ว ห้ามนำไปpublishแทนรอบ7โดยไม่มีอนุมัติ
- รายงานหลังเผยแพร่อยู่ outputs/ROUND7_POST_DEPLOY_REPORT.md และZIPใหม่ชื่อ English-Adventure-Arcade-Round7-Published-R7p1.zip ผลจริงWindows/HTTP/Node ไม่ใช่Safari/iPhone/iPadจริง ยังต้องตรวจ physicalmultitouch, toolbar,airplane mode, browserrestart บนอุปกรณ์จริง


## ข้อกำหนดการโหลดและเปิดใหม่ออฟไลน์ตั้งแต่รอบที่ 7

- ผู้ใช้อนุมัติรอบ7เมื่อ2026-12-06: แก้โหลด Phaser/ภาพ รองรับเปิดเกมใหม่ออฟไลน์ รักษาเซฟ ทดสอบส่งZIP ห้าม push/deploy ข้อกำหนดนี้แทนข้อจำกัดก่อนหน้าที่อนุญาตเพียงเสียงออฟไลน์
- ใช้ vendor/phaser-3.90.0.min.js ที่ตรง npm Phaser3.90.0 เท่านั้น พร้อม MIT license/provenance ห้ามเปลี่ยน engine/version หรือดึง CDN เป็น dependency หลักโดยไม่อนุมัติ
- boot-loader.js ต้องรอ CSS, dependencies และภาพครบ10ไฟล์ก่อนเปิด main/เมนู ตรวจ Phaser.VERSION และรายงาน timeout/error เป็นภาษาไทยพร้อมปุ่มลองใหม่ ถ้าตัวbootเองโหลดไม่ได้ ให้คงข้อความ/ปุ่มพื้นฐานในHTMLไว้
- scene-loader.js จับ loaderror/progress/complete/timeout และตรวจ texture ก่อน create ทุกStage1–4 ห้ามสร้างวัตถุด้วยภาพที่ขาด; update ต้องไม่เดินต่อเมื่อhero/keysยังไม่พร้อม ไม่ล้างเซฟเพื่อแก้การโหลด
- service-worker.js สร้างด้วย node tools/build-offline.cjs เท่านั้น หลังเปลี่ยนruntime/ภาพ/เสียงต้องสร้างใหม่ อัปเดต BUILD/query เมื่อทำรุ่นใหม่ และตรวจ manifest/hash ทุกไฟล์ ห้ามแก้generated workerอย่างเดียว
- รุ่นปัจจุบัน BUILD=1153-r7 มี61ไฟล์: HTML/CSS/JS/Phaser10, PNG10, MP3ชุดช้า41; offline-manifest.json มี hash/ขนาด รายการเหล่านี้เท่านั้นที่ workerจัดการ ไม่แคชtests เอกสาร หรือURLเกมอื่น
- Register ./service-worker.js ด้วยscope ./ และupdateViaCache=none แคชใช้prefix englishAdventureArcade-shell:ตามpathnameและreleasehash ห้ามขยายscopeเป็นrootโดยไม่จำเป็น ห้ามลบแคชเกมอื่น/แคชเสียงเดิม/localStorage หรือเขียนพื้นที่V8
- ต้องตรวจสถานะHTTP, MIME และSHA256ก่อนเก็บ/ใช้ไฟล์ แคช60/61ต้องไม่รายงานพร้อม; installไม่ครบต้องไม่activate และซ่อมเฉพาะไฟล์ขาดได้ รักษาไฟล์ดี/แคชรุ่นก่อน หากquotaเต็มยังโหลดไฟล์ออนไลน์ที่ถูกต้องได้ แต่ห้ามรายงานออฟไลน์พร้อม
- ห้าม skipWaiting หรือreloadผู้เล่นระหว่างเล่น อัปเดตรุ่นใหม่ต้องรอปิดทุกแท็บเกมเดิม; navigationกับassetsของworkerใช้ชุดreleaseเดียวกัน รองรับindex.htmlและpathโฟลเดอร์ รวมqueryเข้าหน้าเกม ไม่คืนindexให้URLอื่น
- Ready UI หมายถึงครบ61ไฟล์และworkerของเกมควบคุมหน้าแล้ว ต้องเปิดออนไลน์ครั้งแรกผ่านHTTPSหรือlocalhostก่อน เมื่อbrowserล้างstorage/ไม่มีพื้นที่/Private Browsing อาจต้องเตรียมใหม่ ไม่แนะนำให้ล้างข้อมูลเว็บไซต์เพื่อซ่อมเพราะเสี่ยงเซฟ
- ยังคงเสียงรอบ6ครบ41ไฟล์/MP3-first/fallback/cancel/gap350ms และkey englishAdventureV11/schemaVersion1; รอบ7 save-store/audio-controller/audio-manifest/CSS/ภาพ/MP3ตรงhashรอบ6 Mainเปลี่ยนเฉพาะloader guards, preview error และready signal
- ผลจริง230/230, hashแคช61/61, decodePNG10/MP3 41, เปิดContinueทั้ง4ด่าน และปิดแท็บทั้งหมดหยุดserverแล้วเปิดแท็บใหม่เข้าCastle Path/reloadได้ rawเซฟfixtureตรงเดิม ยังไม่ทดสอบSafari/iPhone/iPadจริง ปิดWi-Fiจริง หรือปิดเปิดแอปbrowser/OS ห้ามกล่าวว่าผ่านรายการเหล่านี้
- ก่อนส่งรุ่นถัดไปทดสอบ offline-game.test.cjs, boot-offline-client.test.cjs, regressionทั้งหมด รวมpartial/update/corrupt/quota/range/เซฟ; TEST_PLAN.mdและROUND7_REPORT.mdระบุสิ่งที่ทดสอบจริง

ส่วนรอบก่อนด้านล่างเป็นประวัติและกติกาที่ยังไม่ถูกแทนด้วยรอบ7

## ขอบเขตและฐานซอร์สถาวร

- โปรเจกต์นี้คือ **English Adventure Arcade** สำหรับเด็กวัยอนุบาล เรียนภาษาอังกฤษผ่านเกมผจญภัย โดยให้ความสำคัญกับ iPhone/iPad ผ่าน Safari
- Repository ที่อนุญาต: https://github.com/Tawan-Junjao/English-advanture-arcade เท่านั้น ชื่อ repository สะกด `advanture` ตาม URL จริง
- Arcade แยกจาก English Adventure V8 โดยเด็ดขาด ห้ามแก้ repository ของ V8 และห้ามนำโค้ด/ระบบ V8 มารวมโดยไม่ได้รับอนุญาตชัดเจน
- ใช้ซอร์สปัจจุบันบน GitHub เป็นฐาน ห้ามสร้างเกมใหม่แทนเกมเดิม ห้ามย้าย engine หรือเปลี่ยนโครงสร้างหลักเพียงเพื่อความสะดวก
- Baseline ของการรับช่วงวันที่ 2026-12-06 (Asia/Bangkok): สาขา `main`, commit `f98e2d8d7b36a6920cde805f128e75395557134f`, README และหน้าจอระบุ V11.5.3 ไม่มี Git tag ใน clone ที่ตรวจ
- ก่อนงานครั้งใหม่ ตรวจ remote, branch, HEAD, git status และอ่านเอกสารโครงการ อย่าถือว่า baseline นี้ยังเป็น HEAD ตลอดไป และอย่าทับการแก้ไขของผู้ใช้

## มาตรฐานเสียงจังหวะช้าลงตั้งแต่รอบที่ 6

- ผู้ใช้อนุมัติให้ลงมือรอบที่ 6 เมื่อ 2026-12-06: เปลี่ยนทุกคำและ A–Z เป็น LJSpeech จังหวะช้าที่เลือก ทั้งออนไลน์/ออฟไลน์ อัปเดตแคช รักษาเซฟ ทดสอบและส่ง ZIP ห้าม push/deploy การส่งต่อจาก V8 ยืนยันมาตรฐานเสียง ไม่เพิ่มสิทธิ์เผยแพร่
- ดำเนินการแล้ว: MP3 41 ไฟล์ = 10 คำเดิม + A–Z + 5 วลี โมเดล Piper en_US-ljspeech-high v1.0.0 คง A=ay, I=eye, L=ell, Z=zee ไม่มี capital และ APPLE=ay, pee, pee, ell, ee ใช้ MP3 ก่อนเสมอ เสียงระบบเฉพาะไฟล์หลักเล่นไม่ได้
- ใช้เฉพาะ MP3 ตรงคำจากชุดเผยแพร่ V8.2.5 แบบอ่านอย่างเดียว 38 ไฟล์ ตรวจ hash กับ manifest ต้นทาง รวม 5 ตัวอย่าง A/I/L/CAT/APPLE ที่ตรงรายการ Arcade ห้ามนำโค้ดเกม V8 มารวมหรือเขียนพื้นที่ V8 ไม่เพิ่มคำศัพท์เพราะมีไฟล์เสียงอยู่แล้ว
- อีก 3 วลี checkpoint/treasure/excellent สร้างในพื้นที่ Arcade ด้วยโมเดลเดียวกัน ใช้ length_scale ให้ช่วงออกเสียงยาวขึ้นประมาณ 20–29% เทียบ Arcade รอบ 5 คง sentence_silence=0.15s ไม่เพิ่มเพียงช่วงเงียบหรือแปลงความเร็วไฟล์จนเสียงทุ้ม
- ค่า 12–30% ของเสียงต้นทางเทียบ V8.2.4 ไม่ใช่ Arcade รอบ 5; M และ FISH ในชุดที่อนุมัติสั้นกว่า Arcade เดิม ให้รักษา byte ของต้นฉบับ ไม่สร้างใหม่เพื่อให้ผ่านตัวเลขเทียบผิดฐาน รายละเอียดอยู่ใน audio/manifest.json และ audio/approved-slow-source.json
- Cache Storage ปัจจุบัน englishAdventureV11-audio-piper-ljspeech-slow-r6 และ URL ทุก MP3 มี ?v=piper-ljspeech-slow-r6; HTML/JS/CSS queryในรอบ6=1153-r6 (ปัจจุบันรอบ7ใช้1153-r7) เพื่อแยกทั้ง Cache Storage และ HTTP cache ห้ามใช้ข้อมูลแคชเก่ามารายงานพร้อมใหม่ เก็บแคชเก่าไว้ ไม่ล้าง localStorage; พร้อมเมื่อครบ 41/41 เท่านั้น
- รักษาคิวรอเสียงจบแล้วพัก 350ms ระหว่างอักษร แยกจากช่วงเงียบ 0.15s ในไฟล์ รวม cancellation/fallback ของรอบ 5 คงค่า rate/voiceName/unknown fields ที่เซฟไว้ ค่าเริ่มต้น rate=.78 เล่น MP3 ที่ 1x; ไม่บังคับลด rate ซ้ำเพียงเพราะเปลี่ยนชุดเสียง
- tools/generate-audio.cjs เรียก build-slow-audio.cjs ซึ่งต้องมี ARCADE_APPROVED_AUDIO_DIR และ ARCADE_APPROVED_AUDIO_MANIFEST; เครื่องมือ/โมเดลเป็น input อ่านอย่างเดียว ผล WAV ต้องอยู่ใน work ของ Arcade เท่านั้น ห้ามย้อนใช้ generator จังหวะเดิมโดยไม่เปลี่ยนมาตรฐานและ version
- main.js, audio-controller.js, save-store.js, style.css และภาพไม่เปลี่ยนจากรอบ 5; key englishAdventureV11/schemaVersion=1 คงเดิม ทดสอบ audio-assets, audio-cache-upgrade, audio-controller, game-audio-integration และเซฟเมื่อแก้เสียง
- ผลจริง 199/199 + browser decode/cache hash 41/41 และเล่นครบผ่าน API บน Windows; การตัด network/แคชเก่า/MP3 เสียเป็น fixture ไม่ใช่ Safari หรือปิด Wi-Fi จริง ยังต้องฟังคุณภาพบน iPhone/iPad ดู ROUND6_REPORT.md และ SLOW_AUDIO_STANDARD_UPDATE.md

## กติกาเสียงตั้งแต่รอบที่ 5

- ผู้ใช้อนุมัติรอบที่ 5 เมื่อ 2026-12-06: LJSpeech เป็นเสียงหลักทุกคำและ A–Z ทั้งออนไลน์/ออฟไลน์ เสียงระบบสำรองเมื่อ MP3 เล่นไม่ได้ รักษาเซฟเดิม ทดสอบและส่ง ZIP ยังห้าม push/deploy
- audio-controller.js ต้องลอง MP3 ก่อนเสมอ รวมคำศัพท์เดิม 10 คำ ชื่ออักษร 26 ตัว และวลีกิจกรรม 5 วลี ใช้ไฟล์ Piper en_US-ljspeech-high v1.0.0 จังหวะที่อนุมัติล่าสุด ไม่เพิ่มคำหรือคัดลอกเกม V8
- mode เดิม auto/piper หรือไม่มีค่า ต้องไม่ทำให้เลือกเสียงระบบก่อน หาก MP3 ใช้ไม่ได้ให้ลองเสียงระบบเพียงหนึ่งครั้งต่อเสียง ไม่วน fallback ถ้าออฟไลน์ใช้เฉพาะเสียงที่รายงาน localService=true ไม่ถือว่ามีเสียงสำรองติดตั้งครบทุกเครื่อง
- รักษาคิวที่รอเสียงจบและพัก 350ms ระหว่างอักษร รวมอักษรซ้ำ ยกเลิกงานเก่าก่อนเริ่มเสียงใหม่/เปลี่ยนหน้า/พักเกม การโหลดที่เพิ่งเสร็จหลังยกเลิกต้องไม่เริ่ม MP3 หรือ fallback
- หน้า Settings มีเสียงหลัก LJSpeech ตายตัว เลือกได้เฉพาะเสียงระบบสำรองและความเร็ว คงค่า voiceName/rate และฟิลด์ไม่รู้จักใน audioSettings เดิม เมื่อผู้เล่นปรับค่าจึงบันทึก mode=piper-first; ไม่เขียนเซฟเพียงเพื่อเปลี่ยน policy ตอนเปิดเกม
- ในรอบ 5 ใช้ cache รุ่น r2/query=1153-r5 เพราะ MP3 ยังเดิม; ตั้งแต่รอบ 6 ให้ใช้ version ใหม่ตามด้านบน HTMLAudio ยังคงใช้ blob จากแคช ส่วนService Workerและlocal Phaserเพิ่มตามอนุมัติรอบ7
- ทดสอบ audio-controller, game-audio-integration และ audio-assets ทุกครั้งที่เปลี่ยนเสียง พร้อมการโหลดเซฟเก่า ห้ามอ้างผลจำลองเครือข่ายหรือ completion events ว่าเป็นการฟังโดยมนุษย์/การผ่าน Safari จริง

## กติกาการเรียนรู้ตั้งแต่รอบที่ 4

- ผู้ใช้อนุมัติรอบที่ 4 เมื่อ 2026-12-06: Accuracy ใน Parent Dashboard, Timer และลำดับคำ Monster Escape รักษาเซฟเดิม ส่ง ZIP/ผลทดสอบ ยังห้าม push/deploy
- Accuracy บนการ์ดหลักหมายถึงความแม่นยำทบทวน: reviewCorrect/reviewTotal ×100 ปัดเป็นจำนวนเต็ม หากยังไม่มีข้อที่บันทึกแสดง — พร้อมคำอธิบาย ห้ามรวมจำนวนกดตัวอักษรผิดกับจำนวนคำ/รอบในเปอร์เซ็นต์เดียว
- Monster แสดงอัตราหนีสำเร็จ = monsterWins/(monsterWins+monsterLosses) แยกจาก Accuracy; Gate แสดง gateCorrect เป็นคำที่ผ่านและ gateWrong เป็นครั้งที่กดผิด ไม่สร้างเปอร์เซ็นต์ที่ตัวนับเดิมพิสูจน์ไม่ได้ ห้ามแก้ตัวนับย้อนหลังเพื่อให้ตรงสูตรใหม่
- Monster มีเวลา16วินาทีที่กำลังเล่นจริงต่อการลองคำ ใช้ performance.now/deadline และอ่านเวลาใหม่ก่อนรับคำตอบ ป้องกันตอบชนะหลังหมดเวลาเมื่อ callback มาช้า แถบอันตรายสะท้อนเวลาเท่านั้น กดผิดเสียหัวใจ1ดวง ครบ3ครั้งแพ้ด้วยเหตุผลหัวใจหมด ไม่บวก/ลดเวลาตามอักษร
- visibilitychange(hidden), blur, pagehide พักเวลา/ยกเลิกเสียงและ callback ต้องแตะ “เล่นต่อ” จึงเดินเวลาต่อ รักษาเศษเวลา คำ ช่องและตัวเลือกที่ใช้แล้ว รวมอักษรซ้ำ พักในช่วงหลังชนะต้องไม่เริ่มรอบใหม่เบื้องหลัง
- คิว6คำสร้างครั้งเดียวเมื่อเริ่มชุด เรียงตาม WORDS แล้ววนท้าย ไม่ข้าม/ซ้ำภายในชุดเมื่อมี10คำเดิม Retryใช้คำ/เลขรอบเดิม ไม่มีการเพิ่มคำศัพท์หรือเปลี่ยนลำดับ WORDS
- ชนะหนึ่งคำบันทึก monsterNextWord เป็น ID คำถัดไปใน JSON เดียวกับรางวัล/สถิติ Home/reload ไม่ข้ามคำ; Gate ที่ทำให้ words เพิ่มต้องไม่เลื่อน cursor ของ Monster
- เซฟเก่าที่ไม่มีหรือไม่รู้จัก monsterNextWord ใช้ words % WORDS.length เป็นจุดเริ่มครั้งแรกตามแนวเดิม แล้วใช้ cursor ใหม่หลังชนะ ไม่อ้างว่ากู้ลำดับการเล่นเก่าที่ไม่เคยบันทึกได้; key/schemaVersion/save-store.js ยังเดิม
- ใช้ dashboard-monster.test.cjs ตรวจสูตร/เส้นตาย/พักเกม/คิว/Retry/เซฟทุกครั้งที่เปลี่ยนระบบนี้ ผลbrowserจากiframeที่ส่งblurเป็นการจำลองเหตุการณ์ ไม่ใช้แทนการสลับแอปจริงบนSafari ดู ROUND4_REPORT.md

## กติการางวัลและเล่นซ้ำที่ใช้ตั้งแต่รอบที่ 3

- ผู้ใช้อนุมัติรอบที่ 3 เมื่อ 2026-12-06: แก้รางวัลซ้ำหลัง reload และระบบเล่นซ้ำหลังจบด่าน รักษาเซฟเดิม ทดสอบและส่ง ZIP โดยห้าม push/deploy ขอบเขตนี้ไม่รวม F13–F16 หรือการปรับบาลานซ์ Monster
- รางวัลผจญภัยแต่ละจุดรับได้ครั้งเดียวต่อรอบ: เหรียญทุกด่าน, Checkpoint, หีบ Stage 1/3, Gate และจบด่าน ใช้ state.adventure={version:1,run:1,rewards:[]} ใน key englishAdventureV11 เดิม/schemaVersion=1; รางวัลกับ ID ต้องบันทึกใน JSON เดียวกัน
- ID เหรียญใช้ stage และตำแหน่งเกิดที่กำหนดไว้ ไม่ใช้ตำแหน่งที่เคลื่อนขณะเล่น หากย้ายของสะสมภายหลังต้องรักษา ID เดิมหรือมี migration ที่ทดสอบแล้ว
- stage=5 คือจบการผจญภัย มีหน้าสรุป ไม่มีฉาก Stage 5; PLAY/Continue ต้องไม่ให้รางวัลซ้ำหรือเปิด Castle Path ที่จบไปแล้ว
- PLAY เลือกตัวละครแล้วไปด่านที่บันทึกไว้ ไม่ย้อน Stage 1 เงียบ ๆ; ปุ่ม “ผจญภัยอีกครั้ง” หลังจบเท่านั้นพาเลือกตัวละครและเริ่มรอบใหม่จาก Stage 1
- Replay รีเซ็ตเฉพาะ stage/checkpoint/รายการรางวัลของรอบ และเพิ่ม run; เก็บยอดเหรียญ/ดาว/words, unlocked/mastery, สถิติ, audioSettings และ unknown fields การเรียนรู้เดิมทั้งหมด หากบันทึก replay ไม่สำเร็จ ต้องคงสถานะจบเดิมและยังไม่เปิดรอบใหม่
- เซฟก่อนรอบ 3 ไม่มีเหรียญรายจุดหรือสถานะหีบถ้ำ ยืนยันย้อนหลังได้เฉพาะ checkpointReached, chestsOpened (เฉพาะหีบ Stage 1) และ finish ของด่านก่อน state.stage; ห้ามเดาตำแหน่งจากยอดเหรียญหรือหักยอดเก่า มีโอกาสรับของที่ไม่มีประวัติได้อีกหนึ่งครั้งหลังอัปเกรดครั้งแรก ต้องแจ้งข้อจำกัดนี้
- chestsOpened ยังคงเป็นจำนวนเปิดหีบ Stage 1 สะสม; หีบถ้ำใช้ stage3.chest ใน ledger อย่าเปลี่ยนความหมาย counter เดิมโดยไม่ได้ออกแบบ migration
- ledger เสียหรือ version อื่นต้องเข้า protected mode ไม่ล้าง ledger แล้วเขียนทับเซฟ การเปิดหลายแท็บยังใช้การตรวจ conflict เดิม ไม่ใช่ atomic lock
- หลักฐานรอบ 3 อยู่ใน ROUND3_REPORT.md; ใช้ tests/adventure-progress.test.cjs และ adventure-save.test.cjs ตรวจทุกครั้งที่เปลี่ยนรางวัล/การเล่นซ้ำ

## สถานะการอนุมัติ

ผู้ใช้อนุมัติรอบที่ 2 แล้วเมื่อ 2026-12-06: แก้ปุ่ม Monster ล้นจอ, ระบบเสียง Safari, เสียง Piper MP3 สำรองออฟไลน์ และชื่ออักษร A–Z ครบ พร้อมทดสอบและส่ง ZIP รอบนี้ยังห้าม push/deploy เช่นเดิม ดู ROUND2_REPORT.md สำหรับสิ่งที่ทำและข้อจำกัดการทดสอบ

งานรับช่วงเสร็จแล้ว ผู้ใช้อนุมัติรอบที่ 1 เมื่อ 2026-12-06: แก้สถิติทบทวน, Timer/การเปลี่ยนหน้า, ช่อง Gate และการรักษาเซฟเดิม ตาม F01–F04, F08–F09, F11 รวมทดสอบและส่งไฟล์ให้ตรวจ **ห้าม push หรือ deploy** รอบที่ 1 ทำในสำเนาท้องถิ่นแล้ว ดู ROUND1_REPORT.md และ CHANGELOG.md งานรอบถัดไปยังต้องอยู่ในขอบเขตที่ผู้ใช้อนุมัติ

เสนอปัญหา แผนแก้ และเกณฑ์ทดสอบให้ผู้ใช้อนุมัติก่อนเริ่มแก้เกม เมื่อผู้ใช้อนุมัติขอบเขตแล้ว ทำงานในขอบเขตนั้นต่อได้โดยไม่ขอซ้ำ การอนุมัติงาน Arcade ไม่ใช่การอนุมัติ V8 ห้ามอ้างข้อเสนอใน AUDIT_REPORT.md ว่าได้รับอนุมัติแล้ว

## ระบบที่ต้องรักษา

รักษา Phaser, ตัวละครเด็กชาย/เด็กหญิง, การเดิน/กระโดด, เหรียญ/ดาว, Spelling Gate, Monster Escape, Vocabulary Book, การปลดล็อกคำศัพท์, การทบทวน, Parent Dashboard, Mastery รายคำ, Checkpoint, Treasure Chest, Stage Progression และ Continue Game

รักษา Stage 1, Stage 2: Sky Bridge, Stage 3: Stone Cave และ Stage 4: Castle Path รวมทั้งการเปลี่ยนด่านอัตโนมัติ การจำด่านล่าสุด และการซ่อนเหรียญก่อน Checkpoint เมื่อ Continue จาก Checkpoint

ห้ามตีความคำว่า “รักษา” ว่าต้องเก็บบั๊กไว้ เมื่อพบพฤติกรรมขัดกับข้อกำหนด ให้บันทึกหลักฐานและเสนอแก้ภายใต้การอนุมัติ โดยรักษาเจตนาและข้อมูลเดิม

## ข้อกำหนด iPhone/iPad

- รักษาปุ่มตัวอักษรขนาดใหญ่และพื้นที่กดเหมาะกับเด็ก
- คำ 5 ตัวอักษรต้องมีปุ่มครบหนึ่งแถว คำ 6–8 ตัวอักษรแบ่งปุ่มเป็นสองแถว ห้ามย่อปุ่มจนกดยากเพื่อให้ครบแถว
- รักษา `pointerdown` สำหรับปุ่มสะกด และการควบคุมที่ตอบสนองเร็ว
- ป้องกัน Safari toolbar และ safe area บังปุ่ม ตรวจทั้งแนวตั้ง/แนวนอนและขณะ toolbar ขยาย/ย่อ ต้องมองเห็นและกดปุ่มครบ
- ป้องกันเลือกข้อความ เมนูกดค้าง และลากภาพขณะเล่น
- ต้องตรวจการกดเดินและกระโดดพร้อมกันด้วยสองนิ้ว รวม pointercancel/lostpointercapture การลากนิ้วออกจากปุ่ม และกลับจาก background
- CSS viewport จำลองหรือ desktop browser ไม่ทดแทนการทดสอบ Safari บนอุปกรณ์จริง ห้ามประกาศผ่าน iOS จากผลจำลอง

## เสียงและการเรียนรู้

- อ่านคำศัพท์อังกฤษชัดเจน และอ่านชื่ออักษรตามลำดับทีละตัว มีระยะเสียงให้เด็กฟังแยกได้
- ต้องคง A = `ay`, I = `eye`, L = `ell` ห้ามพูด `capital A` หรือเติม `capital` หน้าอักษรใด
- ก่อนเพิ่มคำที่ใช้ U–Z ต้องเพิ่มและทดสอบการออกเสียงอักษรเหล่านี้ ปัจจุบัน mapping และ MP3 ครบ A–Z แล้วในรอบที่ 2 แต่ยังต้องฟังตรวจบน Safari จริงก่อนเพิ่มคำ
- ห้ามแสดงคำเฉลยเต็มก่อนเด็กตอบถูกในกิจกรรมสะกดคำ การแสดงช่องว่าง ภาพ และตัวเลือกตัวอักษรคละยังเป็นส่วนของเกมเดิม
- แยกกิจกรรมทบทวนแบบเลือกคำและหน้าหนังสือคำศัพท์ออกจากกิจกรรมสะกดเมื่อกำหนดกติกาเฉลย
- ตรวจ cold start, voice list ว่าง/มาช้า, การกดเสียงซ้ำ, การเปลี่ยนหน้า, error และ background บน Safari จริง การมี API ไม่ใช่หลักฐานว่าได้ยินเสียงครบ
- เมื่อออกจากกิจกรรม ต้องไม่มีเสียง/timeout/interval ของกิจกรรมเก่าทำงานต่อหรือเปลี่ยนข้อมูลผู้เล่น

## มาตรฐานเสียงที่ผู้ใช้เลือกเพิ่มเติม (2026-12-06)

- ข้อกำหนดล่าสุดที่ส่งต่อหลังส่งมอบรอบที่ 4: ผู้ใช้เลือกให้ **Piper LJSpeech เป็นเสียงหลักทุกคำและทุกตัวอักษร ทั้งออนไลน์และออฟไลน์** ใช้เสียงผู้หญิงสำเนียงอังกฤษอเมริกัน รุ่นโมเดล v1.0.0 (`en_US-ljspeech-high`) เป็น MP3 ในเกม ข้อกำหนดนี้แทนบทบาท “เสียงสำรองออฟไลน์” เดิม และนำมาใช้แล้วในรอบที่ 5
- เลือก MP3 LJSpeech ก่อนเสมอและเตรียมแคชให้ครบรายการที่เกมใช้งาน เสียงระบบใช้สำรองเมื่อไฟล์หลักเล่นไม่ได้เท่านั้น ต้องทดสอบเซฟเดิมที่มี audioSettings.mode=auto ด้วย ไม่ให้ค่าที่บันทึกไว้ทำให้กลับไปเลือกเสียงระบบเป็นหลัก
- สถานะปัจจุบัน: ใช้ LJSpeech-first แล้วในรอบที่ 5; ZIP รอบที่ 4 เก็บพฤติกรรมเก่าไว้ตามประวัติ ผลจริงและข้อจำกัดอยู่ใน ROUND5_REPORT.md
- ผู้ใช้เลือกตัวอย่างใหม่นี้แล้ว ไม่ใช้ Microsoft Zira ตัวอย่างแรก ข้อกำหนดได้รับส่งต่อจากแชท V8 ตามคำสั่งผู้ใช้ ไม่ได้หมายความว่าอนุญาตให้รวมซอร์สเกม V8 หรือแก้พื้นที่ V8
- APPLE ต้องอ่านชื่ออักษรเป็น `ay, pee, pee, ell, ee`; A=/eɪ/ (ay), I=/aɪ/ (eye), L=/ɛl/ (ell), Z=/ziː/ (zee) ห้ามเติม capital
- ข้อความส่งต่อระบุว่าเสียงคำตรงกันอ่านใช้จากชุด V8.2.4 ได้เฉพาะ MP3 และ manifest/hash โดยไม่รวมซอร์สเกมและไม่แก้พื้นที่ V8; ไม่ถือว่าอนุมัติเพิ่มคำศัพท์ 109 คำลง Arcade รายละเอียดแหล่งไฟล์และสถานะที่ยังไม่ได้ตรวจอยู่ใน AUDIO_STANDARD_UPDATE.md
- ต้องยกเลิกเสียงเก่าและป้องกันเสียงซ้อน การเปลี่ยนหน้า/เริ่มรอบใหม่ต้องล้างคิวเสียงด้วย
- รอบที่ 2 เพิ่ม MP3 จาก Piper ที่เลือกแล้ว 41 ไฟล์ พร้อมคิวเสียงแยกอักษรและ pause 350ms หลังเสียงจบ ไม่เพิ่มคำศัพท์ ไม่คัดลอกซอร์สเกม V8; ใช้สำเนาเครื่องมือ vendor/โมเดลที่ต้นทางเดิมแบบอ่านอย่างเดียวเพื่อสร้างเสียงในพื้นที่ Arcade
- audio-controller.js จัดการ cancellation/fallback; audio-manifest.js ระบุตัวไฟล์; การเปลี่ยนเสียงต้องเปลี่ยน cache version และตรวจ hash/จำนวนไฟล์ก่อนส่ง
- เสียงออฟไลน์เดิมพร้อมเมื่อ Cache Storage ครบ41/41; ตั้งแต่รอบ7เพิ่มแคชเกมครบ61/61เพื่อเปิดใหม่ออฟไลน์ตามเงื่อนไขด้านบน ก่อนรอบ7ยังต้องพึ่งCDN
- audioSettings เพิ่มในเซฟเดิมแบบไม่ล้าง progress; อย่าเปลี่ยน schemaVersion/key เพื่อเก็บเพียงค่าตั้งเสียง

## คำศัพท์

- รักษาคำเดิมทั้งหมด: `cat`, `dog`, `fish`, `apple`, `bee`, `car`, `egg`, `hat`, `lion`, `milk`
- เพิ่มคำโดยไม่ซ้ำ ใช้ค่า `word` ตัวพิมพ์เล็กเป็นตัวระบุคงที่ อย่าเปลี่ยนชื่อคำเก่าที่ใช้ใน `unlocked` หรือ `mastery` โดยไม่มี migration ที่ผ่านการทดสอบ
- ตรวจรูป/emoji ความหมาย ประโยค ความเหมาะสมกับเด็ก อักษรทุกตัว ตัวอักษรซ้ำ และ layout 3–8 ตัวอักษร
- รักษาลำดับเดิมและตรวจผลต่อสูตรเลือกคำเมื่อเพิ่มคำ ห้ามลบคำเพื่อทำให้เปอร์เซ็นต์ดูดีขึ้น
- ข้อเสนอคำใหม่ใน VOCABULARY.md ยังไม่ใช่รายการที่อนุมัติให้เพิ่ม

## การบันทึกข้อมูลและสถิติ

- รักษา localStorage key **`englishAdventureV11`** ห้ามเปลี่ยน key หรือล้างข้อมูลเพื่อแก้ compatibility
- ต้องเก็บเหรียญ ดาว ตัวละคร จำนวนคำที่ผ่าน คำที่ปลดล็อก Mastery สถิติทบทวน/ประตู/Monster Checkpoint หีบ และด่านของผู้เล่นเดิมเมื่ออัปเดต
- ก่อนเปลี่ยน schema ให้สร้าง fixture ของเซฟเดิม ทดสอบการโหลดและบันทึกกลับ เก็บข้อมูลที่ไม่รู้จักอย่างปลอดภัย และออกแบบ migration/backup ที่ไม่ทำลายต้นฉบับ
- อย่านำเซฟจริงมาทดสอบ reset/กรณีเสียหาย ใช้ fixture และ origin ทดสอบแยกจากเกมจริง
- การโหลด JSON ไม่สำเร็จหรือ storage เขียนไม่ได้ต้องไม่เงียบจนทำให้ผู้ใช้เข้าใจว่าบันทึกแล้ว ตรวจชนิดข้อมูลและจัดการ error ตามแผนที่อนุมัติ
- ตรวจจำนวนครั้งตอบถูก/ผิดให้สอดคล้องกับ Dashboard; ตอบหนึ่งข้อให้นับหนึ่งครั้ง; บันทึกความหมายของ “accuracy” ก่อนเปลี่ยนสูตร
- แยกจำนวนคำที่ผ่านสะสม (`words`) กับจำนวนคำไม่ซ้ำที่ปลดล็อก ห้ามใช้แทนกัน
- ให้รางวัล/การเก็บของอย่างถูกต้องเมื่อ Continue/reload/กลับบ้าน ป้องกันการได้รางวัลซ้ำโดยไม่ตั้งใจ และรักษาการซ่อนเหรียญก่อน Checkpoint
- localStorage ผูกกับ origin; การเปลี่ยนโดเมน/โปรโตคอล/พอร์ตไม่ใช่ migration อัตโนมัติ ไม่รับประกันข้อมูลหลังผู้ใช้ล้าง browser storage

## วิธีทำงานและส่งมอบ

1. อ่าน PROJECT_CONTEXT.md, AUDIT_REPORT.md, TEST_PLAN.md, VOCABULARY.md และ CHANGELOG.md
2. ระบุ commit และขอบเขตที่จะเปลี่ยน ทำ diff เล็กที่ตรวจทานได้ รักษาพฤติกรรมที่ไม่ได้ขอเปลี่ยน
3. ทดสอบตามผลกระทบจริง โดยเฉพาะเสียง การสัมผัส สถิติ เซฟ และ Stage 1–4
4. ตรวจ local Phaser และ asset path ตัวพิมพ์เล็ก/ใหญ่ ไม่ให้การเปลี่ยนชื่อไฟล์ทำให้ GitHub Pages โหลดภาพไม่ได้ ตรวจ cache version ของ HTML/CSS/JS เมื่อ release
5. อัปเดตเอกสารและ changelog จากสิ่งที่ทำจริง ห้ามแต่ง release history หรือรายงานว่าปัญหาถูกแก้แล้วทั้งที่เป็นเพียงข้อเสนอ
6. สื่อสารภาษาไทย แยก **อ่านโค้ด**, **รันจำลอง**, **ทดสอบ browser จริง**, และ **ยังไม่ทดสอบ** ระบุ device/OS/browser/commit และข้อจำกัด
7. ก่อนส่งมอบตรวจ git diff/status และระบุไฟล์ที่เปลี่ยน การ push/merge/deploy ต้องอยู่ในขอบเขตที่ผู้ใช้อนุญาต

เอกสารนี้ต้องอยู่ที่ root ของ checkout Arcade เพื่อให้ใช้กับงานครั้งถัดไป สำเนาปัจจุบันอยู่ที่ workspace root และ outputs; outputs/round1–round7 และ ZIP ที่ส่งแล้วเก็บภาพสถานะของแต่ละรอบ ไม่แก้ย้อนหลังเมื่อรับข้อกำหนดใหม่ หากย้าย checkout ให้นำเอกสารทั้งชุดไปด้วย ชุด ZIP รับช่วง V11.5.3 เดิมเป็นหลักฐานประวัติ ไม่ใช่สถานะการอนุมัติล่าสุด

### ชุดส่งมอบรอบ12

ZIP outputs/English-Adventure-Arcade-Round12-Review.zip: 8,557,432bytes, SHA256 2100125698c184951a47cb8a2bebb73e788a63ce1574207298cfa467cb7866a3; ตรวจ179/179entriesตรงsnapshot. Source158ไฟล์ที่work/arcade-r12และoutputs/round12/arcade; เทียบรอบ11มี29ไฟล์ต่างรวมเอกสารและtests. ห้ามเขียนsnapshot/ZIPย้อนหลัง. หลักฐานแพ็ก outputs/ROUND12_PACKAGE_VERIFICATION.json; ภาพoutputs/Round12-Secret-Path.jpg. ไม่มีpush/deploy. รอบ11ZIPเดิมhash74d1c7f96ed3d338588694c9ee34b7feb94dac5213dff6c6f30d596b653ec153คงเดิม. เซิร์ฟเวอร์ทดสอบ8779หยุดแล้ว; แท็บR12ปิดแล้ว คืนviewport. เสียงคำเต็มรอบ11และความเหมาะสมของทางลับยังรอเจ้าของ/เด็กลองจริง.
