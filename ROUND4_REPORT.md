# ผลงานรอบที่ 4 — English Adventure Arcade

6 ธันวาคม 2026 (Asia/Bangkok) • ฐาน V11.5.3 + รอบ1–3 • ชุดตรวจในเครื่อง

แก้ Accuracy, Timer และลำดับคำ Monster Escape แล้ว **157/157 tests ผ่าน** พร้อมตรวจbrowserตามรายละเอียดด้านล่าง ยังไม่มีcommit/push/deploy/merge และไม่แก้V8

GitHub main ที่ตรวจซ้ำคือ f98e2d8d7b36a6920cde805f128e75395557134f ชุดนี้รวมรอบก่อนและPiperครบ41ไฟล์ Buildยัง11.5.3; queryCSS/JS=1153-r4 ไม่ใช่releaseที่เผยแพร่แล้ว

## สูตร Dashboard

| ค่า | สูตร/ความหมายใหม่ | ตัวอย่างที่ตรวจ |
|---|---|---|
| ความแม่นยำทบทวน (Accuracy) | reviewCorrect ÷ reviewTotal ×100 ปัดจำนวนเต็ม | 8/10 =80%, 2/3 =67% |
| อัตราหนีสำเร็จ | monsterWins ÷ (wins+losses) ×100 | 9/(9+3) =75% |
| Gate | ผ่านกี่คำ / กดอักษรผิดกี่ครั้ง แยกหน่วย | 2คำ /99ครั้ง ไม่รวมเป็นAccuracy |

ถ้าไม่มีคำตอบ/รอบที่ตัดสินผล แสดง — แทนการตีความว่า0% มีตัวตั้ง/ตัวหารและสูตรให้ผู้ปกครองอ่าน ไม่มีการแก้หรือรีเซ็ตตัวนับเดิม การเปิดDashboardไม่เขียนเซฟ

Reviewที่เกิดก่อนเกมเริ่มบันทึกreviewTotal/reviewCorrectไม่สามารถคำนวณย้อนหลังได้ ค่านี้ใช้เฉพาะข้อมูลที่เคยบันทึก ไม่ใช่การวัดความรู้ทั้งหมดของเด็ก สูตรMasteryและรางวัลไม่เปลี่ยน

## Timer และการพัก Monster

- ให้16วินาทีที่กำลังเล่นจริงต่อการลองคำ; ใช้performance.nowกับdeadline อ่านเวลาใหม่ก่อนรับตัวอักษร จึงไม่ให้คำตอบที่มาหลังdeadlineชนะ แม้timercallbackช้า
- UIปัดเวลาเหลือขึ้นเป็นวินาที แถบอันตรายผูกกับเวลาเดียวกัน อัปเดตทุก100msและมีtimeoutตรงdeadline การไม่ตอบจะไม่แพ้ที่12s/เหลือ4อีกแล้ว
- ผิดเสียหัวใจ1ดวง ครบ3ครั้งแพ้ด้วยข้อความ “หัวใจหมดแล้ว”; เวลาเป็น0แพ้ด้วย “หมดเวลาแล้ว” กดถูก/ผิดไม่เปลี่ยนเวลาหรือแถบเวลา
- hidden/blur/pagehide พักเวลาและเสียง ต้องแตะ “เล่นต่อ” จึงเดินต่อ รักษาเศษเวลา ตัวเลือกที่ใช้แล้วและช่องที่ตอบไว้ ไม่มีคำเฉลยเพิ่ม
- พักช่วงหลังชนะ1100msก็ไม่เริ่มรอบใหม่เบื้องหลัง Resumeไปคำถัดไป/หน้าจบตามผลเดิม ไม่ให้รางวัลซ้ำ
- Home/Restartยกเลิกคิวและcallbackเก่า ปุ่มResume/Retryเก่าใช้generationป้องกันการเปลี่ยนรอบใหม่
- Reloadไม่เก็บเวลาหรืออักษรที่ตอบค้าง เริ่มการลองคำที่ยังไม่ผ่านใหม่16วินาทีตามกติกาเดิม โดยไม่มีรางวัลเพิ่มจากreload

เวลาในbrowserที่ค้าง/ถูกระบบหยุดจะอัปเดตเมื่อJavaScriptกลับมาทำงาน ไม่อ้างว่าสามารถวาดจอหรือเรียกcallbackระหว่างOSหยุดprocessได้ ต้องตรวจlifecycleบนSafariจริงอีกครั้ง

## ลำดับคำและเซฟ

สร้างคิว6คำครั้งเดียวต่อชุด เดินทีละคำตามWORDSเดิม ไม่คำนวณจากwordsที่เพิ่มหลังชนะซ้ำทุกข้อ

เซฟเริ่มต้น: **CAT → DOG → FISH → APPLE → BEE → CAR**; ชุดถัดไป: **EGG → HAT → LION → MILK → CAT → DOG** ภายในชุด6คำไม่มีคำซ้ำจากรายการเดิม10คำ

