# ชุดเผยแพร่ Arcade รอบ14

9 ธันวาคม2026 เจ้าของอนุมัติpush/deploy. RuntimeตรงZIPreviewรอบ14ทุกไฟล์ BUILD1153-r14/release1153-r14-c3912b659ed30d3b. ชุดเตรียมเผยแพร่ต่างเฉพาะเอกสารอนุมัติ. ฐานmain=93cee661ed46bd3ac95da3eb8aa20571c049fae9; สำรอง archive/arcade-before-round14-20261209 (รอบ13). เก็บZIPเก่าทั้งหมด.

ก่อนmergeตรวจGitblobทุกไฟล์และNodeจากgit archiveเพื่อรักษาLF. หลังPagesสำเร็จตรวจHTTP/MIME/hash66ไฟล์ (runtime64+SW+manifest) URLราก build scope Settings64/41 Continue/reload Dashboardก่อนหลัง. ไม่seed/resetเซฟบนเว็บจริง. ผลiPhone/iPadจริงแยกจากWindows/localhost.

คงorigin/path/keyenglishAdventureV11/schemaVersion1/save-store.jsเดิม. เพิ่มstageN.flower.0/1/2ในledgerเดิม ไม่มีmigrationใหม่ ไม่เปลี่ยนสถิติเรียนรู้หรือให้รางวัลซ้ำ. ไม่skipWaiting/ล้างcacheหรือข้อมูลผู้เล่น. รักษาเสียงช้า41ไฟล์เดิมและไม่แตะV8.

วิธีย้อน: สร้างสาขาจากmainล่าสุด คืนruntimeรอบ13จากarchiveโดยรักษางานอื่นที่อาจมีภายหลัง ออกBUILD/cacheใหม่และrebuildด้วยtools/build-offline.cjs. ทดสอบตามพฤติกรรมรอบ13พร้อมfixtureที่มีflagsดอกไม้/unknownfieldsก่อนmerge/deploy. ไม่forcepushmain/resetเซฟ. ผู้เล่นปิดทุกแท็บเกมแล้วเปิดURLเดิมเพื่อรับworkerตามปกติ. ยังไม่ได้rollbackจริง.
