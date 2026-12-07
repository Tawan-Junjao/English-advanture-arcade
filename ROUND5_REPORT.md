# ผลงานรอบที่ 5 — English Adventure Arcade

6 ธันวาคม 2026 (Asia/Bangkok) • V11.5.3 + รอบ 1–5 ในเครื่อง • ยังไม่ commit/push/deploy/merge

**LJSpeech เป็นเสียงหลักแล้ว** สำหรับคำเดิมทั้งหมด 10 คำ, A–Z 26 ตัว และวลีกิจกรรม 5 วลี รวม MP3 เดิม 41 ไฟล์ ใช้ Piper en_US-ljspeech-high v1.0.0 ที่ผู้ใช้เลือก ไม่เพิ่มคำศัพท์ ไม่แก้/คัดลอกโค้ดเกม V8

GitHub main ที่ตรวจซ้ำยังเป็น f98e2d8d7b36a6920cde805f128e75395557134f ชุด ZIP นี้รวมรอบก่อนทั้งหมด Build ยัง 11.5.3 และ query CSS/JS เป็น 1153-r5

## สิ่งที่เปลี่ยน

| ส่วน | พฤติกรรมรอบที่ 5 |
|---|---|
| เสียงหลัก | ลอง LJSpeech MP3 ก่อนทุกครั้ง ทั้งออนไลน์และออฟไลน์ รวมเซฟ auto/piper เดิม |
| เสียงสำรอง | เรียกเสียงระบบเมื่อ MP3 โหลด/ถอดรหัส/เล่นไม่ได้เท่านั้น ไม่วนสลับซ้ำ ถ้าออฟไลน์เลือกเฉพาะเสียงติดตั้งในเครื่อง |
| การสะกด | รอแต่ละเสียงจบแล้วพัก 350ms ก่อนตัวถัดไป คงชื่อ A=ay, I=eye, L=ell, Z=zee และ P/P ใน APPLE ไม่เติม capital |
| การยกเลิก | คำขอใหม่/เปลี่ยนหน้า/พักเกมหยุดเสียงเก่า งานโหลดที่กลับมาทีหลังไม่เริ่ม MP3 หรือ fallback |
| HTMLAudio | อ่านไฟล์/แคชเดียวกับ Web Audio ใช้ blob ได้เมื่อไม่มี Web Audio รวมตัวเล่นที่สร้างใหม่ |
| Settings | แสดง LJSpeech เป็นเสียงหลักตายตัว ปรับเสียงระบบสำรองและความเร็วได้ มีข้อความเมื่อกำลังใช้เสียงสำรอง |

## การรักษาเซฟและแคชเดิม

save-store.js ไม่เปลี่ยน ยังใช้ englishAdventureV11 / schemaVersion=1 และ backup/protected mode เดิม ไม่เขียนเซฟเพียงเพื่อเปลี่ยนลำดับเสียงตอนเปิดเกม audioSettings.mode=auto/piper ไม่มีผลให้เสียงระบบแซง MP3 อีกต่อไป

เมื่อผู้เล่นเปลี่ยนการตั้งค่า จะบันทึก mode=piper-first พร้อมเก็บความเร็ว ชื่อเสียงสำรอง และ unknown fields ใน audioSettings เดิม ข้อมูลเหรียญ/ดาว/คำศัพท์/Mastery/สถิติ/ด่าน/checkpoint/adventure ledger/monsterNextWord คงอยู่ หากเขียนไม่ได้ยังแสดงข้อผิดพลาดและคง raw บน disk ตามระบบเดิม

ไฟล์ MP3 และ manifest ไม่เปลี่ยน จึงใช้ Cache Storage ชื่อเดิม englishAdventureV11-audio-piper-ljspeech-r2 ต่อได้ ไม่บังคับดาวน์โหลดไฟล์ชุดใหม่ แสดงพร้อมเฉพาะ cache ครบ 41/41 และปฏิเสธ response ชนิด HTML ทั้งจากเครือข่ายและแคช

เสียงออฟไลน์ใช้ได้เมื่อเก็บไฟล์ครบและ browser ยังรักษา cache; เสียงระบบสำรองขึ้นกับเสียงติดตั้งจริงบนเครื่อง **เกมทั้งชุดยังไม่รองรับ cold-start offline** เพราะยังใช้ Phaser CDN ไม่มี service worker ในรอบนี้

