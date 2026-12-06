# ผลงานรอบที่ 2 — English Adventure Arcade

6 ธันวาคม 2026 (Asia/Bangkok) • ฐาน V11.5.3 + งานรอบที่ 1 • ชุดตรวจทานในเครื่อง

แก้ปุ่ม Monster ล้นจอและเพิ่มระบบเสียงตามที่อนุมัติแล้ว: Piper MP3 สำรองออฟไลน์, ชื่ออักษร A–Z ครบ, คิวสะกดทีละตัว และการยกเลิกเสียงเก่า ผ่าน Node tests 89/89 และตรวจ browser จริงตามรายการด้านล่าง **ยังไม่ได้ทดสอบ Safari บน iPhone/iPad จริง และยังไม่ได้ฟังประเมินคุณภาพเสียงโดยมนุษย์**

ไม่มี commit, push, merge หรือ deploy ไม่แก้ repository/ซอร์สเกม V8 ใช้ GitHub main เดิม f98e2d8d7b36a6920cde805f128e75395557134f ซึ่งตรวจซ้ำก่อนเริ่มรอบนี้

## ไฟล์และพฤติกรรมที่เปลี่ยน

| ไฟล์ | สิ่งที่เปลี่ยน |
|---|---|
| main.js | เชื่อม audio controller; เก็บค่าตั้งเสียงใน audioSettings; ติดตาม visible viewport; หยุดเสียง/ปล่อยปุ่มเดินเมื่อออกจากหน้าและ background; Retry แทนแป้นของรอบที่จบ |
| style.css | Monster ยืดหดตามพื้นที่จริง; จอแนวนอนเตี้ยวางโจทย์/ฉากซ้ายและช่อง/ปุ่มขวา; รักษาปุ่มใหญ่และ safe-area; รูปแบบข้อความเสียง/Settings |
| index.html | จัดกลุ่มส่วนโจทย์ Monster; เพิ่ม Settings เลือกเสียง/ฟัง A–Z/เตรียมออฟไลน์; โหลดโมดูลเสียง; query cache เป็น 1153-r2 |
| audio-controller.js (ใหม่) | คิวเสียงเดียวที่ยกเลิกได้, gesture unlock, Web Speech/MP3 fallback, watchdog, cache, error/status |
| audio-manifest.js และ audio/ (ใหม่) | ดัชนีไฟล์, MP3 41 ไฟล์, metadata/hash และคำอธิบายแหล่งเสียง |
| tools/generate-audio.cjs, tools/serve.cjs (ใหม่) | สร้างเสียงด้วยเครื่องมือที่กำหนด และเปิด preview เฉพาะ localhost |
| tests/helpers/game-harness.cjs | เชื่อมเสียงจริงของโครงการเข้ากับ VM และเพิ่ม mock window/visibility |
| tests/audio-controller.test.cjs, game-audio-integration.test.cjs, audio-assets.test.cjs (ใหม่) | ทดสอบคิวเสียง/fallback/cache/gesture/การเชื่อมเกมและความครบของไฟล์ |
| tests/audio-manual.html/.js, layout-fixture.html/.js (ใหม่) | หน้าตรวจเสียงและ layout แยกจากเกม ไม่เปลี่ยนเซฟหรือรายการคำศัพท์ |
| เอกสารทั้ง 6 ฉบับ และ ROUND2_REPORT.md | อัปเดตสถานะอนุมัติ วิธีทำงาน ผลทดสอบ และข้อจำกัด |

ตรวจ hash เทียบรอบที่ 1: save-store.js, README และ PNG ทั้ง 10 ไฟล์ไม่เปลี่ยน คำเดิมทั้ง 10 คำและลำดับยังเดิม ไม่มีการเปลี่ยน Phaser 3.90.0, ตำแหน่งด่าน, สูตรเลือกคำ, Timer/danger balance, สูตร accuracy หรือรางวัล

Build ที่แสดงยังเป็น 11.5.3 ไม่ได้ประกาศ release ใหม่ ชุดนี้รวมการแก้รอบที่ 1 ไว้แล้ว

## ปุ่ม Monster

