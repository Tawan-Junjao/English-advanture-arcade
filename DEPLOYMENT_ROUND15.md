# ชุดเผยแพร่ Arcade รอบ15

10 ธันวาคม2026 เจ้าของอนุมัติpush/deploy. RuntimeตรงZIPreviewรอบ15ทุกไฟล์ BUILD1153-r15/release1153-r15-ad2443a2d4b859da. ชุดเตรียมเผยแพร่ต่างเฉพาะเอกสารอนุมัติ. ฐานmain=c5b3ccbf5377a1bf605bab011f0a7ecd24be481a; สำรอง archive/arcade-before-round15-20261210 (รอบ14). เก็บZIPเก่าทั้งหมด.

ก่อนmergeตรวจGitblobทุกไฟล์และNodeจากgit archiveเพื่อรักษาLF. หลังPagesสำเร็จตรวจHTTP/MIME/hash66ไฟล์ (runtime64+SW+manifest) URLราก build scope Settings64/41 Continue/reload Dashboardก่อนหลัง. ไม่seed/resetเซฟบนเว็บจริง. ผลiPhone/iPadจริงแยกจากWindows/localhost.

คงorigin/path/keyenglishAdventureV11/schemaVersion1/save-store.jsเดิม. รถไฟคำศัพท์เป็นกิจกรรมเสริมชั่วคราว ไม่เขียนsaveหรือสถิติ ไม่เพิ่มคำศัพท์/เสียงใหม่. ไม่skipWaiting/ล้างcacheหรือข้อมูลผู้เล่น. รักษาเสียงช้า41ไฟล์เดิมและไม่แตะV8.

วิธีย้อน: สร้างสาขาจากmainล่าสุด คืนruntimeรอบ14จากarchiveโดยรักษางานอื่นที่อาจมีภายหลัง ออกBUILD/cacheใหม่และrebuildด้วยtools/build-offline.cjs. ทดสอบตามพฤติกรรมรอบ14และfixtureเซฟเดิม/unknownfieldsก่อนmerge/deploy. ไม่forcepushmain/resetเซฟ. ผู้เล่นปิดทุกแท็บเกมแล้วเปิดURLเดิมเพื่อรับworkerตามปกติ. ยังไม่ได้rollbackจริง.