## ไฟล์ที่เปลี่ยนเทียบรอบที่ 4

| ไฟล์ | การเปลี่ยน |
|---|---|
| audio-controller.js | MP3-first, fallback เสียงระบบ/เสียงติดตั้งออฟไลน์, resource/แคชร่วมกับ HTMLAudio, ตรวจ MIME, ระบุ engine/clip ในสถานะ |
| main.js | นโยบาย piper-first, Settings เสียงสำรอง, เก็บ audioSettings แบบไม่ทิ้งฟิลด์เดิม, แจ้งใช้เสียงสำรอง |
| index.html | ข้อความ/ตัวเลือกเสียงหลักและเสียงสำรอง, cache query r5 |
| tests/audio-controller.test.cjs | ปรับกรณีเดิมตามทิศทางเสียงใหม่ + เพิ่ม 27 กรณี |
| tests/game-audio-integration.test.cjs | เซฟ/Settings/MP3-first ในเกม + เพิ่ม 7 กรณี |
| tests/game-regression.test.cjs | รอ asynchronous MP3 failure ก่อนตรวจเสียงระบบใน 2 กรณีเดิม |
| tests/helpers/game-harness.cjs | รับ fetch/Audio/cache จำลองเพื่อทดสอบ controller จริงกับเกม |
| tests/audio-round5-manual.html/.js (ใหม่) | หน้าตรวจเสียง/จำลองเครือข่าย/แสดงผล และ fixture เซฟ localhost:8768 |
| เอกสาร 6 ฉบับ, AUDIO_STANDARD_UPDATE.md, audio/README.md, ROUND5_REPORT.md | ข้อกำหนดถาวร สถานะ และผลทดสอบ |

CSS, save-store.js, audio-manifest.js, MP3 41, PNG 10 และ WORDS เดิมไม่เปลี่ยน ตรวจ hash ไฟล์ที่ต้องคงเดิม 62 ไฟล์ตรงทั้งหมด โค้ด Dashboard/Monster timer/คิว, ด่าน/รางวัล/เล่นซ้ำ และส่วนควบคุมที่ตรวจเทียบตรงรอบที่ 4

## ผลอัตโนมัติที่รันจริง

Windows / Node v24.22.3: **191/191 ผ่าน**, 0 fail, 0 skip; เพิ่ม 34 จากรอบที่ 4; syntax 7 ไฟล์และ git diff --check ผ่าน

| กลุ่ม | ผ่าน |
|---|---:|
| Save store | 25 |
| Game regression | 28 |
| Audio controller | 55 |
| Game/audio integration | 12 |
| Audio assets/hash/format | 3 |
| Adventure progress/save | 38 |
| Dashboard/Monster | 30 |
| รวม | 191 |

ตรวจ MP3 ก่อนทุกโหมดเก่า, A–Z/คำ/วลี, อักษรซ้ำ, gap, rate, cache ออฟไลน์, ไม่มี API/เสียงอังกฤษ, MP3 ขาด/ผิดชนิด/decoder หรือ play ล้มเหลว, watchdog, ยกเลิกระหว่างโหลด/เสียง/gap, fallback ไม่วน และเซฟโหมดเก่า/unknown fields/เขียนล้มเหลว หลักฐานอยู่ evidence/tests.tap และ verification.json

ชุด Node จำลอง DOM/Phaser/clock/audio APIs/storage ไม่ใช่การทดสอบ Safari หรือการฟังจริง

## ผล browser ที่ตรวจจริง

ใช้ browser ในแอป Codex บน Windows (ไม่ได้บันทึกเลขรุ่น) ผ่าน 127.0.0.1:8768 และหน้า tests/audio-round5-manual.html ซึ่งเรียก controller เกมจริง ไม่มีการทดสอบบน origin เซฟผู้เล่น

