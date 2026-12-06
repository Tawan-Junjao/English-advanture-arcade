/* Layout-only fixture. Vocabulary and progress in the real game are never changed. */
const length=Number(new URLSearchParams(location.search).get('letters'))||5;
const word={5:'APPLE',6:'BANANA',7:'RAINBOW',8:'ELEPHANT'}[length]||'APPLE';
document.querySelector('#monsterHomeBtn').onclick=()=>location.href='index.html';
document.querySelector('#monsterPic').textContent={5:'🍎',6:'🍌',7:'🌈',8:'🐘'}[length]||'🍎';
const slots=document.querySelector('#monsterSlots'),keys=document.querySelector('#monsterLetters');
if(length>=6){slots.classList.add('slots-'+length);keys.classList.add('keys-long');}
slots.innerHTML=[...word].map(()=>'<span class="slot"></span>').join('');
keys.innerHTML=[...word].map(letter=>'<button class="monster-letter">'+letter+'</button>').join('');
if(new URLSearchParams(location.search).has('retry'))keys.innerHTML='<button id="monsterRetry" class="monster-letter">ลองใหม่</button>';
if(new URLSearchParams(location.search).has('notice')){const n=document.querySelector('#audioNotice');n.hidden=false;n.textContent='แตะปุ่มฟังอีกครั้งเพื่อเปิดเสียง';}
function resize(){const h=visualViewport?.height||innerHeight;document.documentElement.style.setProperty('--visible-height',Math.round(h)+'px');document.body.classList.toggle('monster-compact',h<600);}
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);resize();
