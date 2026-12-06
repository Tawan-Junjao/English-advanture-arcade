# รอบที่ 6 — LJSpeech จังหวะช้าและแคชเสียง

6 ธันวาคม 2026 (Asia/Bangkok) • English Adventure Arcade V11.5.3 + รอบที่ 1–6 ในเครื่อง • ยังไม่ commit/push/deploy

เปลี่ยนเสียงครบ 41 MP3 เป็นชุด LJSpeech จังหวะช้าที่ผู้ใช้อนุมัติแล้ว: คำเดิม 10 คำ, A–Z 26 ตัว และวลีกิจกรรม 5 วลี ทุกคำและอักษรตรง byte/hash ของชุด V8.2.5 ที่ระบุให้ใช้ เสียงหลักยังเป็น MP3 ทั้งออนไลน์และออฟไลน์ เสียงระบบใช้เมื่อ MP3 เล่นไม่ได้เท่านั้น ผ่าน tests 199/199 และตรวจ browser จริงตามขอบเขตด้านล่าง

## ฐานงานและขอบเขต

- Repository Arcade: Tawan-Junjao/English-advanture-arcade, main/HEAD f98e2d8d7b36a6920cde805f128e75395557134f ตรวจ local และ GitHub connector ก่อนเริ่มรอบนี้ ไม่เปลี่ยน commit
- เปรียบเทียบกับ snapshot outputs/round5/arcade; ชุดส่งมอบใหม่รวมงานรอบ1–5 เดิมด้วย ไม่ต้องประกอบ patch หลายรอบ
- ใช้เฉพาะ MP3/manifest ตรงคำจากพื้นที่ V8 แบบอ่านอย่างเดียว ไม่คัดลอกซอร์สเกม ไม่แก้ไฟล์หรือ repository V8 ไม่มีคำศัพท์ใหม่
- main.js, audio-controller.js, save-store.js, style.css, ภาพและตรรกะด่านตรง hash รอบ5 จึงคง Stage1–4, ตัวละคร/ควบคุม, Monster/Gate/Review/Dashboard, รางวัล/replay/Continue และเซฟ englishAdventureV11/schemaVersion1

## ที่มาของเสียงและจังหวะ

| รายการ | ผลจริง |
| --- | --- |
| โมเดล | Piper en_US-ljspeech-high v1.0.0 ผู้หญิงอเมริกัน |
| Model SHA256 | 5d4f08ba6a2a48c44592eed3ce56bf85e9de3dd4e20df90541ae68a8310c029a |
| นำเข้า | 38 MP3 = 26 อักษร + 10 คำ + great job/try again ตรวจ hash ตรงต้นทางทั้งหมด |
| ตัวอย่างที่เลือกและตรง Arcade | A/I/L/CAT/APPLE 5 ไฟล์ตรง byte ต้นฉบับ |
| สร้างใน Arcade | checkpoint, treasure, excellent 3 ไฟล์ด้วยโมเดลเดียวกัน |
| ขนาด MP3 รวม | 353,279 bytes, 22,050 Hz mono, 96 kbps |
| ชื่ออักษร | A=ay, I=eye, L=ell, Z=zee; ไม่มี capital; APPLE=ay, pee, pee, ell, ee |

แหล่งที่อ่านจริง: โฟลเดอร์ work/v8-publish/v8.2.5 และ work/audio-tools/v825-audio-manifest.json ใน workspace V8 ตามที่ผู้ใช้ระบุ รายการต้นทางและ hash เก็บใน audio/approved-slow-source.json; manifest SHA256 ca7dd35d0febcb0db14ddc45972782993a8b427e511baff1549164ae53ea1a32 ตรวจซ้ำกับไฟล์จริง รายละเอียดตำแหน่งใน SLOW_AUDIO_STANDARD_UPDATE.md ไม่ได้ตรวจ deployment V8 ซ้ำ

สามวลีใหม่สังเคราะห์ด้วย length_scale 1.35 / 1.322 / 1.35 ทำให้ระยะประมาณช่วงออกเสียงเพิ่ม 21.2% / 20.0% / 28.6% ตามลำดับเมื่อเทียบ Arcade รอบ5 ใช้ duration ของ WAV ลบช่วงเงียบคงที่ .15s เป็นตัวประมาณ ไม่ใช่การวัดความเข้าใจของผู้ฟัง ไม่ได้เพิ่มแต่ความเงียบหรือปรับ playback rate เพื่อทำไฟล์เสียงทุ้มลง

**ข้อแตกต่างของฐานเปรียบเทียบ:** ค่าเพิ่ม12–30%ของต้นทาง V8.2.5 เทียบ V8.2.4 ไม่ใช่ Arcade รอบ5 เมื่อเทียบกับ Arcade เดิม 39 ไฟล์ยาวขึ้น แต่ M และ FISH สั้นกว่าเดิม จึงคงไฟล์ที่อนุมัติตรง byte และรายงานตามจริง ไม่กล่าวว่า41ไฟล์ยาวขึ้น12–30%เทียบ Arcade