| การตรวจ | ผลสังเกต |
|---|---|
| ถอดรหัสเสียงจริง | 41/41 ไฟล์ผ่าน; RMS ต่ำสุด 0.07882272359480823 ไม่ใช่ไฟล์เงียบ |
| เตรียมแคช | offline-ready 41/41 |
| A–Z ขณะออนไลน์ | เล่นครบ 26 ลำดับด้วย Piper; system 0; ใช้แคชที่เตรียมแล้ว |
| คำเดิมทั้งหมด | CAT, DOG, FISH, APPLE, BEE, CAR, EGG, HAT, LION, MILK ครบ 10 ด้วย Piper; system 0 |
| ปิดตัวโหลดเครือข่ายเสียงจำลอง | ตัวเล่นใหม่อ่าน A–Z จากแคชครบ 26; system 0 และ fetch 0 |
| HTMLAudio + เครือข่ายเสียงจำลองปิด | APPLE ครบ A/P/P/L/E 5 เสียงจากแคช; system 0 และ fetch 0 |
| MP3 ล้มเหลว + ออฟไลน์จำลอง | ใช้เสียงระบบที่ติดตั้งจริงอ่าน APPLE ครบ 5 เสียง; ไม่ใช้ fakeSystem; ไม่มี Piper ในกรณีนี้ |
| หยุดคิว A–Z | กดหยุดขณะเล่นถึง B; ผ่าน 3 วินาทียังคง idle |
| เซฟ auto เดิม | Settings แสดง .72; ปรับ .73 แล้ว reload คง .73 และ mode=piper-first |
| ข้อมูลเรียนรู้หลังปรับเสียง | 137 เหรียญ/42 ดาว/words14, Review8/10=80%, Monster9/12=75%, Mastery70/62/54, stage3/run2/ledger/cursor egg และฟิลด์เสริมเดิมครบ |
| Settings 375×667 | ไม่มีแนวนอนล้น (clientWidth=scrollWidth=360), ปุ่มฟัง/เตรียมสูง 53.33px ข้อความหลักอ่านได้ |
| Console | error/warn ที่อ่านจากแท็บเสียงและหน้าเกมเป็น [] |

การปิดเครือข่ายเสียง/ทำ MP3 เสียข้างต้นเป็น **fault injection ในหน้าทดสอบ** ไม่ใช่การปิด Wi-Fi หรือทำไฟล์จริงเสีย เสียงสำรองเรียก API ของเครื่องจริงและได้รับ completion events แต่ไม่ได้ฟังตัดสินคุณภาพเสียงโดยมนุษย์ การเล่น MP3 ผ่านก็ยืนยัน decoder/playback completion ไม่ใช่ผลฟังประเมินสำเนียง

ช่วงแรก browser เข้า preview ไม่ได้เพราะเซิร์ฟเวอร์อยู่ใน sandbox; ย้ายการรันเซิร์ฟเวอร์ทดสอบที่ bind เฉพาะ 127.0.0.1 แล้วตรวจต่อสำเร็จ หยุดเซิร์ฟเวอร์และคืน viewport หลังตรวจ ไม่มี public deploy

## ยังไม่ได้ทดสอบ

- Safari บน iPhone/iPad จริง: cold start เสียง, gesture/autoplay, เปลี่ยนแอป/lockscreen, หมุนจอ/toolbar/safe area และ multitouch
- ปิด Wi-Fi ทั้งเครื่องจริง, cache eviction/storage quota จริง และเสียงสำรองที่ติดตั้งต่างกันทุกเครื่อง
- ฟังคุณภาพ/สำเนียง/ความดังโดยมนุษย์ และการเล่น physics ครบ Stage 1–4 ในรอบนี้
- เซฟของผู้เล่นจริง; ใช้ fixture และทดสอบรักษาฟิลด์เท่านั้น

## วิธีตรวจ ZIP

แตก ZIP แล้วเปิด terminal ใน arcade รัน:

    node tools/serve.cjs

เปิด http://127.0.0.1:8765 เลือก Settings ทดสอบ APPLE/A–Z และเตรียมเสียงให้ครบ หากตรวจ fixture ให้ใช้พอร์ตแยก:

    node tools/serve.cjs 8768

เปิด /tests/audio-round5-manual.html เลือกสถานการณ์แล้วกดสร้างตัวเล่นใหม่ การใส่ fixture จำกัด localhost:8768 และเก็บ raw ครั้งแรกไว้ที่ englishAdventureV11.round5-manual-original ห้ามใช้ origin เซฟจริง ทดสอบ Node ด้วย node --test tests/*.test.cjs

ZIP รวมตัวเกมครบ/MP3/เอกสาร/diff เฉพาะรอบ 5/หลักฐานและ hash ไม่มี .git หรือโมเดลสร้างเสียง ZIP รอบก่อนคงเดิม ยังไม่ push/deploy
