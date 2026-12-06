# ผลงานรอบที่ 3 — English Adventure Arcade

6 ธันวาคม 2026 (Asia/Bangkok) • ชุดตรวจในเครื่อง • ฐาน V11.5.3 + รอบที่ 1–2

แก้รางวัลซ้ำหลัง reload และระบบเล่นซ้ำหลังจบครบ 4 ด่านแล้ว ผ่าน **127/127 automated tests** และตรวจ browser จริงบางเส้นทาง ยังไม่ push, deploy, merge หรือ commit ไม่แก้ repository/ไฟล์ V8

GitHub main ที่ตรวจซ้ำยังเป็น f98e2d8d7b36a6920cde805f128e75395557134f ชุดนี้รวมงานรอบ1–2และไฟล์ Piper เดิมครบ ยังแสดง Build11.5.3 ไม่ได้ประกาศ release ใหม่

## พฤติกรรมที่แก้

- เหรียญ Stage1–4, Checkpoint, หีบทั้ง2ด่าน, Gate และรางวัลจบด่าน มี ID ประจำจุด บันทึกว่ารับแล้วในรอบปัจจุบัน การกลับ Home/reload/Continue หรือ physics callback ซ้ำไม่เพิ่มรางวัลเดิม
- เหรียญที่เก็บแล้วไม่เกิดใหม่; หีบ/Checkpointที่รับแล้วแสดงสีที่เปิดแล้ว; ยังคงซ่อนเหรียญก่อนCheckpointและกลับ x1860 ตามเดิม
- รางวัลกับ ledger และด่านปลายทางบันทึกใน JSON เดียว ก่อนหน่วง700/1100msเพื่อเปลี่ยนฉาก Callbackของฉากเก่าถูกกันไม่ให้จ่ายรางวัลในฉากหรือรอบใหม่
- จบCastle Pathยังให้5ดาวครั้งเดียวและเก็บstage=5 จากนั้นเปิดหน้าจบหลัง1100ms; Homeระหว่างรอยกเลิกการเปลี่ยนหน้าได้ Continue/PLAYจากstage5เปิดหน้าจบ ไม่มีฉากStage5และไม่เปิดStage4ซ้ำ
- PLAYขณะยังไม่จบเลือกตัวละครแล้วไปด่านที่บันทึกไว้
- กด “ผจญภัยอีกครั้ง” → เลือกตัวละคร → เริ่มStage1รอบใหม่ เก็บรางวัลได้อีกครั้งอย่างตั้งใจ ย้อนกลับก่อนเลือกตัวละครได้โดยยังไม่เริ่มรอบ
- หากบันทึกเริ่มรอบใหม่ไม่ได้ จะคงเซฟและสถานะจบเดิม ไม่เปิดรอบใหม่ และแจ้งข้อผิดพลาด

## เซฟเดิมและข้อจำกัด migration

keyยังเป็น englishAdventureV11 และ schemaVersion=1 เพิ่มเฉพาะ adventure:{version:1,run:1,rewards:[]} กลไกสำรองrawก่อนmigration/reset/restoreและตรวจconflictจากรอบ1ยังอยู่ Ledgerเสีย/รุ่นอื่นไม่ถูกล้างแล้วเขียนทับ

Replayเปลี่ยนstage=1, checkpointReached=false, run+1 และ rewards=[] เท่านั้น พร้อมตัวละครที่เลือก ยอดเหรียญ/ดาว/words, unlocked/mastery, สถิติทั้งหมด, chestsOpened, audioSettings และunknown fieldsคงอยู่ lastPlayedเปลี่ยนเมื่อบันทึกสำเร็จ

**เซฟก่อนรอบ3ไม่เคยบันทึกเหรียญรายจุดและสถานะหีบถ้ำ** จึงยืนยันย้อนหลังได้เฉพาะ checkpointReached, chestsOpened>0ของหีบStage1 และfinishของด่านก่อนstageปัจจุบัน ของที่ไม่มีประวัติอาจรับได้อีกหนึ่งครั้งหลังอัปเกรดครั้งแรก จากนั้นจดจำและป้องกันซ้ำได้ ไม่มีการเดาหรือหักยอดสะสมย้อนหลัง

