# ชุดเผยแพร่ Arcade รอบ 13 รวมรอบ 11–12

9 ธันวาคม 2026 — เจ้าของอนุมัติ push/deploy. Runtime ตรง ZIP ตรวจรอบ 13 ทุกไฟล์ BUILD1153-r13/release1153-r13-4136923af72a6fbb. เปลี่ยนเฉพาะเอกสารอนุมัติในการเตรียมเผยแพร่.

ฐาน main=146a630820543093b2cb4af6295c57cc27f1d313; สาขาสำรอง archive/arcade-before-round13-20261209 (รอบ10). เก็บ archive และ ZIP เก่าทั้งหมด. ไม่แก้ V8.

ก่อน merge ตรวจ Git blobs ทุกไฟล์และรัน regression จาก git archive (LF ตรงต้นฉบับ). หลัง Pages สำเร็จตรวจ HTTP/MIME/SHA256 runtime64+worker+manifest=66ไฟล์, URLราก, build, Settings64/64+เสียง41/41, Continue/reload และ Dashboard ก่อนหลังโดยไม่ seed/reset เซฟจริง. ผลเครื่องจริง iPhone/iPad แยกจาก Windows/localhost.

คง origin/path https://tawan-junjao.github.io/English-advanture-arcade/ และ localStorage englishAdventureV11/schemaVersion1. save-store.js ตรง production รอบ10; เพิ่มเฉพาะ flags ของกิจกรรมใน ledger เดิม ไม่มี migration. ไม่ล้าง cache หรือบังคับ skipWaiting. รอบ11เปลี่ยนเสียงคำเต็ม; A–Z/วลีและมาตรฐานชื่ออักษรเดิม.

หากต้องย้อน ให้สร้างสาขาจาก main ล่าสุด คืน runtime รอบ10จาก archive โดยรักษางานใหม่ที่อาจเข้ามาภายหลัง ออก BUILD/cache ใหม่และ rebuild ด้วย tools/build-offline.cjs. ทดสอบตามพฤติกรรมรอบ10พร้อม fixtureเซฟที่มี flags รอบ12/13 เพื่อรักษาข้อมูลที่ไม่รู้จักก่อน merge. ไม่force-pushหรือresetข้อมูลผู้เล่น. ผู้เล่นปิดทุกแท็บแล้วเปิดใหม่เพื่อรับ worker ตามปกติ. ยังไม่ได้ทดสอบ rollback จริง.
