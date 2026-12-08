# รอบที่ 9 — ตัวละครและฉากแนวนิทานเด็ก

8 ธันวาคม 2026 (Asia/Bangkok). ชุดตรวจในเครื่อง ยังไม่push/deploy. ฐานremote/mainที่ตรวจแบบอ่านอย่างเดียว: 0040b64a41a54f9083db38b0acb28d7d42ebd80d. ใช้สำเนาใหม่ work/arcade-r9; เก็บต้นฉบับ production/ZIPรอบ8และงานเดิมไว้ทั้งหมด. BUILD 1153-r9p1; release 1153-r9p1-965a6ea43c7cd36d.

## สิ่งที่เปลี่ยน

- heroes.png: เด็กชายชุดฟ้าและเด็กหญิงชุดชมพู กระเป๋าเหลือง หน้ากลม/ดวงตาชัด ตัวละครทั้งสองยังใช้8เฟรมขนาดเดิมและท่าเดินเดิม.
- background.png และbackground-sky.png/background-cave.png/background-castle.png: สวนสดใส,สะพานฟ้า,ถ้ำคริสตัลสีอ่อน,สวนปราสาท แยกแต่ละด่าน. ภาพอยู่กับกล้องเต็ม16:9 จึงแสดงรายละเอียดครบโดยไม่เกิดรอยต่อภาพซ้ำ.
- monster.png: เพื่อนสีม่วงหูมน ไม่มีเขี้ยว; หน้าMonsterใช้ฉากสวนเดียวกับเกม.
- main.js: เปลี่ยนเฉพาะไฟล์/การวางภาพพื้นหลังและสีพื้น/แท่นถ้ำ. ตำแหน่งของสะสมและแท่น ขนาดhitbox แรงกระโดด ความเร็ว รางวัล ลำดับด่าน ระบบเรียนรู้และการบันทึกคงเดิม.
- style.css: สีปุ่ม/HUD/หน้าเลือกตัวละครอ่อนลง. ระหว่างตรวจพบlayoutเดิมบนแนวนอนจอเตี้ยตัดส่วนล่างฉากและปุ่มบังตัวละคร จึงจัดcanvasให้อยู่เหนือปุ่มและย่อแบบคงสัดส่วน ไม่ลดพื้นที่กด. เคารพprefers-reduced-motionสำหรับmascot.
- boot-loader.js, offline-client.js, index.html, tools/build-offline.cjs, service-worker.js, offline-manifest.json: เพิ่มภาพใหม่3ไฟล์และเปลี่ยนbuild/cache. Runtime64ไฟล์8,898,535bytes (~8.9MB); ภาพละเอียดทำให้ข้อมูลเพิ่มจากรอบ8. พร้อมออฟไลน์เมื่อครบ64/64เท่านั้น.
- tests/audio-assets.test.cjs, boot-offline-client.test.cjs, offline-game.test.cjs: ปรับexpectedbuild/จำนวนไฟล์ตามชุดใหม่. ปรับqueryของharnessรอบ8ในสำเนานี้ และเพิ่มvisual-round9-manual.html/jsกับserve-round9.cjsสำหรับพอร์ตทดสอบ8775. ไม่มีการลดเกณฑ์SHA256/MIMEหรือข้ามtests.
- AGENTS.md, PROJECT_CONTEXT.md, CHANGELOG.md, TEST_PLAN.md, ART_ASSETS.json, ART_PROMPTS.json และรายงานนี้บันทึกข้อกำหนด/ที่มาภาพ.

## รักษาระบบและข้อมูล

ตรวจ52ไฟล์save/audio/vendor/scene-loader/SWtemplateตรงbyteรอบ8 รวมMP3ช้า41ไฟล์. main.jsหลังตัดเฉพาะบรรทัดbackgroundและnormalizeสี/ชื่อภาพที่ตั้งใจเปลี่ยน ตรงซอร์สเดิมทั้งหมด จึงไม่มีการเปลี่ยนสูตรรางวัล physics hitbox control timer gate review หรือข้อมูลคำศัพท์. localStoragekey englishAdventureV11/schemaVersion1/unknownfieldsคงเดิม; ไม่มีreset/migrateใหม่. ไม่อ่านหรือเปลี่ยนเซฟproductionของผู้เล่น และไม่แตะV8. ภาพสร้างด้วยbuilt-in imagegen ไม่ใช่การนำโค้ดเกมอื่นมาผสม; manifestแสดงhashต้นทาง/ปลายทางและคำสั่งภาพอยู่ART_PROMPTS.json (prompt specifications).

## ทดสอบจริงในเครื่อง