## แคชและการรักษาเซฟ

เปลี่ยน manifest version เป็น piper-ljspeech-slow-r6 ทำให้ Cache Storage ใช้ englishAdventureV11-audio-piper-ljspeech-slow-r6 และเพิ่ม ?v=piper-ljspeech-slow-r6 ให้ URL ทุก MP3 เพื่อไม่หยิบ HTTP cache รุ่นเก่าแม้ชื่อไฟล์บนดิสก์เดิม หน้าเกมใช้ query1153-r6 แคชเก่ายังคงอยู่ ไม่ลบข้อมูลผู้เล่น

แสดงพร้อมเฉพาะครบ41/41 ขาดหนึ่งไฟล์แสดง partial และกดเตรียมใหม่เพื่อซ่อมได้ รักษา MP3-first, localService fallback เมื่อออฟไลน์, การยกเลิกงานเก่า และพัก350msหลังเสียงจบก่อนตัวถัดไป ตัว player เดิมไม่ต้องแก้ในรอบนี้

ไม่เปลี่ยน key/schemaVersion หรือเขียนเซฟเพียงเพื่ออัปเกรดเสียง ค่า rate/voiceName/unknown fields คงเดิม ค่าเริ่มต้น rate=.78 ยังคง MP3 playback1x; จังหวะใหม่อยู่ในไฟล์เสียง ผู้เล่นที่เคยตั้งความเร็วอื่นยังใช้ค่าเดิม ไม่รีเซ็ตหรือบังคับช้าซ้ำ

## ไฟล์ที่แก้/เพิ่มเมื่อเทียบรอบที่ 5

