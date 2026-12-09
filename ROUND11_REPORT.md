# English Adventure Arcade — รอบที่ 11 เสียงอ่านคำเต็ม

9 ธันวาคม 2026 · ชุดตรวจในเครื่อง **ยังไม่ push/deploy** · production ยังคงรอบ10

## ปัญหาและสิ่งที่แก้

ผู้ใช้แจ้งว่าเสียงคำศัพท์เร็วเกินไปและยืนยันว่าเป็น **เสียงอ่านคำเต็ม**. จึงเปลี่ยนMP3คำเดิม10คำ: CAT, DOG, FISH, APPLE, BEE, CAR, EGG, HAT, LION, MILK. ใช้Piper en_US-ljspeech-high v1.0.0 โมเดลเดิม ปรับlength_scaleให้ช่วงออกเสียงยาวขึ้นประมาณ30.6–38.6%เทียบรอบ10. คงsentence_silence0.15วินาที และวัดช่วงออกเสียงโดยหักquiet tailจริงออก ไม่ได้เพิ่มแต่ช่วงเงียบหรือแปลงplayback rateให้เสียงทุ้มลง.

นี่เป็นชุดใหม่ให้เจ้าของฟังตรวจ. ระยะเสียงที่ยาวขึ้นเป็นผลวัดทางเทคนิค ไม่ใช่ข้อพิสูจน์ว่าเด็กฟังชัดแล้ว. รายละเอียดรายคำอยู่ROUND11_PACE_DETAILS.md; metadata/hashเดิมอยู่audio/word-pace-baseline.json.

## สิ่งที่รักษาไว้

- A–Z26ไฟล์และวลีกิจกรรม5ไฟล์ตรงbyteรอบ10ทั้งหมด. ชื่ออักษร A=ay/I=eye/L=ell/Z=zee และgapสะกด350msเดิม. ไม่ได้แก้เสียงสะกดตามความเข้าใจแรกหลังเจ้าของชี้แจง.
- main.js, audio-controller.js, save-store.js, style.css, boot/scene loader, ภาพ13ไฟล์, PhaserและSWtemplate รวม52ไฟล์ที่คุ้มครองตรงbyteรอบ10. ระบบเกม ด่าน รางวัล สถิติ Mastery Continue/Replay และภาพรอบ9คงเดิม.
- key englishAdventureV11/schemaVersion1 และunknown fieldsเดิม. ไม่reset/migrateใหม่ ไม่ล้างcacheเก่า ไม่เปลี่ยนค่าvoiceName/rateที่บันทึกไว้. default rate.78เล่นMP3ที่1×; ผู้เล่นที่ปรับความเร็วเองยังใช้ค่านั้น.
- ไม่อ่าน/แก้ข้อมูลผู้เล่นproductionและไม่แตะworkspace/repositoryV8. โมเดล/เครื่องมือสร้างเสียงใช้สำเนาที่มีอยู่ในworkspaceArcade.

## ออฟไลน์และรุ่น

BUILD **1153-r11** / release **1153-r11-f768867e69bb9f48**; runtime64ไฟล์ รวม8,928,232bytes. Audio version **piper-ljspeech-word-pace-r11** เปลี่ยนทั้งURLqueryและaudio cache namespace เพื่อให้ใช้คำชุดใหม่ออนไลน์/ออฟไลน์ตรงกัน. ยังต้องเตรียมครบ41เสียงและ64ทรัพยากรจึงพร้อม. เก็บcacheรุ่นเก่า ไม่skipWaiting/บังคับreload. สร้างworkerและmanifestใหม่ด้วยtools/build-offline.cjs.

## ผลทดสอบจริง

| การตรวจ | ผลและขอบเขต |
|---|---|
| ฐานซอร์ส | ตรวจorigin/mainแบบอ่านอย่างเดียววันที่9ธันวาคม2026 = 146a630820543093b2cb4af6295c57cc27f1d313; สำเนาฐาน144ไฟล์ตรงhashเผยแพร่รอบ10 |
| Node regression | **295/295ผ่าน**, 0fail/skip; รวมเสียง/การยกเลิก/fallback/Safari stateจำลอง, cache upgradeจากr6, save/reward/Continue/Monster/ทบทวน |
| คำเต็มใหม่10คำ | hashและMPEGframesครบ; ช่วงออกเสียงยาวขึ้น30–40%, tailใกล้0.15s; 31เสียงที่เหลือตรงเดิม |
| เบราว์เซอร์ออนไลน์ | Windows Chromium158: decode/playcompletion/cachehash **41/41**, ไม่มีsystemfallback; APPLEสะกดตามลำดับ และcancelเสียงLIONได้ |
| เสียงจากแคช | สร้างcontrollerใหม่ ปิดfetchเสียงในfixture: decode/playcompletion/hash **41/41**, networkrequests0, APPLE/cancelผ่าน. ไม่ใช่AirplaneModeจริง |
| แคชเกมจริง | CacheStorageSHA256 **64/64**, workerควบคุมiframe, Settingsรายงานพร้อม64ไฟล์ |
| เซฟในเกม | rawfixtureที่มีcoins137/stars42/stage4/mastery/audioSettings/unknownfieldsตรงเดิมหลังเปิดเกมและตรวจcache. ใช้origin127.0.0.1:8778แยกจากproduction |
| เปิดใหม่เมื่อserverหยุด | ปิดแท็บทดสอบทั้งหมด หยุดNode server ยืนยันECONNREFUSED แล้วเปิดแท็บใหม่เข้าเมนู/Settings/ContinueCastlePath/reloadDashboardสำเร็จ |
| ข้อมูลหลังcold-open | Dashboardcoins137/stars42/words14/unlocked2/review8จาก10=80%/masteryเฉลี่ย62%ตรงfixture. ตรวจUIหลังcold-open ไม่ได้อ่านrawstorageหลังcoldอีกครั้ง |
| เสียงจากเกมcold-open | กดฟังAPPLEในSettingsขณะserverปิดได้โดยไม่มีerror; completion41ไฟล์ตรวจในharnessแยกด้านบน |
| Console | ไม่พบerror/warningที่เก็บได้ระหว่างharnessและContinueหลังcold-open |

