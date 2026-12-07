# เปิด English Adventure Arcade แบบออฟไลน์

## อัปเดตการเผยแพร่รอบ 7 — 7 ธันวาคม 2026

เจ้าของอนุมัติ push/merge/deploy เฉพาะรอบ 7 แล้ว และยืนยันให้ทำต่อวันที่ 7 ธันวาคม 2026 ข้อความห้ามเผยแพร่ในรายงานรอบก่อนด้านล่างเป็นประวัติ ส่วนรอบ 8 ยังไม่อนุมัติเผยแพร่ ห้ามนำมารวมกับชุดนี้

PR #1 เผยแพร่ snapshot รอบ 7 ที่ commit 78cac858ad8415b532e24c3693d587367cc13f2b แล้ว แต่ตรวจเว็บจริงพบ GitHub Pages ส่ง MP3 เป็น audio/mp3 ขณะที่ worker เดิมรับเฉพาะ audio/mpeg ทำให้แคชเกมไม่ครบ ชุดแก้การเผยแพร่นี้ใช้ BUILD=1153-r7p1 / release=1153-r7p1-c3f0eba4ff772b83 รับสอง MIME นี้เฉพาะ MP3 พร้อมตรวจ SHA-256 ทุกไฟล์เหมือนเดิม ไม่รับ MIME ปลอมหรือ byte เสีย

ผ่าน Node tests 234/234 รวมกรณี header ของ Pages จริง, พารามิเตอร์/ตัวพิมพ์ใหญ่, offline และ range; เป็น API simulation ในเครื่อง ไม่ใช่ Safari/iPhone/iPad จริง ต้องตรวจผลเว็บหลัง deploy แยกต่างหาก ขณะจัดชุดนี้ยังไม่อ้างผลหลังเผยแพร่ patch

main.js, save-store.js, audio-controller.js, audio-manifest.js, CSS, Phaser, PNG10 และ MP3 41 ไฟล์ตรง byte รอบ 7 เดิม ไม่มีการเปลี่ยนเกม/ด่าน/เซฟ ใช้ englishAdventureV11/schemaVersion1 และ origin/path เดิม ห้ามล้างข้อมูลเว็บไซต์เพื่อรับอัปเดต เก็บรุ่นก่อนที่ archive/arcade-before-round7-20261206 และชุดรอบ7แรกที่ release/arcade-round7 พร้อม ZIP เดิม

กติกาถาวร: ทดสอบ Content-Type จากโฮสต์จริงด้วย โดยอนุญาต audio/mpeg หรือ audio/mp3 แบบตรงค่า หลังตัดพารามิเตอร์และปรับตัวพิมพ์เล็ก เงื่อนไข MIME ไม่แทน hash; เปลี่ยน runtime/template ต้อง rebuild worker/manifest และอัปเดต BUILD/query ให้ครบ ยังคง scope เฉพาะ Arcade ไม่มี skipWaiting/cache deletion/localStorage reset ดู DEPLOYMENT_ROUND7.md


รุ่นตรวจรอบ7 • V11.5.3 + รอบแก้ไข1–7 • ยังไม่ได้เผยแพร่

## สำหรับผู้เล่นและผู้ปกครอง

1. เปิดลิงก์เกมเดิมขณะมีอินเทอร์เน็ต แล้วไป Settings
2. รอข้อความ **เกมและเสียงพร้อมเปิดออฟไลน์ครบ61ไฟล์** หากยังไม่ครบให้แตะ “เตรียมเกมออฟไลน์” เมื่อเน็ตและพื้นที่ว่างพร้อม
3. หลังพร้อมครบ สามารถปิดแท็บและเปิดลิงก์เดิมใหม่โดยไม่ใช้อินเทอร์เน็ต Continueจะใช้ด่านและเซฟเดิม
4. ถ้าเห็นข้อความโหลดไม่สำเร็จ ให้เชื่อมต่อเน็ตแล้วแตะ “ลองเปิดใหม่” ไม่ต้องล้างข้อมูลเว็บไซต์

ต้องเคยเปิดออนไลน์และดาวน์โหลดครบก่อนครั้งแรก ใช้URL/originเดิม ข้อมูลไม่ย้ายข้ามโดเมนหรือพอร์ตเอง เมื่อbrowserล้างแคช/พื้นที่เต็มหรือในโหมดส่วนตัว อาจต้องเตรียมใหม่ ถ้ามีเกมรุ่นใหม่รออยู่ ให้ปิดแท็บเกมทุกแท็บแล้วเปิดใหม่เพื่อเปลี่ยนรุ่น โดยไม่สั่งล้างเซฟ

## สำหรับตรวจ ZIP ในเครื่อง

แตกZIP เข้าโฟลเดอร์ arcade แล้วใช้ Nodeรัน node tools/serve.cjs 8770 เปิด http://127.0.0.1:8770/ ในbrowser ไม่เปิดindex.htmlแบบfile:// เพราะService Workerต้องใช้securecontext (HTTPSหรือlocalhost)

ไฟล์service-worker.jsและoffline-manifest.jsonสร้างด้วย node tools/build-offline.cjs หลังแก้ไฟล์เกม/ภาพ/เสียงทุกครั้ง ไม่ต้องnpm installเพื่อเล่น Phaser3.90.0และMP3รวมอยู่แล้ว เครื่องมือสร้างเสียง/โมเดลONNXไม่รวมอยู่ในZIP

scopeของworkerคือโฟลเดอร์เกมเอง จึงใช้ได้เมื่อวางใต้เส้นทางGitHub Pagesของrepository Arcade โดยไม่เปลี่ยนเป็นroot ระบบเก็บแคชreleaseเก่าไว้ ไม่มีการล้างlocalStorageหรือแคชเกมอื่น หากแก้รุ่นใหม่ให้เปลี่ยนBUILD/queryให้สอดคล้องและสร้างmanifestใหม่ก่อนส่ง

## ขอบเขตที่ยืนยันแล้ว

รอบ7ทดสอบบนWindows browserในแอป:ปิดแท็บทั้งหมด หยุดlocalhostserverจริง เปิดแท็บใหม่และContinueCastle Path/reloadได้ เซฟfixtureคงทุกbyte ภาพ10/MP3 41decodeครบ แต่ยังไม่ได้ปิดเปิดแอปbrowser/OSหรือทดสอบSafariบนiPhone/iPadจริง จึงยังต้องตรวจอุปกรณ์จริงก่อนเผยแพร่

หลักการsecurecontextและinstall/updateอ้างอิง [MDN: Using Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers); ข้อจำกัดการเก็บข้อมูลอ้างอิง [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)