| ประเภท | ผล |
|---|---|
| NodeบนWindows | 263/263ผ่าน,fail0/skip0 ครอบคลุมเสียง/เซฟเก่า/replay/rewards/Review/Monster/pointers/loader/offline/MIME/partial/quota/range/update |
| ตรวจbyte/ซอร์ส | 52ไฟล์สำคัญคงเดิม; logicนอกภาพในmainตรงเดิม; runtime64ไฟล์hashตรงmanifest |
| Windows Chromium158 ผ่านIAB | ภาพเด็กชายและเด็กหญิงครบ4ด่าน รวม8กรณี และบันทึกภาพcanvasจริง8ภาพ; rawเซฟfixtureตรงเดิมทุกกรณี |
| PointerEventจำลองกับPhaserจริง | เดินพร้อมกระโดด/ปล่อยทีละนิ้ว/pointercancel/blur/stale releaseครบ4ด่าน; rawfixtureตรงเดิม |
| Cache Storageจริง | SHA25664/64ตรงreleaseใหม่ รวมPNG13และMP3ช้า41 ไม่มีล้างแคชเก่า |
| เปิดใหม่ออฟไลน์ | ปิดแท็บเกมทดสอบทั้งหมด หยุดserver127.0.0.1:8775 เปิดแท็บใหม่/arcade/ได้,ContinueCastlePathพร้อมภาพใหม่และreloadผ่าน |
| ข้อมูลหลังcold start | Dashboard137เหรียญ42ดาว14คำ,ปลดล็อก3,Review80%,Mastery62%,Monster75%,Gate2คำ/ผิด99ตรงfixture. นี่เป็นUIหลังcoldstart; raw-byte checksทำในharnessก่อนหน้านั้น |
| จอจำลอง375×667 | canvasจบy561.33,controlsเริ่มy567.33จบ655.33 ไม่มีทับ;ปุ่มเดินสูง76px. Monsterตรวจภาพใหม่/ปุ่ม62pxในชุดก่อนปรับcanvas (MonsterCSSส่วนจัดจอไม่ได้เปลี่ยน) |
| จอจำลอง667×375 | หลังแก้canvasจบy281.33,controlsเริ่มy287.33จบ363.33 ปุ่มสูง64px ฉากทั้งหมดอยู่เหนือปุ่ม |
| จอจำลอง768×1024 | canvasจบy902,controlsเริ่ม908จบ1012 ไม่มีทับ |
| Console | ไม่พบerror/warnในlogที่อ่านจากหน้าเกมจริงทดสอบ รวมหลังเปิดใหม่ออฟไลน์ |

เสียงไม่ได้เปลี่ยนไฟล์หรือระบบ: ตรวจhash41ไฟล์และregressionเสียงทั้งหมด; กดAPPLEในSettingsเป็นsmoke ไม่มีerrorที่พบ แต่ไม่ได้ฟังประเมินคุณภาพครบ41ไฟล์รอบนี้. ไม่อ้างว่าNode mockหรือการกดปุ่มเท่ากับตรวจได้ยินเสียงครบ.

ระหว่างทำพบserverในsandboxรับconnectionแต่ไม่ตอบ แก้ด้วยserverlocalhostแบบhiddenนอกsandbox; ไม่เปลี่ยนnetwork/security settings. ภาพplatformที่ทดลอง2ตัวไม่ใช้ เพราะขอบโปร่งใสไม่ตรงแบบ คงstone-platform.pngเดิม. ออกรหัสr9p1หลังแก้layoutเพื่อแยกcacheชุดตรวจแรก ไม่บังคับactivateworker.

## ยังไม่ได้ทดสอบ

Safari/iPhone/iPadเครื่องจริง,สองนิ้วจริง,toolbar/safe-areaจริง,Airplane Mode,สลับแอป/รับสาย/Siri/ล็อกจอ,ปิดเปิดแอปSafari/OS,storage eviction/Private Browsing,เวลาโหลดบนเน็ตมือถือและmemory/performanceเครื่องเก่า,การอัปเกรดproductionจากR8บนทุกโปรไฟล์. ผลจอขนาดiPhone/iPadบนWindowsไม่ใช่ผลเครื่องจริง. ยังไม่เผยแพร่หรือทดสอบเว็บproductionของรอบ9.

## เปิดชุดตรวจ

แตกZIP เข้าโฟลเดอร์arcade แล้วรัน node tools/serve.cjs ตามคู่มือเดิม หรือ node tests/serve-round9.cjs 8775 แล้วเข้า http://127.0.0.1:8775/arcade/ . หน้าทดสอบtests/visual-round9-manual.htmlใช้เซฟจำลองเฉพาะoriginนี้ ห้ามใช้กับเซฟผู้เล่นจริง. ทดสอบNode: node --test tests/*.test.cjs . การเปิดindexด้วยfile://ไม่ใช่การทดสอบออฟไลน์ผ่านServiceWorker.

ก่อนเผยแพร่รุ่นนี้ต้องตรวจremoteอีกครั้งและใช้คำอนุมัติเผยแพร่สำหรับรอบ9 เก็บรุ่น8และURLเดิม. ไม่ต้องล้างข้อมูลเว็บไซต์เพื่อรับรุ่นใหม่. ตารางไฟล์เปลี่ยน/hashครบอยู่evidence/source-verification.json; รายการทดสอบอยู่evidence/tests.tap.
