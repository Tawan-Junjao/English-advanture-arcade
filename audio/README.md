# เสียงหลัก LJSpeech — English Adventure Arcade

MP3 41 ไฟล์สร้างด้วย Piper en_US-ljspeech-high รุ่นโมเดล v1.0.0 เสียงผู้หญิงอังกฤษอเมริกันตามตัวอย่างที่ผู้ใช้เลือก: A–Z 26 ไฟล์, คำเดิม 10 ไฟล์, เสียงกิจกรรม 5 ไฟล์ ไม่มีคำศัพท์ใหม่ในเกม

- โมเดล: [Piper LJSpeech v1.0.0](https://huggingface.co/rhasspy/piper-voices/tree/v1.0.0/en/en_US/ljspeech/high)
- [Model card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/en/en_US/ljspeech/high/MODEL_CARD) ระบุ US English female voice และ dataset public domain; ข้อมูลระดับ repository ระบุ MIT ไฟล์ ONNX/runtime ไม่รวมในชุดเกม
- SHA256 ของโมเดล: 5d4f08ba6a2a48c44592eed3ce56bf85e9de3dd4e20df90541ae68a8310c029a
- ชุดปัจจุบัน: piper-ljspeech-slow-r6; noise_scale 0.5, sentence_silence 0.15, 22,050 Hz mono, MP3 96 kbps; length_scale แต่ละไฟล์ดู manifest.json
- ชื่ออักษรเป็นไฟล์ชุดที่อนุมัติ คง IPA/ชื่อ A=ay, I=eye, L=ell, Z=zee; วลีใหม่ใช้ phonemizer en-us ไม่เติม capital
- metadata, ระยะเสียง, RMS ของ WAV ต้นทาง และ SHA256 ของ MP3 อยู่ใน manifest.json; audio-manifest.js เป็นดัชนีที่ใช้ใน browser

## ลำดับการเล่นตั้งแต่รอบที่ 5

ทุกคำ ชื่ออักษร และวลีกิจกรรมเล่น MP3 LJSpeech ก่อนทั้งออนไลน์และออฟไลน์ แม้เซฟเก่าเป็น mode=auto/piper เมื่อโหลด/ถอดรหัส/เล่น MP3 ไม่ได้จึงลองเสียงระบบหนึ่งครั้งต่อเสียง ออฟไลน์เลือกเฉพาะ voice.localService=true ถ้าทั้งคู่ใช้ไม่ได้ให้แสดงข้อความลองฟังใหม่ ไม่วนหรือรายงานว่าพูดสำเร็จ

รอบที่ 6 เปลี่ยน MP3/manifest/hash ครบ41ไฟล์ เปลี่ยนชื่อแคชและ HTTP URL เป็น piper-ljspeech-slow-r6, query หน้าเกม1153-r6 แคชเก่าคงอยู่แต่ไม่ใช้แทนชุดใหม่; HTMLAudio อ่าน resource จาก Cache Storage เป็น blob เช่นเดียวกับ Web Audio ส่วนค่าเสียงเก่าคงอยู่จนผู้เล่นปรับ Settings จึงบันทึก mode=piper-first โดยรักษาความเร็ว/ชื่อเสียงสำรองและฟิลด์อื่น

## ที่มาและสร้างซ้ำ

38 ไฟล์นำเข้าตรง hash จากชุดอนุมัติ V8.2.5 (รวม 5 ตัวอย่าง A/I/L/CAT/APPLE) อีก3วลี checkpoint/treasure/excellent สร้างใน Arcade เท่านั้น ดู approved-slow-source.json และ manifest.json ค่า12–30%ของต้นทางเทียบ V8.2.4; M/FISH สั้นกว่า Arcade เดิมแต่คง byte ของเสียงที่เลือก

ตั้ง ARCADE_APPROVED_AUDIO_DIR และ ARCADE_APPROVED_AUDIO_MANIFEST ให้ชี้ชุดเสียง/manifest ที่อนุมัติแบบอ่านอย่างเดียว ตั้ง ARCADE_AUDIO_TOOLS ให้ชี้เครื่องมือที่มี piper-runtime/piper/piper.exe, en_US-ljspeech-high.onnx/.onnx.json และ lame.all.js จาก lamejs1.2.1 แล้วรัน node tools/generate-audio.cjs (เรียก build-slow-audio.cjs)

builder ตรวจ source version/model/hash ก่อนนำเข้า และสร้างเฉพาะวลีที่ขาด ผล WAV/config อยู่ work/audio-build/slow-r6-wav ของ Arcade เท่านั้น ไม่เขียน toolDir/ต้นทาง V8 ตัวสังเคราะห์มี randomness ผลสร้างใหม่อาจไม่ byte-identical; ชุดส่งมอบยึด41MP3+manifestที่ตรวจแล้ว เครื่องมือ/ONNX ไม่รวม ZIP

เมื่อเปลี่ยนเสียงหรือพารามิเตอร์ ต้องเปลี่ยน VERSION ของ builder/manifest และ URL/query ที่เกี่ยวข้อง ทดสอบ provenance/cache upgrade/cancellation/save เสมอ ไม่ลด playbackRate เพื่อแทนไฟล์ที่ผู้ใช้เลือก ค่า rate ผู้เล่นเดิมยังคงอยู่

## ขอบเขตออฟไลน์

เกมเตรียม Cache Storage เมื่อเริ่มแตะใช้งาน และมีปุ่มเตรียมซ้ำใน Settings แสดงพร้อมเมื่อครบ 41/41 เท่านั้น Web Audio อ่าน MP3 จากแคช; HTMLAudio fallback ใช้ blob URL ที่เตรียมไว้ ไม่เรียกบริการ TTS ภายนอกสำหรับไฟล์เหล่านี้

ตั้งแต่รอบ7มีService WorkerและPhaserในเกม แคชเกมรวม61ไฟล์รวมMP3ชุดนี้41ไฟล์ รองรับปิดแท็บแล้วเปิดใหม่ออฟไลน์หลังเตรียมครบ ต้องเปิดครั้งแรกผ่านHTTPSหรือlocalhostและรอข้อความเกมพร้อม61ไฟล์ ดู OFFLINE_GUIDE.md; browserอาจล้างcacheได้ ไม่รับประกันการเก็บถาวร สองแคชเสียง/เกมใช้byteเสียงเดียวกัน ไม่เปลี่ยนrateหรือเซฟ

## แนวทาง Safari

เริ่ม resume AudioContext จาก gesture โดยตรง อ่านเป็นคิวที่รอเสียงจบก่อนพัก 350ms และมีปุ่มฟังให้ลองใหม่หากถูกบล็อก ใช้การยกเลิกตาม generation เพื่อไม่ให้เสียงเก่ากลับมาเมื่อเปลี่ยนหน้า ข้อกำหนด gesture/rejection และการใช้ media element ซ้ำอ้างอิง [WebKit iOS](https://webkit.org/blog/6784/new-video-policies-for-ios/) และ [WebKit autoplay guidance](https://webkit.org/blog/7734/auto-play-policy-changes-for-macos/)

การถอดรหัสไฟล์และ completion events ผ่านบน browser ทดสอบ ไม่ใช่ผลฟังโดยมนุษย์หรือผล Safari บน iPhone/iPad จริง ต้องตรวจคุณภาพ/สำเนียง/ความดังและช่วงห่างบนเครื่องจริงก่อน release