Retryใช้คำ/เลขรอบเดิม ชนะบันทึกmonsterNextWordเป็นIDคำถัดไปพร้อมยอด/สถิติในJSONเดียว Homeระหว่างหน่วงหรือreloadเปิดคำถัดไปได้ Gateที่เพิ่มwordsไม่เลื่อนcursorMonster เมื่อออกก่อนชนะจะลองคำเดิมอีกครั้ง

เซฟเก่าไม่มีcursorใช้words % WORDS.lengthเป็นจุดเริ่มตามแนวเดิมครั้งแรก ไม่พยายามเดาลำดับเก่าที่ไม่มีประวัติ ถ้าIDไม่รู้จักใช้fallbackเดียวกัน ฟิลด์อื่นคงอยู่

**save-store.jsไม่เปลี่ยน** key englishAdventureV11/schemaVersion=1, backup/protected mode/conflictและadventure ledgerรอบ3เดิม เพิ่มเพียงmonsterNextWordหลังชนะผ่านกลไกเก็บunknown fieldsที่มีอยู่ ยอดเหรียญ/ดาว/words, unlocked/mastery, สถิติ,stage/checkpoint,replayและaudioSettingsไม่ถูกล้าง

ถ้าstorageเขียนไม่สำเร็จ cursorและรางวัลยังอยู่ในmemoryพร้อมข้อความเตือน แต่diskยังเป็นเซฟก่อนหน้า บันทึกซ้ำเมื่อพร้อมจะเขียนทั้งคู่พร้อมกัน ไม่รับประกันการบันทึกเมื่อstorageปฏิเสธหรือล้างข้อมูล

## ไฟล์ที่เปลี่ยนเทียบรอบ 3

| ไฟล์ | เปลี่ยนอะไร |
|---|---|
| main.js | สูตร/ข้อความDashboard, คิวMonsterและcursor, timer/deadline, pause/resume, guardsปุ่มเก่า |
| index.html | ป้ายAccuracyและส่วนผลรายกิจกรรมพร้อมสูตร/cache query |
| style.css | เพิ่มResumeเข้าstyleปุ่มเต็มแถว44pxเดิม ไม่มีการย่อปุ่มอักษร |
| tests/helpers/game-harness.cjs | performance.nowจำลองตามclock; จำลองcallbackมาช้าได้ |
| tests/game-regression.test.cjs | ปรับกรณีแพ้เมื่อไม่ตอบจาก12เป็น16sตามกติกาใหม่ |
| tests/game-audio-integration.test.cjs | ปรับเวลาRetryเป็น16s |
| tests/dashboard-monster.test.cjs (ใหม่) | 30กรณีสูตร/เวลา/คิว/พัก/เซฟ |
| tests/learning-manual.html/.js (ใหม่) | fixturebrowserและหน้าอ่านเซฟ เฉพาะlocalhost:8767 |
| tests/monster-pause.html/.js (ใหม่) | iframeโหลดเกมจริงและปุ่มส่งblurจำลองสำหรับintegration/layout |
| เอกสาร6ฉบับ + ROUND4_REPORT.md | ข้อกำหนดถาวร สถานะและผลทดสอบ |

เทียบhash62ไฟล์ที่ต้องคงเดิมตรงทั้งหมด รวมsave-store, audio/MP3, PNG10ไฟล์ และtestsเซฟ/รางวัลรอบ3 โค้ดตั้งแต่World–Stage4/รางวัล/replayตรงรอบ3แบบbyteต่อbyte รวมWORDS/ภาพ/ประโยค/ลำดับเดิม ไม่เปลี่ยนPhaser3.90.0

## ผลอัตโนมัติที่รันจริง

Windows / Node v24.22.3; ใช้fixtures แยกจากเซฟผู้เล่น

| กลุ่ม | ผ่าน |
|---|---:|
| เซฟเดิม | 25 |
| เกม/Review/Gate/Monster/ทุกด่านในVM | 28 |
| เสียง controller/integration/assets | 36 |
| รางวัล/replay/migrationรอบ3 | 38 |
| Accuracy/Timer/คิวรอบ4 | 30 |
| รวม | **157/157** |

0fail/0skipped, syntax7ไฟล์และgit diff --checkผ่าน ดูevidence/tests.tap, verification.json

ชุดรอบ4ตรวจzero denominator/การปัดเศษ/ตัวนับคนละหน่วย, renderไม่เขียนเซฟ, legacyround-trip, 12s/16s/เส้นตายก่อน-หลัง, callbackล่าช้า, wrong3, pauseเศษเวลา/หลังชนะ/คำสุดท้าย, อักษรซ้ำ, staleResume/Retry/Home, คิวจากทุกจุดเริ่ม10คำ, Retry/reload/savefail/resetrestore

DOM/Phaser/clock/storageในชุดNodeเป็นการจำลอง ไม่ใช่Safariจริง ผลทดสอบเสียงเดิมผ่านอัตโนมัติ ไม่ได้ฟังประเมินเสียงรอบนี้

## ผล browser จริงและ integration จำลอง