chestsOpenedยังนับเฉพาะหีบStage1สะสมตามความหมายเดิม หีบStage3ใช้stage3.chestแยกในledger จำนวนเหรียญ/ดาวรางวัล สูตรMastery/accuracy/คำที่เลือก/Timerbalance ไม่เปลี่ยน

เมื่อstorageเขียนไม่ได้ รางวัลที่เล่นได้ยังอยู่ในmemoryพร้อมledgerและมีข้อความเตือน Reloadก่อนบันทึกสำเร็จย่อมกลับไปเซฟล่าสุดที่เขียนได้ ไม่รับประกันการบันทึกเมื่อระบบจัดเก็บปฏิเสธหรือผู้ใช้ล้างstorage การตรวจconflictหลายแท็บยังไม่ใช่atomic lock

## ไฟล์ที่เปลี่ยนเทียบรอบ 2

| ไฟล์ | สิ่งที่แก้ |
|---|---|
| main.js | claimReward/collectCoin, IDsและscene guards, โหลดสถานะหีบ/Checkpoint, finish/replay/completed และPLAY/Continue |
| save-store.js | adventure defaults/validation, migrationแบบเพิ่มข้อมูลและรักษาต้นฉบับ |
| index.html | หน้าจบ ปุ่มเล่นซ้ำ คำอธิบายเลือกตัวละคร และquery1153-r3 |
| tools/serve.cjs | เลือกพอร์ตได้สำหรับoriginทดสอบ ค่าเดิม8765และbindเฉพาะ127.0.0.1 |
| tests/game-regression.test.cjs | เปลี่ยนความคาดหวังContinuestage5ให้เป็นหน้าจบแทนบั๊กStage4เดิม |
| tests/adventure-progress.test.cjs (ใหม่) | 24กรณีรางวัล/reload/replay/เซฟล้ม/restore |
| tests/adventure-save.test.cjs (ใหม่) | 14กรณีmigration/ledgerผิดรูปแบบ/ข้อมูลที่ไม่รู้จัก |
| tests/adventure-manual.html/.js (ใหม่) | fixturebrowserแยกoriginและหน้าอ่านค่าเซฟทดสอบ |
| AGENTS, PROJECT_CONTEXT, CHANGELOG, AUDIT_REPORT, TEST_PLAN, VOCABULARY | กติกาถาวรและสถานะรอบ3 |
| ROUND3_REPORT.md (ใหม่) | รายงานฉบับนี้ |

ตรวจhash58ไฟล์ที่ต้องคงเดิมตรงกับรอบ2: CSS, README, audio-controller/index/manifest/MP3ทั้งหมด, PNG10ไฟล์และgame harness คำศัพท์10คำ/ประโยค/ลำดับตรงเดิม ไม่มีการคัดลอกซอร์สV8

## ผลทดสอบอัตโนมัติที่รันจริง

Windows / Node v24.22.3 ใช้fixtures ไม่ใช่เซฟผู้เล่นจริง

| กลุ่ม | ผ่าน |
|---|---:|
| เซฟเดิม | 25 |
| เกม/Review/Gate/Monster/ทุกด่านในVM | 28 |
| เสียง controller/integration/assets | 36 |
| รางวัลและreplayรอบ3 | 24 |
| migration/ledgerรอบ3 | 14 |
| รวม | **127/127** |

0fail/0skipped; syntax6ไฟล์และgit diff --checkผ่าน ผลดิบอยู่evidence/tests.tap และverification.json

ทดสอบเหรียญซ้ำทุกด่านหลังreload, รางวัลCheckpoint/หีบ, ยอด+ledgerบันทึกพร้อมกัน, จบด่าน/จบเกมและHomeระหว่างหน่วง, callbackเก่าข้ามrun, PLAYตามด่าน1–4, deliberate replayสองรอบ, กดยกเลิก/กดซ้ำ, พื้นที่เต็ม/ข้อมูลอีกแท็บ, reset→restoreและเซฟเก่าstage1–5รวมค่าเสียง/unknown fields

