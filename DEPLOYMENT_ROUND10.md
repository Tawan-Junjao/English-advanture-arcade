# ชุดเผยแพร่ Arcade รอบ10 รวมภาพรอบ9

8 ธันวาคม 2026 — เจ้าของอนุมัติpush/deploy. RuntimeตรงZIPตรวจรอบ10ทั้งหมด BUILD1153-r10/release1153-r10-ef96aaac94a9f53e. เปลี่ยนเฉพาะเอกสารอนุมัติในการเตรียมเผยแพร่.

ฐานmain=0040b64a41a54f9083db38b0acb28d7d42ebd80d; สาขาสำรอง archive/arcade-before-round10-20261208; รักษาarchiveและZIPรอบก่อนทั้งหมด. ไม่แก้V8.

ตรวจGit blobsทุกไฟล์ก่อนmergeและรัน294testsจากgit archiveเพื่อไม่ให้CRLFเปลี่ยนbyte. หลังPagesสำเร็จตรวจHTTP/MIME/SHA256 runtime64+worker+manifest=66ไฟล์, URLราก, BUILD, Settings64/64,เสียง41/41,Continue/reloadและDashboardก่อนหลังโดยไม่seed/resetเซฟจริง. ผลSafari/นิ้วจริง/toolbar/Airplane Mode/browserrestartและเด็กเล่นจริงยังรอตรวจ.

คงorigin/pathเดิม https://tawan-junjao.github.io/English-advanture-arcade/ และlocalStorage englishAdventureV11/schema1; save-store.js/เสียงยังตรงproductionรอบ8. ไม่มีmigrationใหม่ ไม่มีโบนัสซ้ำจากเป้าหมาย3เหรียญ. ไม่ล้างcacheหรือบังคับskipWaiting.

หากต้องย้อน ให้สร้างสาขาจากmainล่าสุด คืนruntimeรอบ8จากarchive ออกBUILD/cacheใหม่แล้วrebuildด้วยtools/build-offline.cjs ตรวจเซฟ/294testsและmanifestก่อนmerge. ไม่force-pushหรือresetข้อมูลผู้เล่น. ผู้เล่นปิดทุกแท็บแล้วเปิดใหม่เพื่อรับworkerตามปกติ. ยังไม่ได้ทดสอบrollbackจริง.