| กลุ่ม | ไฟล์และเหตุผล |
| --- | --- |
| เสียง | audio/*.mp3 ทั้ง41ไฟล์แทนชุดช้า |
| ดัชนี/ที่มา | audio-manifest.js, audio/manifest.json; เพิ่ม audio/approved-slow-source.json เพื่อ version/URL/hash/ระยะและ provenance |
| หน้าเกม | index.html เปลี่ยน query1153-r6 และข้อความจังหวะช้าใน Settings |
| เครื่องมือ | เพิ่ม tools/build-slow-audio.cjs; tools/generate-audio.cjs เปลี่ยนเป็น wrapper เพื่อไม่สร้างเสียงจังหวะเดิมทับชุดใหม่ |
| Tests | audio-assets.test.cjs เพิ่ม provenance/hash/URL; game-audio-integration.test.cjs ใช้URLใหม่; เพิ่ม audio-cache-upgrade.test.cjs และ audio-round6-manual.html/.js |
| เอกสาร | AGENTS.md, PROJECT_CONTEXT.md, CHANGELOG.md, AUDIT_REPORT.md, TEST_PLAN.md, VOCABULARY.md, AUDIO_STANDARD_UPDATE.md, SLOW_AUDIO_STANDARD_UPDATE.md, audio/README.md และ ROUND6_REPORT.md |

รายการรายไฟล์พร้อม SHA256 และสถานะ modified/added/unchanged เทียบรอบ5อยู่ใน evidence/package-manifest.json; diff ข้อความอยู่ round6-code.diff (ไม่ใช่ binary diff ของ MP3) ไม่มีไฟล์เดิมถูกลบจาก snapshot รอบ5

## ทดสอบจริง: Node และตรวจไฟล์

Node v24.22.3 บน Windows: **199/199 ผ่าน, 0 fail, 0 skip** ระยะทดสอบประมาณ3.04s มี save25, game regression28, audio controller55, game/audio integration12, audio assets6, cache upgrade5, adventure progress/save38, dashboard/monster30 ตรวจ syntax7ไฟล์ผ่านและ git diff --check ผ่าน

กรณีใหม่8ข้อครอบคลุม38เสียงตรงต้นทาง/5ตัวอย่าง, 3วลีสร้างใหม่, URL/versionตรงไฟล์, แคชเก่าไม่ทดแทนใหม่, แคชใหม่ขาดไฟล์, อ่าน41ไฟล์ใหม่ออฟไลน์, fallbackเมื่อเสียงใหม่ขาด และซ่อมโหลดเพียงไฟล์ที่ขาด ระบบ API ใน Node เป็น mock แต่ตรวจ hash ของ MP3 จริงทุกไฟล์

เทียบไฟล์ป้องกัน24ไฟล์ตรง snapshot รอบ5 รวม main/controller/save/CSS/ภาพ10ไฟล์ ตรวจ MP3 ทุก frame/metadata/SHA256 และต้นทาง38ไฟล์จริง หลักฐาน: evidence/tests.tap, verification.json, audio-import-verification.json

## ทดสอบจริง: Browser บน Windows

ใช้ browser ในแอปที่ localhost:8769 ผ่านหน้าทดสอบที่เรียก controller ของเกมและหน้าเกมจริง ไม่ใช้ Safari ผลบันทึกจาก UI/API completion ไม่ใช่ผลฟังโดยมนุษย์

| ตรวจ | ผลที่สังเกต |
| --- | --- |
| ถอดรหัส MP3 จริง | 41/41, min RMS 0.07394594 |
| Cache Storage + WebCrypto | ไฟล์ใหม่ครบ41และ SHA256 ตรง41/41; legacy fixture41ยังอยู่ |
| ออนไลน์หลังเตรียมแคช | A–Z26, คำศัพท์10, วลี5 เล่นสำเร็จ MP3ครบ ระบบ0; อ่านจากแคชจึง fetch0 |
| ออฟไลน์จำลองด้วย fresh player | ปิดตัวโหลดเครือข่ายเสียง; เล่นครบ26+10+5 MP3 โดย fetch0/ระบบ0 |
| HTMLAudio path | สะกด APPLE ผ่าน blobในแคชครบ5เสียง รวม P ซ้ำ fetch0/ระบบ0 |
| MP3 ล้มเหลวจำลอง | ใช้เสียงระบบที่ติดตั้งจริงสะกด APPLEครบ5 ไม่ใช้ fakeSystem |
| ยกเลิกเสียง | เริ่ม A/B แล้วกดหยุด รอ3s ยัง idle ไม่มีตัวถัดไป |
| แคชไม่ครบ/ซ่อม | ลบ Z ใน originทดสอบ →40/41 offline-partial; เปิดloaderและเตรียมใหม่ →41/41 hashตรง แคชเก่ายัง41 |
| เซฟเดิม | fixture mode=auto/rate=.72/stage3/137เหรียญ/42ดาว/words14; rawก่อน-หลังเปิดเกมฟังAPPLE ดูDashboard reloadตรงทุก byte รวม cursor/reward IDs/unknown fields |
| Dashboard fixture | review80%, monster75%, mastery62%, unlocked3 ตรงค่าที่ใส่ |
| Console | ไม่พบ error/warn ในแท็บที่ตรวจ |

หลักฐาน evidence/browser-results.json แคชเก่าทดสอบเป็น sentinel41รายการเพื่อจับการอ่านผิดรุ่น ไม่ใช่ MP3เก่าจริง การปิดเน็ต/MP3เสียเป็นการจำลองเฉพาะ loader ของหน้าทดสอบ ไม่ได้ปิดWi-Fiเครื่อง

## ยังไม่ได้ทดสอบและข้อจำกัด

- ยังไม่ได้ฟังประเมินความชัด/สำเนียง/ความดัง/จังหวะโดยมนุษย์ หรือทดสอบ Safari บน iPhone/iPad จริง
- ยังไม่ได้ปิด Wi-Fi จริง, lockscreen/สลับแอปจริง, silent switch/Bluetooth, หรือแคชถูก iOS ล้าง
- ยังไม่ได้เล่น physics ครบทั้ง4ด่านหรือ multi-touch ซ้ำในรอบนี้ โค้ดด่านและการควบคุมไม่เปลี่ยน; regression tests ยังคงผ่าน
- ใช้เซฟ fixture เท่านั้น ไม่แตะเซฟผู้เล่นจริง ความเสี่ยง storage quota/conflict เดิมยังต้องทดสอบตาม TEST_PLAN
- รองรับเสียงออฟไลน์หลังเตรียมครบขณะเกมเปิดอยู่ **ยังไม่รองรับเปิดเกมทั้งเกมใหม่แบบออฟไลน์** เพราะยังพึ่ง Phaser CDN; F16 ยังไม่อยู่ในขอบเขตรอบนี้

## ชุดส่งมอบและขั้นตอนตรวจ

ZIP มีโฟลเดอร์ arcade พร้อมเกมครบ, รายงาน, diff และ evidence แยกจากชุดรอบ5 ใช้ node tools/serve.cjs 8769 จากโฟลเดอร์ arcade แล้วเปิด localhost:8769; ไม่เปิด index.html แบบ file:// หากต้องการตรวจ Cache Storage

หน้า tests/audio-round6-manual.html มีปุ่มตรวจเสียง/แคช/fixture ใช้เฉพาะ originทดสอบ ไม่เปิดผ่านโดเมนเกมจริง ปุ่มใส่เซฟทดสอบสำรอง raw ก่อนแทนข้อมูล และ seedOld/dropZ จำกัดlocalhost:8769 หลังตรวจบน iPhone/iPad ให้ฟังเทียบตัวอย่าง A/I/L/CAT/APPLE และทดสอบออฟไลน์ขณะเกมเปิดก่อนพิจารณาเผยแพร่

ยังไม่มี commit, push หรือ deploy งานที่ได้รับอนุมัติรอบ6เสร็จในชุดตรวจนี้ การเผยแพร่และงานนอกขอบเขตยังรอคำสั่งผู้ใช้
