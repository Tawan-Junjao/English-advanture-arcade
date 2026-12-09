# English Adventure Arcade — Round 13 Review

## อนุมัติเผยแพร่รอบ 13 รวมรอบ 11–12 — 9 ธันวาคม 2026

เจ้าของอนุมัติ push/deploy รอบ 13 รวมรอบ 11–12 พร้อมเก็บเวอร์ชันเดิมและรักษาเซฟผู้เล่น. คำอนุมัตินี้แทนข้อความยังไม่เผยแพร่รอบ 11–13 ในประวัติด้านล่าง. ใช้ runtime ตรง ZIP รอบ 13 SHA-256 98566da9bb1bf0656578602b27b7bbbaa180f66653bd79d5e5c1baf43f9cfaef; BUILD 1153-r13 / release 1153-r13-4136923af72a6fbb / 64 ไฟล์. ไม่แก้ runtime เพิ่มเติมในการเตรียมเผยแพร่.

ฐาน main ก่อนเผยแพร่=146a630820543093b2cb4af6295c57cc27f1d313; เก็บสาขา archive/arcade-before-round13-20261209 และ ZIP เดิมทั้งหมด. คง URL https://tawan-junjao.github.io/English-advanture-arcade/ และ key englishAdventureV11/schemaVersion1. save-store.js เดิม, unknown fields, mastery, audioSettings, cursor และ reward ledger คงอยู่. ไม่ reset เซฟ/cache, force activate worker หรือเปลี่ยน origin/path; ไม่แตะ V8.

ชุดนี้รวมเสียงคำเต็มช้ารอบ 11 ทางลับ/ปริศนารอบ 12 และช่วยเพื่อน/สวนรอบ 13. ผล localhost 354/354 และผลตรวจเว็บจริงต้องแยกกัน. Safari/iPhone/iPad จริง นิ้วจริง Airplane Mode app/OS restart และเด็กเล่นจริงยังไม่ได้ทดสอบ. ดูรายงานหลังเผยแพร่สำหรับผลจริงและวิธีย้อนรุ่น.

ชุดตรวจภารกิจช่วยเพื่อนกลับสวน4ด่าน เพื่อนเดินตาม และสวนหน้าแรก. รวมทางลับรอบ12/เสียงคำเต็มช้ารอบ11; ยังไม่push/deploy. ดูROUND13_REPORT.md.

เปิดในเครื่อง: node tests/serve-round13.cjs แล้วเข้า http://127.0.0.1:8780/arcade/. ตรวจออฟไลน์หลังSettingsพร้อม64ไฟล์เท่านั้น; เปิดfile://ไม่รองรับservice worker. เซฟlocalhostแยกจากเว็บจริง. ไม่ล้างข้อมูลเว็บไซต์เพื่อรับรุ่นใหม่.

# English Adventure Arcade — Round 12 Review

ชุดสำหรับตรวจ ยังไม่push/deploy. ต่อยอดเกมเดิมด้วยทางลับ4แห่ง ปริศนาฟังเลือกภาพ และตราสำรวจ. รวมเสียงคำเต็มช้ารอบ11. ดูROUND12_REPORT.mdก่อนใช้งาน.

ทดสอบในเครื่อง: node tests/serve-round12.cjs แล้วเปิด http://127.0.0.1:8779/arcade/. ออฟไลน์ต้องเปิดออนไลน์จนSettingsแสดงครบ64ไฟล์ก่อน แล้วปิดทุกแท็บเดิมเพื่อรับรุ่นใหม่. อย่าล้างข้อมูลเว็บไซต์เพราะมีเซฟ. เปิดไฟล์ด้วยfile://ไม่รองรับservice worker.

เซฟของlocalhostแยกจากเว็บจริง. ใช้englishAdventureV11/schemaVersion1เดิม; ไม่จำเป็นต้องรีเซ็ตข้อมูลเมื่อเผยแพร่บนorigin/pathเดิมในอนาคต.

# English Adventure V11.5.3 — Bigger Keys & More Stages

แก้ไข iPhone:
- ปุ่มตัวอักษร 5 ตัวอยู่ครบหนึ่งแถว
- กดด้วย pointerdown จึงตอบสนองเร็วขึ้น
- ปุ่มใหญ่ขึ้นและมีพื้นที่กดชัดเจน
- คำ 6–8 ตัวอักษรแบ่งปุ่มเป็นสองแถวเพื่อไม่ให้ปุ่มเล็กเกินไป
- เพิ่มพื้นที่ด้านล่างป้องกัน Safari toolbar บังปุ่ม

ด่าน:
- Stage 2: Sky Bridge
- Stage 3: Stone Cave พร้อมหีบสมบัติ
- Stage 4: Castle Path
- ผ่านแต่ละ Stage จะเข้าสู่ Stage ถัดไปอัตโนมัติ
- Continue จำ Stage ล่าสุด
- Checkpoint และการซ่อนเหรียญก่อน Checkpoint ยังอยู่ครบ
