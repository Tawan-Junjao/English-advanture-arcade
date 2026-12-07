# การเผยแพร่รอบ 7 และการแก้ MIME ของ Pages

7 ธันวาคม 2026 (Asia/Bangkok)

ชุดนี้ต่อจาก snapshot รอบ 7 เท่านั้น แยกจาก workspace รอบ 8 โดยไม่แก้ ZIP ที่ผู้ใช้ตรวจแล้ว

## ปัญหาที่ตรวจจากเว็บจริง

หลัง merge PR #1 (78cac858ad8415b532e24c3693d587367cc13f2b) Pages run 47798915090 สำเร็จ เว็บส่งไฟล์เสียงครบแต่ Content-Type เป็น audio/mp3 ส่วน worker ที่ทดสอบกับ localhost คาด audio/mpeg จึงปฏิเสธไฟล์เสียง 41 ไฟล์ และไม่พร้อมเปิดใหม่ออฟไลน์ ปัญหาไม่ใช่ไฟล์เสียงเสียหรือเซฟเสีย

## ความต่างจาก ZIP รอบ 7 เดิม

- tools/service-worker-template.js: ยอมรับ audio/mpeg และ audio/mp3 แบบตรงค่าเฉพาะไฟล์ MP3 หลัง normalize media type; ยังตรวจ SHA-256 เหมือนเดิม
- index.html, offline-client.js, tools/build-offline.cjs: version 1153-r7p1
- service-worker.js, offline-manifest.json: สร้างใหม่ด้วย builder; 61 resources / 1,722,023 bytes / release 1153-r7p1-c3f0eba4ff772b83
- tests/offline-game.test.cjs: 4 กรณี regression ใหม่ (รวมหลาย MIME/ไฟล์ในแต่ละกรณี); tests/audio-assets.test.cjs และ boot-offline-client.test.cjs ปรับค่ารุ่นที่คาด
- เอกสารหลัก 7 ไฟล์และรายงานนี้บันทึกคำอนุมัติ/สาเหตุ/ข้อจำกัด

ผลก่อนแก้: MIME audio/mp3 และ Audio/MP3; charset=binary ล้มตามบั๊กจริง ผลหลังแก้: 234/234, fail 0, skipped 0 ทดสอบไฟล์เสียและ audio/mp3-malicious/text/html ต้องไม่พร้อมออฟไลน์

ไฟล์ main.js/save-store.js/audio-controller.js/audio-manifest.js/style.css, Phaser3.90.0, PNG10 และ MP3 41 คง byte เดิมทั้งหมด ไม่มีการนำการควบคุม/เสียงของรอบ 8 หรือโค้ด V8 มารวม ไม่เปลี่ยน key/schema หรือ reset เซฟ

## เก็บรุ่นเดิมและแนวทางย้อนรุ่น

เก็บ archive/arcade-before-round7-20261206 ที่ f98e2d8d7b36a6920cde805f128e75395557134f, release/arcade-round7 ที่ e123a4753487f5cac5b694fcfdee1ec770a51a8e, commit เผยแพร่รอบ7แรก 78cac858ad8415b532e24c3693d587367cc13f2b และ ZIP รอบ7เดิม (SHA-256 afceeb0865bdc66df80bad6f50f311fb9532de6b3f7dd985657b20f545c04967) ไม่ลบสาขาเหล่านี้

หากต้องย้อน ต้องอนุมัติการย้อนและสร้าง commit ใหม่จากรุ่นที่เลือกที่ URL เดิม พร้อมแผนอัปเดต worker ห้ามเพียงลบ service-worker.js หรือ force-push เพราะ worker ที่ติดตั้งแล้วอาจยังเสิร์ฟแคชใหม่ การย้อนกลับ baseline ก่อนมี worker ควรเผยแพร่ worker เฉพาะ scope Arcade ที่ไม่ดัก fetch และไม่ลบ cache/localStorage รออัปเดตขณะออนไลน์ ปิดทุกแท็บ Arcade แล้วเปิดใหม่ ตรวจเซฟ/Continue อีกครั้งก่อนรับรอง rollback รุ่น baseline พึ่ง CDN และไม่ได้รองรับ cold-start offline ทั้งชุด การย้อนนี้ยังไม่ได้ดำเนินการหรือทดสอบบนอุปกรณ์จริง

## การตรวจหลังเผยแพร่

ต้องรายงาน commit/run ของ patch, hash เว็บ runtime61+worker/manifest, Settings พร้อม61, Continue/ภาพ/เสียง และข้อจำกัด Safari แยกจากผล simulation ผลขั้นตอนนี้จัดเป็นรายงานหลังเผยแพร่ภายนอก snapshot เพื่อไม่อ้างสำเร็จก่อนเกิดขึ้น