- ใช้ visualViewport.height และ dvh ร่วมกับ safe-area แทนความสูงคงที่ทั้งหน้า
- ลดพื้นที่ตกแต่ง/ช่องว่างเมื่อจอเตี้ย และย้ายองค์ประกอบในแนวนอนเพื่อให้ปุ่มอยู่ครบ
- คำ 5 ตัวมีปุ่มหนึ่งแถว; 6–8 ตัวแบ่งสองแถว ไม่ลดปุ่มจนเล็ก
- หลังแพ้แสดง “ลองใหม่” แทนแป้นเก่าที่กดต่อไม่ได้ จึงไม่เพิ่มแถวที่สามจนหลุดจอ
- คง pointerdown, การป้องกันเลือกข้อความ/เมนูกดค้าง และการแยกปุ่มเดิน–กระโดด

## ระบบเสียง

ไฟล์ทั้งหมดสร้างจาก Piper en_US-ljspeech-high รุ่นโมเดล v1.0.0 ที่ผู้ใช้เลือก เป็นเสียงผู้หญิงอังกฤษอเมริกัน 22,050Hz mono / MP3 96kbps รวม **41 ไฟล์ / 304,690 bytes**:

- ชื่ออักษร A–Z 26 ไฟล์
- คำเดิม cat, dog, fish, apple, bee, car, egg, hat, lion, milk รวม10ไฟล์
- great job, try again, checkpoint, treasure, excellent รวม5ไฟล์

A=ay, I=eye, L=ell, W=double you, Z=zee; APPLE อ่าน ay → pee → pee → ell → ee ไม่มี capital ไม่มีการเพิ่มคำศัพท์ใหม่

ใช้พารามิเตอร์เดียวกับตัวอย่างที่ผู้ใช้เลือก: length_scale1.08/noise_scale0.5; ชื่ออักษรใช้ IPA ที่ระบุชัดในสคริปต์สร้าง ใช้สำเนา vendor runtime/โมเดลในพื้นที่ Arcade จากแหล่งที่ได้รับอนุญาตให้ตรวจ ต้นทางในพื้นที่ V8 ถูกอ่านอย่างเดียว ไม่มีการนำซอร์สเกม V8 มารวม

โหมดเริ่มต้นเป็น auto: ใช้เสียงอังกฤษของเครื่องที่พร้อม และเปลี่ยนเป็น Piper เมื่อ voice list ว่าง/API ไม่มี/error/watchdog/ออฟไลน์ ผู้ใช้เลือก “เสียงผู้หญิงอเมริกัน — ไฟล์ในเกม” เพื่อใช้ Piper โดยตรงได้

แต่ละอักษรเป็นเสียงแยก รอเสียงจบแล้วพัก **350ms** ก่อนตัวถัดไป การกดเสียงใหม่/เปลี่ยนหน้า/hidden/pagehide/blur ยกเลิกทั้งเสียงปัจจุบันและคิวเก่า ไม่มีเสียงเก่ากลับมาหลัง fetch/decode เสร็จ มีข้อความให้แตะฟังอีกครั้งหาก browser บล็อกเสียง

