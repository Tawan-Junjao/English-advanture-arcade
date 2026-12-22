# VOCABULARY — English Adventure Arcade V11.5.3

## อนุมัติเผยแพร่รอบ 17 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy บอลลูนล่าดาวรอบ 17 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r17-4fe66036e75bf9d8 เก็บรอบ 16 ที่สาขา archive/arcade-before-round17-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND17.md) · [ผลทดสอบในเครื่อง](ROUND17_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 17 · บอลลูนล่าดาว · 22 ธันวาคม 2026

บอลลูนใช้ WORDS เดิม 10 คำ ได้แก่ CAT, DOG, FISH, APPLE, BEE, CAR, EGG, HAT, LION และ MILK ไม่มีคำใหม่ เมื่อจบคำเลื่อนไปคำถัดไปตามลำดับในฉากเดียวกัน การออกกลางคำจะไม่เลื่อนคำ

อักษรสองตัวเลือกต้องต่างกัน ให้ฟังชื่ออักษรทีละตัวผ่าน spell() ขอฟังเสียงคำเต็มได้ แต่แสดงตัวสะกดทั้งคำเมื่อเก็บดาวครบแล้วเท่านั้น ใช้ MP3 ช้า LJSpeech เดิมก่อนเสียงระบบ ทั้งออนไลน์และออฟไลน์ กิจกรรมนี้ไม่ปลดล็อกคำหรือเปลี่ยน Mastery

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 17](ROUND17_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 16 · 22 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy สวนผีเสื้อจับคู่รอบ 16 แล้ว ข้อความที่ระบุว่ายังไม่เผยแพร่ในบันทึกชุดตรวจด้านล่างเป็นประวัติก่อนอนุมัติ ใช้เกมตรงกับชุดที่ตรวจ รุ่น 1153-r16-2cd909a0a28ce190 เก็บรอบ 15 ที่สาขา archive/arcade-before-round16-20261222 คง URL เดิมและเซฟ englishAdventureV11 แบบ schemaVersion 1

[เปิดเกมที่ลิงก์เดิม](https://tawan-junjao.github.io/English-advanture-arcade/) · [รายละเอียดรุ่นและการย้อนกลับ](DEPLOYMENT_ROUND16.md) · [ผลทดสอบในเครื่อง](ROUND16_REPORT.md)

ยังไม่ได้ทดสอบบน Safari ใน iPhone หรือ iPad จริง ผลทดสอบในเครื่องแยกจากผลตรวจหลังเผยแพร่

---

## รอบ 16 · สวนผีเสื้อจับคู่ · 22 ธันวาคม 2026

ใช้คำเดิมจาก WORDS เท่านั้น ตามลำดับ CAT, DOG, FISH, APPLE, BEE, CAR, EGG, HAT, LION และ MILK กระดานละ 2 หรือ 3 คำ แต่ละคำมี 2 ภาพ ตำแหน่งสับใหม่ทุกกระดาน แตะฟังเสียงคำเต็มได้ตั้งแต่เริ่ม เห็นคำเขียนหลังจับคู่สำเร็จ คู่ที่ยังไม่ถูกจะไม่มีคำเขียนแม้กดใบ้ ใช้ MP3 LJSpeech ช้าเดิม ไม่เพิ่มคำซ้ำหรือเปลี่ยนการออกเสียง A–Z

ชุดนี้ยังไม่ push หรือ deploy ดู [ผลตรวจรอบ 16](ROUND16_REPORT.md) สำหรับผลในเครื่องและข้อจำกัด

---

## อนุมัติเผยแพร่รอบ 15 — 10 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ15 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ15ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ15 SHA-256 d0edfb54b354f39ae0dcca4c80ef498dfe50412429d28219b7ca4afefddee352; BUILD1153-r15/release1153-r15-ad2443a2d4b859da/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; เก็บสาขา archive/arcade-before-round15-20261210 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. รถไฟอยู่ในหน่วยความจำเท่านั้น ไม่เขียนsave/ledger/mastery/review/coins/stars/unlocked.

ผลlocalhost401/401 รถไฟ/Continue4fixture ปุ่มเดินกระโดด/เมฆ4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## รอบที่ 15 — รถไฟคำศัพท์ในสวน

ไม่มีคำใหม่ ใช้cat,dog,fish,apple,bee,car,egg,hat,lion,milkเดิมครบ10คำในรถไฟ. ชุดละ3คำไม่ซ้ำ หมุนตามรอบผจญภัยและชุดในsession. คำเขียนปรากฏหลังถูก; ไม่เปลี่ยนลำดับWORDS/unlocked/mastery. เสียงLJSpeechช้า41ไฟล์/A–Z/gapเดิมทุกbyte.

BUILD1153-r15/release1153-r15-ad2443a2d4b859da. **ยังไม่push/deployรอบ15**. Productionรอบ14 c5b3ccbf5377a1bf605bab011f0a7ecd24be481a ยังเดิม; ข้อความอนุมัติเผยแพร่ด้านล่างเป็นของรอบก่อน. ผลและข้อจำกัดดู ROUND15_REPORT.md.

## อนุมัติเผยแพร่รอบ 14 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ14 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ14ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ14 SHA-256 af29685a827587e4c989929927ef23f9031090abe2d20adb0664273cee3ee7bf; BUILD1153-r14/release1153-r14-c3912b659ed30d3b/runtime64ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน mainก่อนเผยแพร่=93cee661ed46bd3ac95da3eb8aa20571c049fae9; เก็บสาขา archive/arcade-before-round14-20261209 และZIPเดิมทั้งหมด. คงURL https://tawan-junjao.github.io/English-advanture-arcade/ และkey englishAdventureV11/schemaVersion1/save-store.jsเดิม. ไม่ resetเซฟ/cache หรือforceactivateworker ไม่เปลี่ยนorigin/path ไม่แตะV8. Flagsดอกไม้ในledgerเดิมรักษาunknownfields/mastery/audioSettings/cursor.

ผลlocalhost380/380 เมฆ/ดอกไม้/ภารกิจเดิม4ด่าน hash64/เสียง41 และcoldofflineผ่าน ต้องแยกจากผลเว็บจริงหลังเผยแพร่. Safari/iPhone/iPadจริง นิ้วจริง toolbar AirplaneMode app/OSrestartและเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่แยก.

## สถานะล่าสุด — รอบ14 สำหรับตรวจ 9 ธันวาคม 2026

รอบ14ไม่มีคำศัพท์หรือเสียงใหม่. คง10คำเดิม+A–Z+5วลีและMP3ช้ารอบ11ทั้งหมด41ไฟล์ตรงbyte. ดอกไม้เป็นภาพสะสม ไม่ใช่ข้อสอบภาษาและไม่รวมMastery/Accuracy. การฟัง/สะกด/ปลดล็อกคำใช้ระบบเดิม.

BUILD1153-r14/release1153-r14-c3912b659ed30d3b; ฐานproduction13 main93cee661ed46bd3ac95da3eb8aa20571c049fae9. **รอบ14ยังไม่push/deploy**. ข้อความรอบก่อนด้านล่างเป็นประวัติ.

## อนุมัติเผยแพร่รอบ 13 รวมรอบ 11–12 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ 13 รวมรอบ 11–12 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ 11–13 ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ 13 SHA-256 98566da9bb1bf0656578602b27b7bbbaa180f66653bd79d5e5c1baf43f9cfaef; BUILD 1153-r13 / release 1153-r13-4136923af72a6fbb / 64 ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน main ก่อนเผยแพร่=146a630820543093b2cb4af6295c57cc27f1d313; เก็บสาขา archive/arcade-before-round13-20261209 และ ZIP เดิมทั้งหมด. คง URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. save-store.js เดิม, unknown fields, mastery, audioSettings, cursor และ reward ledger คงอยู่. ไม่ reset เซฟ/cache, force activate worker หรือเปลี่ยน origin/path; ไม่แตะ V8.

ชุดนี้รวมเสียงคำเต็มช้ารอบ 11 ทางลับ/ปริศนารอบ 12 และช่วยเพื่อน/สวนรอบ 13. ผล localhost 354/354 และผลตรวจเว็บจริงต้องแยกกัน. Safari/iPhone/iPad จริง นิ้วจริง Airplane Mode app/OS restart และเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่สำหรับผลจริงและวิธีย้อนรุ่น.

## คำภารกิจช่วยเพื่อนรอบ13

รายการคำเดิม10คำไม่เพิ่มหรือลบ. Poolด่าน1=milk/hat/apple; ด่าน2=car/egg/dog; ด่าน3=fish/lion/hat; ด่าน4=apple/bee/cat. เลือก2คำไม่ซ้ำตามrun. ตัวลวงมาจากWORDSเดิม. ชื่อเพื่อนcat/dog/lion/beeใช้MP3เดิม. ไม่แสดงคำเต็มก่อนเก็บถูก; กิจกรรมนี้ไม่เปลี่ยนunlocked/masteryหรือสถิติทบทวน.

## คำในปริศนาทางลับรอบ12

ไม่เพิ่มหรือลบคำศัพท์; รายการเดิม10คำคงครบ. Stage1: cat; Stage2: bee, car; Stage3: fish, lion; Stage4: apple, egg, milk. ตัวลวงสุ่มจากคำอื่นในWORDSเดิม ไม่ซ้ำกันในข้อ. แสดงเฉพาะรูปก่อนตอบถูก ช่วยใบ้ได้โดยไม่แสดงคำเขียน ไม่เปลี่ยนmasteryหรือunlockedจากกิจกรรมนี้. ใช้เสียงคำเต็มช้ารอบ11เดิม ส่วนA–Z/ช่องว่างสะกดยังคงเดิม.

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

## รอบ10

คง10คำและลำดับเดิมทั้งหมด ไม่มีคำใหม่หรือเสียงใหม่. เปลี่ยนเฉพาะการทบทวนเป็นชุด2–3คำที่ปลดล็อกและไม่ซ้ำภายในชุด. ข้อสะกดGate/Monsterยังไม่แสดงคำเฉลยก่อนตอบถูก. เสียงLJSpeechช้า41ไฟล์ตรงรอบ9.

## ชุดเผยแพร่รอบ8 — อนุมัติ 8 ธันวาคม 2026

เจ้าของอนุมัติ push และ deploy รอบ8 ในแชท Arcade โดยเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำสั่งนี้แทนข้อความห้ามเผยแพร่รอบ8ในประวัติด้านล่าง. ใช้ runtime จาก ZIP English-Adventure-Arcade-Round8-Review.zip (SHA-256 ebdf88dc8f604faf98d9e3d498ad3081b6d293ab36f53ce96ff91bacdcd5bbf4) ตรง byte ทุกไฟล์; BUILD1153-r8p1 / release1153-r8p1-b7d3dac3d8a87515.

ฐานก่อนเผยแพร่ main e0ffca0766424dcbbc18bdc0ddca25568530ab83 เก็บที่ archive/arcade-before-round8-20261208 และ ZIPรอบ7p1เดิม; รักษา URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. ไม่ล้าง cache/เซฟ ไม่ force reload/skipWaiting ไม่แก้V8. ชุดเผยแพร่ต่างจากชุดตรวจเฉพาะเอกสารสถานะอนุมัติและ DEPLOYMENT_ROUND8.md.

Node263/263, Windowsเสียง41/แคช61/PointerEventจำลอง4ด่าน/เปิดใหม่เมื่อหยุดlocalhost ผ่านในชุดตรวจ. ผลหลังเผยแพร่ต้องตรวจแยก; ยังไม่ทดสอบSafari/iPhone/iPadจริง สองนิ้วจริง toolbar Airplane Mode หรือrestartแอป/OS ดู SAFARI_DEVICE_CHECKLIST.md.

## รอบที่ 8 พร้อมส่งตรวจ — 8 ธันวาคม 2026

ผู้ใช้อนุมัติทำรอบ8ต่อ รวม MIME ของรอบ7p1 ตรวจเสียง ออฟไลน์ และเดินพร้อมกระโดด รักษาเซฟเดิม **ยังไม่ push หรือ deploy รอบ8**. ชุดนี้ BUILD=1153-r8p1, release=1153-r8p1-b7d3dac3d8a87515; production ยังเป็น main e0ffca0766424dcbbc18bdc0ddca25568530ab83 / 1153-r7p1 ตรวจ remote แบบอ่านอย่างเดียววันที่ 8 ธันวาคม 2026.

ผ่าน Node 263/263 และตรวจบน Windows ด้วยเสียง/แคช/Phaser จริง: เสียง41/41ทั้งออนไลน์และปิด fetch เสียง, hashแคช61/61, PointerEvent จำลองทั้ง4ด่าน, เปิดแท็บใหม่/Continue/reloadหลังหยุดเซิร์ฟเวอร์จริง และ rawเซฟfixtureคงเดิม. **ยังไม่ผ่านการทดสอบ Safari/iPhone/iPad เครื่องจริง** ดู ROUND8_REPORT.md และ SAFARI_DEVICE_CHECKLIST.md.

รอบ7เผยแพร่แล้วผ่าน PR#1/#2; การแก้ MIME รับ audio/mpeg หรือ audio/mp3 แบบตรงค่าและยังตรวจ SHA-256 ถูกนำมารวมในรอบ8แล้ว ไม่ขยาย scope ไม่ล้าง cache/localStorage. ข้อความสถานะของรอบก่อนด้านล่างเป็นประวัติ ณ ตอนนั้น.

คำเดิมยังมี10คำตามลำดับเดิม ไม่มีคำใหม่ ไฟล์ MP3 ทั้ง41รวม A–Z ตรง byte production รอบ7p1; Windows ตรวจ decoder/เล่นจบทุกไฟล์ ไม่ใช่ผลประเมินความชัดโดยมนุษย์. APPLE บน browser เรียง A–P–P–L–E โดยช่องว่างหลัง ended 358.8–364.1ms; A=ay, I=eye, L=ell, Z=zee คงเดิม.

## อัปเดตการเผยแพร่รอบ 7 — 7 ธันวาคม 2026

เจ้าของอนุมัติ push/merge/deploy เฉพาะรอบ 7 แล้ว และยืนยันให้ทำต่อวันที่ 7 ธันวาคม 2026 ข้อความห้ามเผยแพร่ในรายงานรอบก่อนด้านล่างเป็นประวัติ ส่วนรอบ 8 ยังไม่อนุมัติเผยแพร่ ห้ามนำมารวมกับชุดนี้

PR #1 เผยแพร่ snapshot รอบ 7 ที่ commit 78cac858ad8415b532e24c3693d587367cc13f2b แล้ว แต่ตรวจเว็บจริงพบ GitHub Pages ส่ง MP3 เป็น audio/mp3 ขณะที่ worker เดิมรับเฉพาะ audio/mpeg ทำให้แคชเกมไม่ครบ ชุดแก้การเผยแพร่นี้ใช้ BUILD=1153-r7p1 / release=1153-r7p1-c3f0eba4ff772b83 รับสอง MIME นี้เฉพาะ MP3 พร้อมตรวจ SHA-256 ทุกไฟล์เหมือนเดิม ไม่รับ MIME ปลอมหรือ byte เสีย

ผ่าน Node tests 234/234 รวมกรณี header ของ Pages จริง, พารามิเตอร์/ตัวพิมพ์ใหญ่, offline และ range; เป็น API simulation ในเครื่อง ไม่ใช่ Safari/iPhone/iPad จริง ต้องตรวจผลเว็บหลัง deploy แยกต่างหาก ขณะจัดชุดนี้ยังไม่อ้างผลหลังเผยแพร่ patch

main.js, save-store.js, audio-controller.js, audio-manifest.js, CSS, Phaser, PNG10 และ MP3 41 ไฟล์ตรง byte รอบ 7 เดิม ไม่มีการเปลี่ยนเกม/ด่าน/เซฟ ใช้ englishAdventureV11/schemaVersion1 และ origin/path เดิม ห้ามล้างข้อมูลเว็บไซต์เพื่อรับอัปเดต เก็บรุ่นก่อนที่ archive/arcade-before-round7-20261206 และชุดรอบ7แรกที่ release/arcade-round7 พร้อม ZIP เดิม

กติกาถาวร: ทดสอบ Content-Type จากโฮสต์จริงด้วย โดยอนุญาต audio/mpeg หรือ audio/mp3 แบบตรงค่า หลังตัดพารามิเตอร์และปรับตัวพิมพ์เล็ก เงื่อนไข MIME ไม่แทน hash; เปลี่ยน runtime/template ต้อง rebuild worker/manifest และอัปเดต BUILD/query ให้ครบ ยังคง scope เฉพาะ Arcade ไม่มี skipWaiting/cache deletion/localStorage reset ดู DEPLOYMENT_ROUND7.md


## รอบที่ 7 — คำและเสียงคงเดิม

ไม่มีการเพิ่ม/ลบ/เปลี่ยนลำดับคำหรือแทนMP3 รอบ7เก็บไฟล์เสียงช้ารอบ6ครบ41ไว้ในแคชเกมรวม61ไฟล์ เพื่อให้เปิดใหม่แล้วใช้MP3เดิมออฟไลน์ได้ ทดสอบhashทุกไฟล์ตรงรอบ6และbrowserdecode41 คงชื่ออักษร/ระยะ350ms/MP3-first/เสียงระบบสำรองเดิม ยังไม่ฟังตรวจบนSafariจริง

ส่วนรอบก่อนด้านล่างเป็นประวัติ

## ชุดเสียงปัจจุบันตั้งแต่รอบที่ 6

ใช้ LJSpeech จังหวะช้าที่อนุมัติครบคำเดิมทั้ง 10, A–Z และวลีกิจกรรม 5 รวม 41 MP3 ทุกคำ/อักษรตรง hash ชุด V8.2.5; วลี great job/try again ตรงต้นทาง อีก 3 วลีสร้างใน Arcade ไม่เพิ่ม/เปลี่ยน WORDS หรือข้อมูล mastery/unlocked

5 ตัวอย่างที่ Arcade ใช้ A/I/L/CAT/APPLE คง byte ต้นฉบับ ชื่ออักษรเดิม A=ay I=eye L=ell Z=zee ไม่มี capital; คิวพัก 350ms หลังจบเสียง มาตรฐาน12–30%ต้นทางเทียบ V8.2.4 ไม่ใช่ Arcade รอบ 5 (M/FISH สั้นกว่าของ Arcade เดิม)

Browser เล่นครบ 10 คำ/A–Z/5 วลีทั้งออนไลน์และตัด loader จำลองโดย MP3 เป็นหลัก ระบบสำรองเมื่อ MP3 เล่นไม่ได้ ยังต้องฟังตรวจบน Safari จริงก่อนขยายคำ U–Z รายการเสนอเพิ่มด้านล่างยังไม่ได้รับอนุมัติ

ส่วนรอบก่อนด้านล่างเป็นประวัติ

ฐาน: main.js:39–40 ที่ commit `f98e2d8d7b36a6920cde805f128e75395557134f` ตรวจวันที่ 2026-12-06 ยังไม่มีการเพิ่มหรือแก้คำ

## เสียงหลักตั้งแต่รอบที่ 5

ใช้ MP3 LJSpeech เดิมเป็นเสียงหลักทั้งออนไลน์และออฟไลน์ ทุกคำเดิม 10 คำและ A–Z ครบ 26 ตัว (รวมวลีกิจกรรม 5 รวม 41 ไฟล์) เสียงระบบสำรองเฉพาะ MP3 เล่นไม่ได้ ไม่เพิ่มคำศัพท์หรือแทนไฟล์เสียงในรอบนี้ A=ay, I=eye, L=ell, Z=zee ห้ามเติม capital; คิวรอเสียงจบแล้วพัก 350ms รวม P ซ้ำใน APPLE ผ่านการทดสอบอัตโนมัติ/browser events แต่ยังไม่ฟังตรวจ Safari จริง

## ข้อกำหนดการเล่นซ้ำตั้งแต่รอบที่ 3

ไม่เพิ่ม/ลบ/เปลี่ยนลำดับคำหรือเสียง การเริ่มผจญภัยรอบใหม่เก็บ words, unlocked, mastery และสถิติเรียนรู้เดิม ผ่าน Gate ได้รางวัลและ Mastery ตามสูตรเดิมหนึ่งครั้งต่อรอบผจญภัย เลือกคำจาก words สะสมเดิม จึงไม่บังคับเริ่ม CAT ใหม่ทุก replay Review ยังคงกติกาเดิม ส่วนลำดับ Monster ปรับในรอบ4ตามส่วนด้านล่าง



## ลำดับคำ Monster ในรอบที่ 4

รักษา WORDS เดิม10คำ/ประโยค/IDs/เสียงทั้งหมด ไม่เพิ่มคำใหม่ คิวเริ่มจากmonsterNextWordที่บันทึกหลังชนะ ถ้าเซฟเก่าไม่มีหรือไม่รู้จักID ใช้words %10เป็นจุดเริ่มตามแนวเดิมครั้งแรก คิวเดินทีละคำและวนเมื่อถึงท้าย ไม่ใช้wordsที่เพิ่มหลังชนะมาคำนวณคิวใหม่ทุกข้อ จึงไม่ข้ามคำ ส่วนGateยังเลือกจากwordsสะสมเดิม



## รายการปัจจุบันทั้งหมด

ลำดับในตารางตรงกับ WORDS และต้องรักษาคำเดิมทั้งหมด รวมทั้ง ID ตัวพิมพ์เล็กในเซฟ

| ลำดับ | word / ID | ภาพ | อักษร | ประโยคเดิม | หมายเหตุทดสอบ |
|---|---|---|---|---|---|
| 1 | cat | 🐱 | 3 | I see a cat. | C-A-T |
| 2 | dog | 🐶 | 3 | The dog can run. | D-O-G |
| 3 | fish | 🐟 | 4 | The fish can swim. | มี I = eye |
| 4 | apple | 🍎 | 5 | I eat an apple. | P สองปุ่ม; 5 ปุ่มต้องอยู่แถวเดียว |
| 5 | bee | 🐝 | 3 | The bee can fly. | E สองปุ่ม |
| 6 | car | 🚗 | 3 | The car is red. | C-A-R |
| 7 | egg | 🥚 | 3 | This is an egg. | G สองปุ่ม |
| 8 | hat | 🎩 | 3 | I have a hat. | H-A-T |
| 9 | lion | 🦁 | 4 | The lion is big. | มี L = ell และ I = eye |
| 10 | milk | 🥛 | 4 | I drink milk. | M-I-L-K |

รันตรวจจริง: 10/10 IDs ไม่ซ้ำ ไม่มีตัวอักษรที่ขาด mapping ในคำปัจจุบัน ความยาวสูงสุด 5 จึงยังไม่มีคำจริงในเกมสำหรับทดสอบ layout 6–8 ตัวอักษร ตัวอักษรทั้งหมดที่ใช้จริงคือ A B C D E F G H I K L M N O P R S T

## ตารางเสียงปัจจุบัน A–Z

รอบที่ 2 มี MP3 แยกทุกอักษรและ mapping ครบ26ตัว ใช้คิวรอเสียงจบ+พัก350ms ไม่มี capital ระบุ IPA/ไฟล์/hash ใน audio/manifest.json

### A–T

| ตัวอักษร | ข้อความส่งเข้า TTS | ตัวอักษร | ข้อความส่งเข้า TTS |
|---|---|---|---|
| A | ay | K | kay |
| B | bee | L | ell |
| C | see | M | em |
| D | dee | N | en |
| E | ee | O | oh |
| F | eff | P | pee |
| G | gee | Q | cue |
| H | aitch | R | are |
| I | eye | S | ess |
| J | jay | T | tee |

ตรวจชุดทดสอบ `spell('AIL')` ได้สาม utterance แยก: ay → eye → ell และเว้น350msหลังจบแต่ละเสียง ไม่มี capital ยังไม่ยืนยันการฟังบน Safari จริง

`spell()` ปัจจุบันเป็นคิวแยกเสียงทีละตัว ทั้งWeb SpeechและPiperMP3 การเรียกเสียงใหม่/เปลี่ยนหน้า/hiddenยกเลิกคิวเก่า ไม่มีการเพิ่มเสียงอักษรอัตโนมัติขณะกดคำตอบ ยังคงใช้ปุ่มฟังสะกด

## U–Z ที่เพิ่มในรอบที่ 2

U V W X Y Z มี mapping และMP3แล้วตามตารางด้านล่าง คำตัวอย่างยังเป็นข้อเสนอ ไม่เพิ่มลงWORDSในรอบนี้ ต้องฟังตรวจSafariจริงก่อนขยายคำศัพท์

| ตัว | ชื่ออักษรที่ใช้ | คำตัวอย่างสำหรับพิจารณา | ข้อควรตรวจ |
|---|---|---|---|
| U | you | sun | ไม่ให้กลายเป็นเสียงสระในคำ |
| V | vee | van | ฟังแยกจาก B ชัดเจน |
| W | double you | cow | ชื่อมีหลายพยางค์ ต้องเว้นจังหวะพอ |
| X | ex | fox | ต้องเป็นชื่ออักษร ไม่อ่านแบบ phonics |
| Y | why | toy | ไม่เปลี่ยนเป็นเสียงในคำ |
| Z | zee | zebra | ใช้ zee ตามสำเนียงอเมริกันที่ผู้ใช้เลือก; ตรวจฟังบนเครื่องจริง |

ตารางนี้คือ mappingปัจจุบัน แต่ไม่ใช่ผลฟังโดยมนุษย์ และไม่ใช่การอนุมัติคำใหม่ ทุกคำตัวอย่างไม่ซ้ำกับ10คำเดิม

ตัวอย่าง fixture ความยาวที่อาจใช้หลังอนุมัติ: `banana` (6), `rainbow` (7; มี W), `elephant` (8) เพื่อทดสอบสองแถวและตัวอักษรซ้ำ ยังไม่ใส่เข้า WORDS

## กติกาขยายชุดคำ

1. รักษา 10 คำเดิม ประโยคและ IDs อย่าลบ/เปลี่ยนชื่อเพื่อเริ่มชุดใหม่
2. normalize ด้วย trim/lowercase และตรวจ uniqueness ของ ID รวมคำเดิมและคำใหม่
3. ตรวจ `/^[a-z]+$/`, จำนวนอักษร, mapping ครบ และภาพ/ประโยคเหมาะกับเด็กอนุบาล
4. อัปเดตเสียงครบ A–Z ก่อนคำใหม่ ทดสอบ A/I/L, W และ Z กับเสียงอังกฤษที่มีจริงบน iPhone/iPad
5. ทดสอบปุ่มซ้ำแยก instance เช่น P/P, E/E; แต่ละปุ่มใช้ได้ครั้งเดียวในหนึ่งคำ
6. ตรวจ Gate และ Monster ไม่แสดงคำเต็มเฉลยก่อนสำเร็จ; Book/Review มีหน้าที่ต่างกัน
7. ตรวจสูตรเลือกคำ: WORDS.length ใหม่มีผลต่อ modulo แม้ไม่เปลี่ยน IDs เซฟ ต้องกำหนดการกระจายคำและตรวจไม่ข้ามบางคำเรื้อรัง
8. ทดสอบเซฟที่ปลดล็อกครบ 10 คำเก่าก่อนเพิ่ม N คำ: unlocked/mastery เดิมยังอยู่ Book แสดง 10/(10+N) และคำใหม่ล็อกตามเดิม เปอร์เซ็นต์ลดลงได้ตามจำนวนคำทั้งหมด ไม่ใช่ข้อมูลหาย

## ความหมายการเรียนรู้ปัจจุบัน

- เปิดคำจาก Gate/Monster เท่านั้น ไม่ปลดล็อกจากการเปิด Book
- ผ่าน Gate/Monster เพิ่ม Mastery 15, review ถูก +10/ผิด -4, จำกัด 0–100
- ไม่มี spaced repetition ตามวัน ไม่มีระดับ difficulty หรือเงื่อนไข mastery ต่อ stage
- Parent Dashboard เรียง5คำmasteryต่ำสุด; review counters แก้ให้นับถูกต้องในรอบ1แล้ว รอบ4แยกAccuracyเฉพาะReviewและแสดงMonster rate/Gate countsต่างหาก
- ตั้งแต่รอบ4 เซฟใหม่เล่นMonster6คำเป็น `cat → dog → fish → apple → bee → car`; ชุดถัดไป `egg → hat → lion → milk → cat → dog` คิวคงที่ต่อชุด Retryคำเดิม ชนะบันทึกmonsterNextWordเพื่อเล่นต่อหลังreload ลำดับเดิมก่อนรอบ4คือ cat/fish/bee/egg/lion/cat ซึ่งแก้แล้ว


## มาตรฐานเสียงที่ผู้ใช้เลือกหลังรับช่วง (2026-12-06)

ใช้ Piper `en_US-ljspeech-high` รุ่นโมเดล v1.0.0 เสียงผู้หญิงอังกฤษอเมริกัน สร้าง MP3 ฝังในรอบที่ 2 และเลื่อนเป็นเสียงหลักทั้งออนไลน์/ออฟไลน์ในรอบที่ 5 แล้ว ไม่ใช้ Microsoft Zira ตัวอย่างแรกสำหรับไฟล์MP3 คง A=ay, I=eye, L=ell และ APPLE=ay, pee, pee, ell, ee ต้องยกเลิกเสียงเก่าและไม่ให้เสียงซ้อน รอบที่2สร้างเสียง41ไฟล์และเติมmappingA–Zโดยไม่เพิ่มคำ; ต้องตรวจ A–Z/ช่องไฟเสียงบนSafariจริงก่อนเพิ่มคำใหม่
