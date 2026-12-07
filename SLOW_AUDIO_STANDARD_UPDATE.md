# มาตรฐาน LJSpeech จังหวะช้าลง — ติดตั้งแล้วในรอบที่ 6

6 ธันวาคม 2026 (Asia/Bangkok) — ผู้ใช้อนุมัติรอบที่ 6 โดยตรง และข้อความส่งต่อยืนยันให้ Arcade ใช้ชุดที่อนุมัติ/เผยแพร่ V8.2.5 จริง ไม่เพิ่มสิทธิ์ push/deploy

## สิ่งที่ใช้จริง

Piper en_US-ljspeech-high v1.0.0 เสียงผู้หญิงอเมริกัน จังหวะช้าที่เลือก เป็นเสียงหลักทุกคำและ A–Z ทั้งออนไลน์และออฟไลน์ A=ay I=eye L=ell Z=zee ไม่มี capital; APPLE=ay, pee, pee, ell, ee

อ่านเฉพาะ MP3 และ manifest จากพื้นที่ V8 ไม่แก้ไฟล์หรือรวมโค้ดเกม:

- Source folder: C:\Users\attha\Documents\Codex\2026-12-06\english-adventure-v8-chatgpt-agents-md\work\v8-publish\v8.2.5
- Manifest: C:\Users\attha\Documents\Codex\2026-12-06\english-adventure-v8-chatgpt-agents-md\work\audio-tools\v825-audio-manifest.json
- Manifest SHA256 ตรวจจริง: ca7dd35d0febcb0db14ddc45972782993a8b427e511baff1549164ae53ea1a32
- Published commit ที่ข้อความต้นทางระบุ: 023e6e821e4d4dbb57753ce9ade12c2d03ea9a8e (ไม่ได้ตรวจ deployment V8 ซ้ำ)

นำเข้า 38 ไฟล์ตรง byte/hash (10 คำ + 26 อักษร + great job/try again) รวม 5 ตัวอย่างที่ตรงเกมนี้ A/I/L/CAT/APPLE; ไม่ได้นำ school/kitchen/umbrella มาเพิ่มคำ วลี checkpoint/treasure/excellent ที่ไม่มีในต้นทางสร้างใน Arcade ด้วยโมเดลเดียวกัน ระยะช่วงออกเสียงเพิ่มประมาณ 21.2%/20.0%/28.6% เทียบ Arcade รอบ 5 และตั้ง silence .15s ไม่ใช่ยืดช่วงเงียบหรือแปลง playbackRate

คำว่า 12–30% ของต้นทางอ้างเทียบ V8.2.4; M/FISH สั้นกว่า Arcade รอบ 5 จึงรักษาไฟล์อนุมัติตามต้นฉบับ ไม่สังเคราะห์ใหม่เพื่อบังคับตัวเลขเทียบคนละฐาน ทุกไฟล์มี provenance ใน audio/manifest.json และรายการต้นทางเฉพาะ38ไฟล์ใน audio/approved-slow-source.json

## แคชและเซฟ

Cache name englishAdventureV11-audio-piper-ljspeech-slow-r6; ทุก MP3 URL เพิ่ม ?v=piper-ljspeech-slow-r6 และหน้าเกม query=1153-r6 แคชเก่าเก็บไว้แต่ไม่ใช้แทนใหม่ แสดงพร้อมเฉพาะ41/41 ไม่ล้าง localStorage รักษา key/schema/rate/voiceName/unknown fields ค่าเริ่มต้น.78ยังเล่น MP3 1x จังหวะช้าอยู่ในไฟล์ ไม่ลด rate ผู้เล่นเพิ่ม

Runtime MP3-first/fallback/cancel/gap350ms เดิมจากรอบ5 main.js/audio-controller.js/save-store.js ไม่เปลี่ยน เสียงระบบเฉพาะ MP3 ใช้ไม่ได้ ออฟไลน์เลือก localService=true

## ผลตรวจและขอบเขต

Node199/199 ผ่าน Browser decode41/hashแคช41 และเล่นครบทุกไฟล์ทั้งออนไลน์/ปิดloaderเสียงจำลอง เซฟ fixture raw ตรงทุก byte หลัง reload รายละเอียด ROUND6_REPORT.md ไม่มีการฟังโดยมนุษย์หรือ Safari/iPhone/iPad จริง ไม่ใช่ผลปิดเน็ตอุปกรณ์หรือรองรับ cold-start เกมออฟไลน์ ไม่มี commit/push/deploy ชุดส่งมอบรอบก่อนคงเดิม