ระบบ resume AudioContext จาก gesture โดยตรง และมี HTMLAudio fallback; Web Speech มี watchdog เริ่มเสียง1.6s/จบเสียง10s แนวทาง gesture/rejection อ้างอิง [WebKit iOS](https://webkit.org/blog/6784/new-video-policies-for-ios/) และ [WebKit autoplay guidance](https://webkit.org/blog/7734/auto-play-policy-changes-for-macos/) การทำตามแนวทางนี้ยังไม่ทดแทนการตรวจบน Safari จริง

ข้อมูลโมเดลและ dataset อยู่ใน [Piper model card v1.0.0](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/en/en_US/ljspeech/high/MODEL_CARD); รายละเอียดการสร้าง/แหล่งข้อมูล/hash อยู่ใน arcade/audio/README.md และ manifest.json ไม่รวมไฟล์โมเดล114MBหรือ runtime สร้างเสียงใน ZIP เกม

## ขอบเขตเสียงออฟไลน์และเซฟ

เกมเริ่มเตรียม cache เสียงเมื่อแตะใช้งาน และมีปุ่มเตรียมซ้ำใน Settings จะแสดงพร้อมเมื่อครบ **41/41** เท่านั้น หาก cache ใช้ไม่ได้/พื้นที่เต็มจะแสดงสถานะไม่พร้อมหรือจำนวนที่เตรียมสำเร็จ

**ออฟไลน์ในรอบนี้คือเสียงขณะเกมเปิดอยู่ หลังเตรียมเสียงครบแล้ว** ไม่ได้เพิ่ม service worker หรือสำเนา Phaser สำหรับเปิดทั้งเกมใหม่โดยไม่มีอินเทอร์เน็ต ต้องเปิดผ่าน HTTP(S); browser อาจล้าง cache ได้ การทดสอบด้านล่างตัด network loader ในหน้าทดสอบ ไม่ใช่เปิด flight mode ของอุปกรณ์จริง

เซฟหลักยังใช้ englishAdventureV11 และ schemaVersion=1 จากรอบที่1 โดยไม่แก้ save-store.js เพิ่มเพียง audioSettings ใน state เมื่อเปลี่ยนการตั้งเสียง ข้อมูล progress/Mastery/ด่านเดิมไม่ถูกล้าง และระบบสำรอง/ป้องกันเซฟเสียของรอบ1ยังอยู่

## ผลทดสอบอัตโนมัติที่รันจริง

Windows / Node v24.22.3 • ใช้ fixture แยกจากเซฟผู้เล่น

| กลุ่ม | ผ่าน |
|---|---:|
| เซฟและ migration เดิม | 25 |
| เกม/Review/Gate/Timer/Continue/ทุกด่านใน VM | 28 |
| Audio controller | 28 |
| การเชื่อมเสียงกับเกม/ค่าเสียง/background/input | 5 |
| MP3/manifest/hash/ชื่ออักษร/ลำดับโหลด | 3 |
| รวม | **89/89** |

0 fail / 0 skipped พร้อม syntax check8ไฟล์และ git diff --check ผ่าน หลักฐานอยู่ใน evidence/tests.tap และ evidence/verification.json

ชุดเสียงทดสอบ onend/gap, APPLE/Pซ้ำ, A/I/L/U–Z, เสียงเครื่องว่าง/มาช้า/throw/error/ค้าง, watchdog, cancelระหว่างเสียง/gap/fetch, background, cacheครบ/เต็ม/ไม่มี, autoplayถูกปิด, WebAudio/HTMLAudio fallback และการเรียกโหลดพร้อมกัน ส่วนเกมและเซฟยังใช้ DOM/Phaser/speech/storage/clock จำลอง ไม่อ้างว่าเป็นการเล่นครบด่านจริง

## ผลทดสอบ browser จริง

ใช้เบราว์เซอร์ในแอป Codex บน Windows กับ localhost:8765 ไม่ได้บันทึกเลขรุ่น browser และไม่ใช่ Safari/iOS emulation

| viewport | คำ 5 ตัว | คำ 6–8 ตัว | ความสูงปุ่ม | ขอบล่างปุ่มสูงสุด |
|---|---|---|---:|---:|
| 375×667 | 1แถวครบ | 2แถวครบ | 62px | 619.34px |
| 320×568 | 1แถวครบ | 2แถวครบ | 58px | 524px |
| 375×500 | 1แถวครบ | 2แถวครบ | 58px | 456px |
| 568×320 | 1แถวครบ | 2แถวครบ | 58px | 279.50px |
| 667×375 | 1แถวครบ | 2แถวครบ | 58px | 307.17px |
| 768×1024 | 1แถวครบ | 2แถวครบ | 76px | 976px |
| 1024×768 | 1แถวครบ | 2แถวครบ | 76px | 720px |

รวม28กรณี ผ่านการวัด DOM bounds ของปุ่มทุกตัว ไม่ออกนอก viewport แนวตั้ง/แนวนอน ปุ่มกว้างน้อยสุด52px ใช้ fixture APPLE/BANANA/RAINBOW/ELEPHANT ซึ่งใช้ CSS/โครงสร้าง Monster ของเกมจริง ไม่เพิ่มคำยาวเหล่านี้ลง WORDS

ตรวจเพิ่ม Retry พร้อมข้อความเสียงที่568×320 และ375×500: ผ่านทั้ง2กรณี Retryสูง44px ขอบล่าง255.84pxและ456pxตามลำดับ พบการล้นระหว่างทดสอบก่อนแก้และตรวจซ้ำหลังแก้แล้ว

ผลอื่นที่สังเกตจริง:

- ในหน้าเกมขนาด375×667 กด CAT ถูกแล้ว Home ได้; Dashboardแสดงดาว1/คำผ่าน1/ปลดล็อกCAT/Mastery15 และ Monsterชนะ1
- Settings แสดงเตรียมเสียงครบ41ไฟล์ เลือกPiperแล้วโหลดหน้าใหม่ยังจำค่า
- เปิด Continue/Phaser Stage1 ได้ เห็นฉาก ตัวละคร เหรียญ และปุ่มควบคุม
- Browser decoderถอดรหัส MP3ครบ41ไฟล์ ไม่มีไฟล์เงียบ; minRMS≈0.07882
- ในหน้าaudio-manualที่ปิด network loader: สะกดAPPLEเล่น5เสียงแล้ว finished และ A–Zเล่น26เสียงแล้ว finished โดยมีcache41/41
- กดหยุดระหว่างA–Zได้สถานะidle; หลังแก้ครั้งสุดท้ายตรวจAPPLEจากcacheซ้ำผ่าน
- error/warn ในconsoleที่อ่านช่วงตรวจเป็นรายการว่าง
- คืนviewportและปิดแท็บทดสอบแล้ว

ผล playback/decoder ยืนยันว่าไฟล์อ่านได้และคิวจบ ไม่ใช่คำรับรองว่าผู้ฟังได้ยินทุกเสียงถูกต้อง

## สิ่งที่ยังไม่ได้ทดสอบก่อน release

- Safari บน iPhone/iPad จริง: toolbarขยาย/ย่อ, safe-areaจริง, หมุนจอ, silent mode/ระดับเสียง, background/lock screen, voice listจริงและautoplay policyจริง
- การกดเดินและกระโดดพร้อมกันด้วยสองนิ้วจริง; ในรอบนี้ตรวจ handler รวม pointercancel/lostpointercapture ด้วย simulation
- ฟังประเมินA–Z/คำทั้งหมดโดยมนุษย์ โดยเฉพาะA/I/L/W/Z ความชัดและpause350ms
- เล่นStage1–4ผ่านทุกจุดและGateด้วยphysicsจริง; มีregression VMเดิมและเปิดStage1จริงเท่านั้น
- flight modeจริง, cacheถูกระบบล้าง, private mode/พื้นที่เต็มจริง และการเปิดเกม cold-start offline
- ประเด็นรอบ3 F10/F12–F15 และloader F16ยังไม่ได้แก้: รางวัลข้ามreload, replay/completed, สูตรaccuracy, danger/countdown16วินาทีและลำดับคำ

## วิธีตรวจชุด ZIP

แตก ZIP แล้วเปิด terminal ในโฟลเดอร์ arcade:

    node tools/serve.cjs

เปิด http://127.0.0.1:8765 แล้วเข้า Settings เลือก Piper/ฟังA–Z/เตรียมเสียงออฟไลน์ ใช้ Ctrl+C หยุดserver การตรวจอัตโนมัติรันด้วย:

    node --test tests/*.test.cjs

หน้าตรวจแยกอยู่ที่ /tests/audio-manual.html และ /tests/layout-fixture.html?letters=8 ใช้ตรวจเสียง/ขนาดโดยไม่แตะเซฟผู้เล่น

ในชุดมี Piper-A-Z-and-APPLE.mp3 ความยาวประมาณ27วินาทีให้ฟัง A–Z ต่อด้วย APPLE และการสะกด พร้อมตัวเกมครบ เอกสาร ผลทดสอบ/hash และ diffข้อความของรอบนี้ ชุด ZIP เดิมรอบ1ถูกเก็บไว้ ไม่มี push หรือ deploy

