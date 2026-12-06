# เปิด English Adventure Arcade แบบออฟไลน์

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