ผลทุกด่านข้างต้นใช้DOM/Phaser/clock/storageจำลอง ไม่ใช่เล่นด้วยphysicsจริงครบ4ด่าน การทดสอบเสียงเดิมผ่านอัตโนมัติ แต่ไม่ได้ฟังเสียงหรือเล่นA–Zใหม่ในbrowserรอบนี้

## ผล browser จริง

เบราว์เซอร์ในแอปCodexบนWindows กับ http://127.0.0.1:8766 ไม่ได้บันทึกเลขรุ่น ไม่ใช่Safari ใช้fixture137เหรียญ/42ดาว/words14และข้อมูลเรียนรู้ที่กำหนดไว้

1. เซฟstage5 → Continue → หน้าจบ; reload → PLAY → หน้าจบ ยอด137/42เดิม ไม่มีฉากStage4ขึ้น
2. Replay → ย้อนกลับ → Continue ยังคงหน้าจบและยอดเดิม
3. Replay → เลือกเด็กชาย → PhaserStage1เริ่มต้นจริง; อ่านเซฟผ่านหน้าfixtureพบstage1, run2, checkpointfalse, rewardsว่าง ยอด137/42/words14, unlocked3คำ, Mastery80/45/60, สถิติและPiperเดิมครบ
4. โหลดเซฟStage1ที่ผ่านCheckpointแล้ว → Continueเห็นตัวละครหญิงที่Checkpoint; reloadแล้วContinueอีกครั้ง ดาวยัง42/เหรียญ137 ไม่มีดาวCheckpointเพิ่ม
5. โหลดเซฟStage3 → PLAY → เลือกเด็กหญิง เปิดStone Caveจริง; หลังโหลดฉากยอด137/42 และเซฟstage3 พร้อมledgermigrationถูกต้อง
6. หน้าจบตรวจviewport375×667,320×568,568×320,768×1024 ปุ่มreplayสูง53.33px กว้างอย่างน้อย242.67px หน้าจอแนวนอนเตี้ยมีscrollและกดHomeได้; ไม่ได้อ้างว่าทุกปุ่มอยู่ในviewportโดยไม่ต้องเลื่อน
7. consoleerror/warnที่อ่านช่วงทดสอบว่าง; คืนviewportและปิดแท็บทดสอบแล้ว

HTTPhelperที่แนบตรวจ200สำหรับหน้าเกม, fixtureHTML/JSและMP3 พร้อมaudio/mpegถูกต้อง หลักฐานevidence/preview-server.json รายละเอียดbrowserอยู่evidence/browser-observations.json

## ยังไม่ได้ทดสอบ

- Safari/iPhone/iPadจริง, toolbar/safe-area, หมุนจอและสองนิ้วจริง
- เดิน/กระโดดเก็บของและจบครบ4ด่านด้วยphysicsจริง; browserรอบนี้เปิดStage1/3และทดสอบUI ส่วนรางวัลทุกด่านใช้simulation
- เซฟผู้เล่นจริง, storageเต็มจริง/หลายแท็บแข่งเขียนจริง, เสียงที่ฟังโดยมนุษย์
- F13accuracy, F14Monsterbalance, F15ลำดับคำ, F16loaderยังไม่แก้ในขอบเขตนี้

## วิธีตรวจ ZIP

แตกZIP เปิดterminalในarcade แล้วรัน node tools/serve.cjs เปิด http://127.0.0.1:8765 ใช้Ctrl+Cหยุด รันtestsด้วย node --test tests/*.test.cjs

ถ้าต้องการทดสอบfixture ให้ใช้ node tools/serve.cjs 8766 และเปิด /tests/adventure-manual.html เฉพาะoriginทดสอบ หน้าfixtureจงใจแทนที่keyเซฟทดสอบและสำรองrawครั้งแรกไว้ในenglishAdventureV11.round3-manual-original ห้ามใช้กับoriginที่มีเซฟจริง

ZIPมีตัวเกมครบรวมรอบ1–2, เอกสาร, round3-code.diff และหลักฐาน/hash ไม่รวม.gitหรือโมเดลสร้างเสียง114MB ชุดรอบก่อนยังเก็บไว้ ไม่มีpush/deploy
