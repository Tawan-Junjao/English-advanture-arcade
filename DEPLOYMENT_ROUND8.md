# การเผยแพร่ English Adventure Arcade รอบ8

8 ธันวาคม 2026 — เจ้าของอนุมัติให้push/deployโดยเก็บรุ่นเดิมและรักษาเซฟ

## ชุดเผยแพร่

- Runtimeตรงชุดตรวจรอบ8 BUILD1153-r8p1 / release1153-r8p1-b7d3dac3d8a87515.
- ฐานmainก่อนรอบ8: e0ffca0766424dcbbc18bdc0ddca25568530ab83; สาขาสำรอง archive/arcade-before-round8-20261208.
- URLเดิม https://tawan-junjao.github.io/English-advanture-arcade/ คงorigin/pathเพื่อให้localStorageเดิมใช้ต่อได้.
- key englishAdventureV11/schemaVersion1, save-store.js, MP3ช้า41, PNG10, Phaser3.90.0และCSSคงbyteรอบ7p1.
- อัปเดตปุ่มหลายpointer/AudioContext lifecycle และรวมMIMEaudio/mp3แล้ว ไม่เพิ่มคำ/เปลี่ยนด่านหรือรางวัล.

## ตรวจระหว่างเผยแพร่

ก่อนmergeให้เทียบGit blobsทุกไฟล์กับชุดนี้และรัน263testsจากgit archive (เลี่ยงการแปลงCRLFของcheckout). หลังPagesสำเร็จ ตรวจruntime61+worker+manifest SHA-256, MIME, root URL, Settings61/61,เสียง41/41,Continue/reload/Dashboard. ห้ามseed/resetเซฟบนoriginจริง;ใช้fixtureในoriginแยกเท่านั้น. ระบุสิ่งที่ตรวจจากHTTP/Node/browserและสิ่งที่ยังไม่ได้ทดสอบจริงแยกกันในรายงานหลังเผยแพร่.

## ย้อนรุ่น

เก็บ archive/arcade-before-round8-20261208 และ ZIP English-Adventure-Arcade-Round7-Published-R7p1.zip เดิม. หากต้องย้อน ให้สร้างสาขาจากmainล่าสุด คืนruntimeรอบ7p1จากarchiveโดยรักษาorigin/keyและเซฟ ออกรหัสBUILD/cacheใหม่แล้วrebuildด้วยtools/build-offline.cjsและทดสอบก่อนmerge. ไม่force-pushmain ไม่ล้างlocalStorage/cache และไม่ลบworkerเพื่อย้อน. ผู้เล่นปิดทุกแท็บแล้วเปิดใหม่เพื่อให้workerเปลี่ยนตามปกติ. ยังไม่ทดสอบrollbackจริง.

## ข้อจำกัด

ยังไม่มีSafari/iPhone/iPadเครื่องจริง;ผลWindows/PointerEvent/APIจำลองไม่ใช้แทนสองนิ้วจริง,toolbar,safe-area,Airplane ModeหรือปิดเปิดSafari/OS. รายละเอียดในROUND8_REPORT.mdและSAFARI_DEVICE_CHECKLIST.md.