ใช้เบราว์เซอร์ในแอปCodexบนWindows (ไม่ได้บันทึกเลขรุ่น) กับ127.0.0.1:8767 แยกจากoriginรอบก่อนและเกมจริง

**หน้าเกมโดยตรง:** Dashboardจากfixture137เหรียญ/42ดาว/words14 แสดงReview8/10=80%, Monster9/12=75%, Gate2คำ/ผิด99ครั้ง และMasteryเฉลี่ย62% หลังreloadเหมือนเดิม ค่าเซฟยังตรงfixture

Monsterเห็น16→4โดยยังมีปุ่มคำตอบและยังไม่แพ้ จากนั้น0พร้อม “หมดเวลาแล้ว”; Retryแล้วกดผิด3ครั้งเห็น “หัวใจหมดแล้ว” ขณะเวลายัง16 จึงบอกเหตุผลตรงกัน

เล่นครบCAT,DOG,FISH,APPLE,BEE,CARผ่านUIจริง ใช้P/PและE/Eแยกปุ่ม จบ6รอบแล้วreloadเปิดEGG สำเร็จ6/ดาว6/words6/cursor=eggบันทึกอยู่ การปล่อยEGGไม่ตอบระหว่างตรวจต่อเพิ่มแพ้1ครั้งตามเวลาปกติ ไม่ใช่รางวัลซ้ำ

Dashboardตรวจที่375×667 เลื่อนได้; Monster5ตัวหนึ่งแถวและช่องคำทำงานจริง ข้อความก่อนสำเร็จไม่มีคำเฉลยเต็ม

**iframeพร้อมblurจำลอง:** APPLEตอบA/Pก่อนพัก รอ17วินาทีแล้วUIยัง “16 • พัก” และAPเดิม Resumeเห็นA/Pปุ่มที่ใช้แล้วdisabled ส่วนPอีกปุ่มกดต่อจนผ่านAPPLEได้

| viewportภายในiframe | ปุ่มResume | ตำแหน่งขอบล่าง |
|---|---|---:|
| 375×500 | 339.33×44px | 456px |
| 568×320 | 343.29×44px | 239.5px |

นี่เป็นbrowserintegrationที่ส่งเหตุการณ์blurจำลอง ไม่ใช่สลับแอปบนโทรศัพท์จริง การเปิดอีกแท็บผ่านเครื่องมือไม่ได้ทำให้หน้าทดสอบเดิมพัก จึงไม่ใช้เป็นหลักฐานยืนยันbackgroundจริง

Consoleหน้าเกมโดยตรงที่อ่านเป็นerror/warnว่าง แต่แท็บiframeมีข้อความ MutationObserver.observe: parameter 1 is not of type Node สองครั้งระหว่างการนำทาง ไม่มีsourceURLจากเครื่องมือ ไม่พบMutationObserverในไฟล์โครงการ ยังยืนยันต้นทางไม่ได้ จึงเก็บเป็นข้อสังเกตของการทดสอบ ไม่อ้างว่าconsoleสะอาดทั้งหมด การPause/layout/Resumeตามรายการข้างบนตรวจผ่านแม้มีข้อความนี้

คืนviewport ปิดแท็บและหยุดserverแล้ว รายละเอียดevidence/browser-observations.json

## ยังไม่ได้ทดสอบ / งานค้าง

- SafariบนiPhone/iPadจริง: เปลี่ยนแอป/lockscreen/กลับหน้า/หมุนจอ/toolbar/safe-areaและสองนิ้วจริง
- เล่นStage1–4ด้วยphysicsจริงครบเส้นทางในรอบนี้ มีregressionจำลองและโค้ดไม่เปลี่ยนจากรอบ3
- เซฟผู้เล่นจริง, storageเต็มจริง/หลายแท็บแข่งเขียนจริง, ฟังเสียงโดยมนุษย์
- F16loader/CDN fallback และส่วนที่เหลือของF17ยังอยู่นอกงานรอบนี้

## วิธีตรวจชุด ZIP

แตกZIPแล้วเปิดterminalในarcade:

    node tools/serve.cjs
    node --test tests/*.test.cjs

เกมอยู่ http://127.0.0.1:8765 ใช้Ctrl+Cหยุดserver หากใช้fixtureให้เปิดserverด้วย node tools/serve.cjs 8767 แล้วเข้า /tests/learning-manual.html หน้านี้จงใจแทนkeyเซฟทดสอบและสำรองrawครั้งแรกที่englishAdventureV11.round4-manual-original ห้ามใช้originเซฟจริง

ตรวจPauseจำลองผ่าน /tests/monster-pause.html หรือ ?landscape=1 หลังเลือกfixture ควรทดสอบSafariจริงเพิ่มเติมก่อนเผยแพร่

ZIPรวมตัวเกมครบพร้อมรอบ1–3, เอกสาร, round4-code.diff และหลักฐาน/hash ไม่รวม.gitหรือโมเดลสร้างเสียง ชุดZIPรอบก่อนยังอยู่ ไม่มีpush/deploy