ไฟล์เสียงผ่านการถอดรหัสและcompletionของAPIจริง แต่ยังไม่มีการฟังโดยมนุษย์ครบทุกคำ. ชุดก่อน–หลังCAT→APPLE→LIONสร้างจากMP3จริงที่1×และเว้นระหว่างคำ1วินาทีเท่ากัน แล้วencodeเป็นไฟล์ตัวอย่าง; MP3ในเกมสร้างโดยตรงจากWAVPiper.

ช่วงแรกbrowserเชื่อมต่อserverในsandboxไม่ได้. หยุดserverนั้นและเปิดเฉพาะloopbackด้วยสิทธิ์ที่เครื่องมืออนุญาตแล้วจึงตรวจสำเร็จ. หน้าerror data: ถูกbrowser policyกันการเลือก จึงใช้แท็บHTTPlocalhostใหม่หลังserverพร้อม. ไม่เปลี่ยนการตั้งค่าความปลอดภัยและไม่ข้ามคำสั่งหยุด. นี่เป็นปัญหาสภาพแวดล้อมทดสอบ ไม่ใช่ผลผ่าน/ไม่ผ่านSafari.

## ยังไม่ได้ทดสอบจริง

- SafariบนiPhone/iPad, คุณภาพ/ความชัดด้วยลำโพงหรือหูฟังของเด็ก, ความเหมาะสมของจังหวะโดยผู้เล่นจริง.
- การสลับแอป/สายเรียกเข้า/AudioContextจากOS, สองนิ้วจริง, toolbar/safe-area, AirplaneMode, ปิดเปิดแอปSafari/OS.
- อัปเกรดR10→R11บนproductionหรือหลายแท็บ/อุปกรณ์จริง; รอบนี้ไม่เผยแพร่. ผลcache upgradeเป็นNodefixture และcold-openเป็นlocalhostWindows.

## ไฟล์ที่แก้หรือเพิ่ม

| ส่วน | ไฟล์ |
|---|---|
| เสียง10คำ | audio/word-*.mp3 ทั้ง10ไฟล์เดิม |
| ดัชนี/ที่มา | audio/manifest.json, audio-manifest.js, audio/word-pace-baseline.jsonใหม่ |
| รุ่นและแคช | index.html, offline-client.js, tools/build-offline.cjs, service-worker.js, offline-manifest.json |
| เครื่องมือเสียง | tools/build-word-pace.cjsใหม่; generate-audio.cjsเรียกตัวใหม่; build-slow-audio.cjsรอบ6ป้องกันการย้อนทับเสียงคำใหม่ |
| ทดสอบ | audio-assets.test.cjsเพิ่มการวัดคำเต็ม/ตรวจ28ไฟล์นำเข้าที่คงเดิม; audio-cache-upgradeใช้cacheก่อนหน้าr6; testqueryให้ตรงr11; word-pace-manual.html/js, serve-round11.cjs และfixturesตัวอย่างก่อนปรับ3คำ |
| เอกสาร | AGENTS, PROJECT_CONTEXT, CHANGELOG, TEST_PLAN, VOCABULARY, ROUND11_REPORT และรายละเอียดจังหวะเสียง |

รายการครบพร้อมhash/ขนาดและเทียบฐานอยู่evidence/source-verification.json. เก็บZIPรอบ10Published/Reviewและรอบ9Reviewเดิม ไม่แก้ย้อนหลัง. sourceที่แก้คือwork/arcade-r11; ชุดส่งตรวจ outputs/round11/arcade.

## เปิดชุดตรวจ

แตกZIP เข้าarcadeแล้วรัน node tests/serve-round11.cjs เปิด http://127.0.0.1:8778/arcade/ . หน้าทดสอบอยู่tests/word-pace-manual.html ซึ่งอนุญาตเฉพาะport8778และใช้เซฟจำลอง มีbackuprawเดิมในoriginทดสอบ. อย่าใช้file://เพื่อตรวจServiceWorker. ทดสอบออฟไลน์ต้องเปิดออนไลน์และรอพร้อมครบก่อน.

สำหรับการสร้างเสียงใหม่ให้ใช้tools/generate-audio.cjsพร้อมARCADE_AUDIO_TOOLSที่มีPiper/model/lame; ไฟล์WAVออกในพื้นที่Arcade. การสังเคราะห์ซ้ำอาจให้byteต่าง ต้องrebuildmanifest/workerและทดสอบใหม่ ไม่ใช้แทนZIPที่ตรวจแล้วโดยไม่ตรวจhash.
