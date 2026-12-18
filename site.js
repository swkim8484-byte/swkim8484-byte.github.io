(()=>{
'use strict';
const page=document.body.dataset.page, press=page==='press', game=page!=='studio', base=game?'../':'', path=base+'assets/';
const ko=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)==='ko'; 
const txt=(en,kr)=>ko?kr:en,lang=ko?'?lang=ko':'';
const dinoTitle=txt('Dino Rumble','디노 럼블');
const studio=base+'index.html'+lang;
const email='swkim8484@gmail.com';
document.documentElement.lang=ko?'ko':'en';
const svg=(path,view='0 0 24 24',extra='')=>`<svg viewBox="${view}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${path}</svg>`;
const arrow=svg('<path d="M4 12h16m-7-7 7 7-7 7"/>');
const upRight=svg('<path d="M5 19 19 5M5 5h14v14"/>');
const down=svg('<path d="M12 4v16m-6-6 6 6 6-6"/>');
const pin=svg('<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 0h5v1h2v2h1v5h-1v1H9v1H8v1H7v1H6v1H5v-1H4v-1H3v-1H2V9H1V8H0V3h1V1h2zm1 3v1H3v2h1v1h3V6h1V4H7V3z"/>','0 0 11 13');
const star=svg('<path fill="currentColor" stroke="none" d="M5 0h2v3h1v1h1v1h3v2H9v1H8v1H7v3H5V9H4V8H3V7H0V5h3V4h1V3h1z"/>','0 0 12 12');
const flower=svg('<path fill="#eaa538" stroke="none" d="M4 0h4v3h3v1h1v4h-1v1H8v3H4V9H1V8H0V4h1V3h3z"/><path fill="#ffe585" stroke="none" d="M4 4h4v4H4z"/>','0 0 12 12');
const heart=svg('<path fill="currentColor" stroke="none" d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V1h1z"/><path stroke="none" fill="#fff2ff" d="M1 2h1V1h1v1H2v1H1z"/>','0 0 11 10');
const play=svg('<path d="m7 4 13 8-13 8z" stroke-width="2" fill="currentColor"/>');
const plan=svg('<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v3M8 21h8"/>');
const close=svg('<path d="m5 5 14 14M19 5 5 19"/>');
const burger=svg('<path d="M3 6h18M3 12h18M3 18h18"/>');
const globe=svg('<circle cx="12" cy="12" r="9.7"/><ellipse cx="12" cy="12" rx="4" ry="9.7"/><path d="M2.5 12h19"/>');
const project=page==='orbit'||page==='dj'?makeShowcase({ko,txt,play,down,close,upRight,star}):null;
document.title=project?project.title+' · GlowPulse':press?txt('Dino Rumble Press Kit · GlowPulse','디노 럼블 프레스킷 · 글로우펄스'):game?dinoTitle+' · '+txt('GlowPulse','글로우펄스'):txt('GlowPulse Studio · Games, apps and stickers','글로우펄스 스튜디오 · 게임, 앱, 이모티콘');
const brand=`<a class="brand" href="${studio}" aria-label="GlowPulse"><img src="${path}pulse.svg" alt="" width="44" height="44">GlowPulse</a>`;
const links=project?`<a href="${studio}#in-development">${txt('All work','전체 작품')}</a><a href="#gameplay">${txt('Gameplay','플레이 영상')}</a><a href="#scenes">${txt('Screenshots','게임 화면')}</a>`:press?`<a href="${studio}#in-development">${txt('All work','전체 작품')}</a><a href="index.html${lang}">${dinoTitle}</a><a href="press.html${lang}" aria-current="page">${txt('Press kit','프레스킷')}</a>`:game?`<a href="${studio}#in-development">${txt('All work','전체 작품')}</a><a href="#herd">${txt('Dinosaurs','공룡 소개')}</a><a href="#gameplay">${txt('Gameplay','플레이 영상')}</a><a class="nav-kit" href="press.html${lang}">${txt('Press kit','프레스킷')}</a>`:`<a href="#in-development">${txt('In development','개발 중')}</a><a href="#works">${txt('Work','작품')}</a><a href="#about">${txt('Studio','스튜디오')}</a>`;
const header=`<header><div class="wrap top">${brand}<nav id="mainNav" aria-label="${txt('Main','주 메뉴')}">${links}<a href="#contact" class="mobile-contact">${txt('Contact','문의')}</a></nav>
<div class="tools"><div class="lang">${globe}<a class="switch" href="?lang=en" lang="en" ${ko?'':'aria-current="true"'}>EN</a><span></span><a class="switch" href="?lang=ko" lang="ko" ${ko?'aria-current="true"':''}>KO</a></div>
<a class="contact-link" href="#contact">${txt('Contact','문의하기')} ${upRight}</a>
<button class="mob" aria-controls="mainNav" aria-expanded="false" aria-label="${txt('Menu','메뉴')}">${burger}</button></div></div></header>`;
const footer=`<footer id="contact"><div class="wrap">
<div class="collab"><div><div class="eyebrow">${star} ${txt('GET IN TOUCH','연락처')}</div>
<h2>${txt('Say hello.','편하게 연락 주세요.')} <i>${heart}</i></h2></div>
<a class="email" href="mailto:${email}">${email} ${upRight}</a></div>
<div class="fine">${brand}<span>© 2026 GlowPulse Studio</span><a href="https://www.notion.so/Privacy-Policy-2815e5ca5464808eb1abf8ef8fff0446" rel="noreferrer" target="_blank">${txt('Privacy policy','개인정보 처리방침')}</a></div></div></footer>`;
const logo=`<img alt="${dinoTitle}" class="logotype" src="${path}dinolike.svg?v=rumble1">`;
const label=x=>Array.isArray(x)?txt(...x):x;
const types={all:['All','전체'],game:['Games','게임'],app:['Apps','앱'],sticker:['Stickers','이모티콘']};
const workPic=w=>{
 const isSet=w.kind==='sticker';
 const images=w.images.map(im=>`<img src="${path}works/${im}" alt="" draggable="false">`).join('');
 return `<span class="workpic art-${w.id} ${isSet?'stripart':''}">${images}${w.id==='catdiary'?'<b>My Cat<br>Diary</b>':''}${w.id==='brick'?'<b>Cozy<br>Brick</b>':''}</span>`
};
const packLinks=w=>`<div class="pack-links">${w.stores.map(([platform,store,apps])=>
 `<section><h3>${platform}<span>${store}</span></h3>
 ${apps.map(([icon,title,url])=>`<a href="${label(url)}" target="_blank" rel="noopener noreferrer" aria-label="${title} · ${store}"><img src="${path}works/packs-${icon}.webp" alt="" width="48" height="48">${title}${upRight}</a>`).join('')}</section>`
 ).join('')}</div>`;
const lnk=w=>`<span class="workhead"><strong>${label(w.name)}</strong>${w.slug?arrow:upRight}</span><span class="lead">${label(w.lead)}</span>`;
const workCard=w=>`<li data-kind="${w.kind}">${w.slug?`<a class="work" href="${w.slug}/${ko?'ko.html':'index.html'}">${workPic(w)}${lnk(w)}</a>`:`<button class="work" data-piece="${w.id}" aria-haspopup="dialog">${workPic(w)}${lnk(w)}</button>`}</li>`;
const stars=svg('<path stroke="none" fill="currentColor" d="M12 0 Q13.4 10.6 24 12 Q13.4 13.4 12 24 Q10.6 13.4 0 12 Q10.6 10.6 12 0Z"/>');
const home=game?'':`<main class="studiohome">
<section class="intro" aria-labelledby="manifest"><div class="wrap">
<div class="sweep"><div class="signal">${svg('<path d="M0 12h11l4-6 6 15 7-19 5 13 4-5 3 2h10"/>','0 0 50 24')} GLOWPULSE STUDIO</div>
<h1 id="manifest">${txt('Your kind of fun.', '마음이 뛰는 순간은')}<br><em>${txt('Your own beat.','저마다 다르니까.')}</em></h1>
<p class="motto" lang="en">Where Ideas Glow, Fun Pulses.</p>
<a class="browse" href="#in-development">${txt('Explore our work','작품 둘러보기')} ${down}</a></div>
<div class="cast"><img src="assets/studio.png" alt="${txt('The Cozy Kitty cat, DinoDoku dinosaur, Seolgi and Happy Slime floating around the Tetra Block planet.','테트라 블록 행성 위에 모인 코지 키티, 디노도쿠, 설기와 해피슬라임')}"></div></div></section>
<section id="in-development" class="shelf" aria-labelledby="development-title"><div class="wrap">
<div class="shelf-head"><h2 id="development-title">${txt('In development','개발 중인 게임')}<i>${stars}</i></h2></div>
<ul class="projects">${inDevelopment.map(workCard).join('')}</ul>
</div></section>
<section id="works" class="shelf"><div class="wrap">
<div class="shelf-head"><h2>${txt('More work','다른 작품')}<i>${stars}</i></h2>
<div class="filters" role="group" aria-label="${txt('Filter work','종류별로 보기')}">${Object.entries(types).map(([k,t])=>`<button aria-pressed="${k==='all'}" data-show="${k}">${label(t)}<small>${k==="all"?portfolio.length:portfolio.filter(w=>w.kind===k).length}</small></button>`).join('')}</div></div>
<ul class="works"></ul><div class="pagination" role="group" aria-label="${txt('Browse pages','작품 페이지')}"></div>
</div></section>
<section class="profile" id="about"><div class="wrap"><div class="mark"><img src="assets/works/full.png" alt="GlowPulse Studio"></div>
<div class="statement"><div class="signal">${stars} ${txt('ABOUT THE STUDIO','스튜디오 소개')}</div>
<h2>${txt('A more playful world.','세상을 더 즐겁게.')}</h2>
<p>${txt('“You’re going to love this.” We want to make the kind of thing that brings someone to mind the moment it makes you smile.','“이거 봐, 너도 좋아할 것 같아.”<br>혼자 웃다가 문득 누군가에게 보여 주고 싶어지는 순간. 글로우펄스는 그런 순간을 만들고 싶습니다.')}</p>
<p>${txt('We’ll keep creating characters you grow attached to and building worlds you can explore together. Our hope is that people of all ages, wherever they live, will find their own kind of fun and pass it on.','오래 곁에 두고 싶은 캐릭터를 키우고, 함께 모험할 수 있는 세계를 넓혀 가겠습니다. 나이도, 쓰는 말도 다른 사람들이 저마다 좋아하는 방식으로 즐거움을 나눌 수 있도록요.')}</p></div>
</div></section>
<dialog class="work-detail" aria-labelledby="work-title"><form method="dialog"><button class="x-detail" aria-label="${txt('Close','닫기')}">${close}</button></form><div id="piece"></div></dialog>
</main>`;


const herd=[
 ['yellow','Yellow','노랑이','Melee · Blunt','근접 · 타격','A tiny dinosaur that leads with its head. Send a few together to keep one big target busy.','머리로 콩콩 들이받아요. 여러 마리가 함께 달려들면 큰 적 하나를 붙잡아 둘 수 있어요.'],
 ['green','Green','초록이','Ranged · Pierce','원거리 · 찌르기','Green pauses to fire a bone spine through the front line. It passes through friends and hits the first enemy in its path.','앞줄 뒤에서 잠깐 멈춰 뼈가시를 쏴요. 아군은 그대로 통과하고 처음 만나는 적에게 꽂혀요.'],
 ['purple','Purple','보라','Melee · Bite','근접 · 물기','When an enemy is low on health, Purple leaps in for a finishing bite. Even a ledge can’t keep it away.','체력이 떨어진 적을 보면 단숨에 뛰어들어 물어요. 한 단 높은 턱도 가볍게 뛰어넘어요.'],
 ['armor','Young Armored Dino','어린 장갑 공룡','Melee · Blunt  /  Ice shield','근접 · 타격  /  얼음 방패','An ice shield circles a teammate and breaks to soften a hit. With the right mutation, it can protect a second friend too.','친구 곁을 도는 얼음 방패가 깨지며 피해를 줄여 줘요. 돌연변이를 배우면 옆 동료까지 한 번 더 지킬 수 있어요.'],
 ['giant','Young Giant','어린 거대 공룡','Melee · Blunt  /  Fire breath','근접 · 타격  /  불숨','Count the glowing spines on its back. When all three light up, it breathes fire into the crowd.','등돌기 세 개에 차례대로 불이 들어와요. 세 개가 다 차면 적이 몰린 쪽으로 불숨을 뿜어요.'],
 ['bary','Baryonyx','바리오닉스','Melee · Slash  /  Healer','근접 · 베기  /  식물 치유','Baryonyx tosses a seed to the nearby friend with the lowest health percentage. Four flowers bloom as the friend heals.','주변에서 남은 체력 비율이 가장 낮은 동료에게 씨앗을 던져요. 동료의 발밑에 꽃 네 송이가 피어나며 체력을 회복해요.']
];
const sprite=(id)=>`<span class="sprite ${id}"><img draggable="false" alt="" src="${path+id}.png"></span>`;
const gameShot=id=>path+id+'.png'+(id==='title'?'?v=rumble1':'');
const shots=[['command','Lead the pack','무리 지휘'],['team','A clash in the meadow','초원에서의 전투'],['title','Title screen','타이틀 화면']];
const downloadIcon=svg('<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>');
const pressPage=()=>{
 const {items,about,mb}=kitData,copy=about[ko?0:1];
 const link=(n,tag)=>`<a href="${items[n][0]}" download="${items[n][1]}" aria-label="${items[n][ko?2:3]} ${tag} ${txt('download','다운로드')}">${tag} ${downloadIcon}</a>`;
 const row=(n,tag)=>`<div><strong>${items[n][ko?2:3]}</strong>${link(n,tag)}</div>`;
 const back=`<a class="press-back" href="index.html${lang}">${arrow} ${txt('Back to Dino Rumble','디노 럼블 소개')}</a>`;
 return `<main class="press">
 <section class="kit-intro"><div class="wrap">
 <div class="kit-words">${back}<h1>${txt('Dino Rumble Press Kit','디노 럼블 프레스킷')}</h1>
 <div class="kit-facts">${copy[2]}</div><p>${txt('Pick your herd, lead the hunt, and evolve your dinosaurs together. Each species brings a different tactic to the fight.','공룡마다 싸우는 방식이 다릅니다. 나만의 무리를 꾸리고 사냥을 지휘하며, 유전자를 강화해 같은 종의 공룡을 함께 키우세요.')}</p>
 <a class="action kit-zip" href="media/DinoLike-Press-Kit.zip?v=rumble1" download="Dino-Rumble-Press-Kit.zip">${downloadIcon} ${txt('Download press kit','프레스킷 전체 받기')} <small>ZIP · ${mb} MB</small></a></div>
 <figure><img src="../assets/meadow-herd.webp?v=topview4" alt="${txt('A top-down view of Yellow leading Green and Purple across the meadow','위에서 내려다본 초원길과 대장 노랑이를 따라가는 초록이와 보라')}"><figcaption>${row(4,'PNG')}</figcaption></figure></div></section>
 <section class="kit-files wrap">
 <h2>${flower} ${txt('Screenshots','게임 스크린샷')}</h2>
 <p class="hint">${txt('Captured during development','개발 중인 게임 화면')} · 640 × 480 / 1920 × 1080</p>
 <div class="kit-shots">${[0,1,2,3].map(i=>`<figure><a href="${items[i][0]}" target="_blank" rel="noopener" aria-label="${items[i][ko?2:3]} ${txt('open full size','원본 보기')}"><img src="${items[i][0]}" alt="${items[i][ko?2:3]}"></a><figcaption>${row(i,'PNG')}</figcaption></figure>`).join('')}</div>
 <div class="kit-more"><div>
 <h2>${flower} ${txt('Gameplay','플레이 영상')}</h2>
 <video controls playsinline muted preload="none" poster="../assets/meadow.png" src="../assets/meadow.mp4" aria-label="${txt('Meadow gameplay','초원 플레이 영상')}"></video>
 <div class="video-cap">${row(5,'MP4')}</div></div>
 <div><h2>${flower} ${txt('Logos','로고')}</h2>
 <div class="logos"><figure><span>${logo}</span><figcaption><div><strong>${dinoTitle}</strong>${link(6,'PNG')}${link(7,'SVG')}</div></figcaption></figure>
 <figure><span><img src="../assets/works/full.png" alt="GlowPulse Studio"></span><figcaption><div><strong>GlowPulse</strong>${link(8,'PNG')}</div></figcaption></figure></div></div></div>
 <article class="kit-brief"><div><h2>${flower} ${txt('About the game','게임 소개')}</h2><p class="hint">${txt('Developer','개발')} · GlowPulse Studio</p>
 <div class="kit-text-links"><a href="media/DinoLike-KO.txt?v=rumble1" download="Dino-Rumble-KO.txt" lang="ko">한글 소개 ${downloadIcon}</a><a href="media/DinoLike-EN.txt?v=rumble1" download="Dino-Rumble-EN.txt" lang="en">English ${downloadIcon}</a></div></div>
 <div><p>${copy[4]}</p><p>${copy[5]}</p></div></article>
 </section></main>`
};
const pressBar=`<a class="kit-entry" href="press.html${lang}"><span>${flower} ${txt('Dino Rumble Press Kit','디노 럼블 프레스킷')}</span><span>${txt('Logos, screenshots and video','로고, 스크린샷, 영상 받기')} ${arrow}</span></a>`;

const gameView=`<main><section class="hero valley"><div class="scenery"></div><div class="wrap"><div class="copy">
<h1>${logo}</h1>
<h2>${txt('Tiny dinos. Big tactics.','작은 공룡들의 커다란 작전.')}</h2>
<p>${txt('Lead your herd in real time. Choose who fights up front, who covers the flank, and how each species evolves.','공룡 무리를 실시간으로 지휘하세요. 앞장설 공룡과 뒤를 지킬 동료를 고르고, 유전자를 강화해 나만의 사냥법을 찾아보세요.')}</p>
<div class="actions"><button class="action play-now">${play} ${txt('Watch gameplay','플레이 영상 보기')}</button><a href="#herd" class="herd-link">${txt('Meet the herd','공룡 만나기')} ${down}</a></div>
</div></div><span class="edge"></span></section>
<section class="bestiary" id="herd"><div class="wrap">
<div class="guide-title"><h2>${flower} ${txt('Meet the herd','공룡을 소개할게요')} ${flower}</h2></div>
<div class="picker" role="group" aria-label="${txt('Choose a dinosaur','공룡 선택')}">${herd.map(([id,n,k],i)=>`<button class="pick" data-id="${i}" aria-pressed="${i===0}" aria-label="${txt(n,k)}">${sprite(id)}</button>`).join('')}</div>
<article class="specimen" aria-live="polite"></article></div></section>
<section class="gameplay" id="gameplay"><div class="wrap">
<div class="reel">
<button class="play-now still" aria-label="${txt('Watch gameplay','실제 플레이 영상 재생')}"><img src="${path}meadow.png" alt="${txt('Meadow gameplay','초원 전투 플레이')}"><b>${play}</b><small>00:06</small></button>
<div class="reel-text"><div class="eyebrow">${star} ${txt('GAMEPLAY','플레이 영상')}</div>
<h2>${txt('Lead the hunt.','사냥을 지휘하세요.')}</h2>
<p>${txt('Charge in with Yellow while Green fires from behind. Spend a gene point on Green and every Green in the herd grows stronger.','노랑이가 달려드는 동안 초록이는 뒤에서 뼈가시를 쏴요. 초록이에게 유전자 포인트를 쓰면 무리의 모든 초록이가 함께 강해져요.')}</p>
<div class="details">${plan} PC <span>/</span> ${txt('Real-time strategy','실시간 전략')} <span>/</span> ${txt('In development','개발 중')}</div></div></div>
<div class="strip">${shots.map(([id,n,k],i)=>`<button data-photo="${i}"><img alt="${txt(n,k)}" src="${gameShot(id)}"><span>${txt(n,k)} ${upRight}</span></button>`).join('')}</div>
${pressBar}</div></section>
<dialog id="player" aria-label="${txt('Dino Rumble media','디노 럼블 미디어')}"><div class="modal-title"><span></span><button aria-label="${txt('Close','닫기')}">${close}</button></div><div class="view"></div></dialog></main>`;
const root=document.querySelector('#site');root.innerHTML=header+(project?project.html:press?pressPage():game?gameView:home)+footer;
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
all('.switch').forEach(el=>{el.addEventListener('click',()=>{el.href=el.getAttribute('href')+location.hash})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&q('.mob').getAttribute('aria-expanded')==='true')q('.mob').click()});
const menu=q('.mob');menu.onclick=()=>{let state=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(state));q('#mainNav').classList.toggle('open',state);menu.innerHTML=state?close:burger};
q('#mainNav').onclick=()=>{if(menu.getAttribute('aria-expanded')==='true')menu.click()};
if(press){
  return;
}

if(!game){
 const dialog=q('.work-detail'), piece=q('#piece'), grid=q('.works'), pager=q('.pagination');
 const size=12;
 let which='all', current=1;
 const pageURL=(mode,num)=>'#works'+(mode==='all'&&num===1?'':'-'+mode+'-'+num);
 const filter=(mode,page=1,jump=false)=>{
   which=mode;
   const pool=portfolio.filter(w=>mode==='all'||mode===w.kind);
   const count=Math.ceil(pool.length/size);
   current=Math.min(count,Math.max(1,page));
   all('[data-show]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.show===mode)));
   grid.innerHTML=mode==='sticker'?
     `<li class="packs-panel">${workPic(pool[0])}<div><h3>${label(pool[0].name)}</h3><p>${label(pool[0].about)}</p>${packLinks(pool[0])}</div></li>`:
     pool.slice((current-1)*size,current*size).map(workCard).join('');
   pager.hidden=count<=1;
   pager.innerHTML=count===1?'':`<button data-page="${current-1}" aria-label="${txt('Previous page','이전 페이지')}" ${current===1?'disabled':''}>${arrow}</button>`+
   Array.from({length:count},(_,i)=>`<button data-page="${i+1}" aria-label="${txt('Page '+(i+1),(i+1)+'페이지')}" ${current===i+1?'aria-current="page"':''}>${i+1}</button>`).join('')+
   `<button data-page="${current+1}" aria-label="${txt('Next page','다음 페이지')}" ${current===count?'disabled':''}>${arrow}</button>`;
   all('.pagination button').forEach(b=>b.onclick=()=>filter(which,Number(b.dataset.page),true));
   if(jump){
     const anchor=pageURL(mode,current);
     if(location.hash!==anchor)location.replace(anchor);
     q('#works').scrollIntoView({behavior:'instant'});
     q('[data-show="'+which+'"]').focus({preventScroll:true});
   }
 };
 const boot=()=>{
   const loadHash=()=>{
     const token=location.hash.match(/^#works-(all|app|game|sticker)-(\d+)$/);
     if(token){
       if(which!==token[1]||current!==Number(token[2]))filter(token[1],Number(token[2]));
       q('#works').scrollIntoView({behavior:'instant'});
     }else if(location.hash==='#works'&&(which!=='all'||current!==1))filter('all');
   };
   filter('all');
   loadHash();
   window.addEventListener('hashchange',loadHash);
   all('[data-show]').forEach(b=>b.onclick=()=>filter(b.dataset.show,1,true));
 };

 const showPiece=id=>{
   const w=portfolio.find(o=>o.id===id);
   if(!w)return;
   const pages=portfolio.filter(o=>which==='all'||which===o.kind), i=pages.indexOf(w);
   const kind=label(types[w.kind]);
   dialog.classList.toggle('show-packs',!!w.stores);
   piece.innerHTML=workPic(w)+`<div class="readwork"><div class="kind">${kind}</div><h2 id="work-title">${label(w.name)}</h2><p>${label(w.about)}</p>
   ${w.stores?packLinks(w):''}
   ${w.links?`<div class="markets">${w.links.map(([store,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${store} ${upRight}</a>`).join('')}</div>`:''}
   ${pages.length>1?`<div class="cycle"><button data-nav="-1">${arrow} ${txt('Previous','이전 작품')}</button><button data-nav="1">${txt('Next','다음 작품')} ${arrow}</button></div>`:''}</div>`;
   all('[data-nav]').forEach(el=>el.onclick=()=>showPiece(pages[(i+Number(el.dataset.nav)+pages.length)%pages.length].id));
   if(!dialog.open)dialog.showModal();
   dialog.scrollTop=0;
   q('.x-detail').focus({preventScroll:true});
 };
 q('.studiohome').addEventListener('click',e=>{
   const button=e.target.closest('button[data-piece]');
   if(button)showPiece(button.dataset.piece);
 });
 boot();
 dialog.addEventListener('close',()=>piece.replaceChildren());
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onkeydown=e=>{if(e.key==='ArrowRight')q('[data-nav="1"]')?.click();if(e.key==='ArrowLeft')q('[data-nav="-1"]')?.click()};
 return;
}

function select(i){
 const [id,n,k,role,job,desc,text]=herd[i];
 all('.pick').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 q('.specimen').innerHTML=`<div class="habitat">${sprite(id)}</div><div class="bio"><div class="eyebrow">${txt(role,job)}</div><h3>${txt(n,k)}</h3><p>${txt(desc,text)}</p></div>`;
}
if(!project){all('.pick').forEach((b,i)=>b.onclick=()=>select(i));select(0);}
const dialog=q('dialog'),view=q('.view');
function show(photo){
 const isMovie=photo==null,shot=(project?project.shots:shots)[photo];
 const movie=project?'gameplay.mp4':path+'meadow.mp4',poster=project?project.poster:path+'meadow.png';
 q('.modal-title span').textContent=(project?project.title:dinoTitle)+'  /  '+(isMovie?txt('Gameplay','플레이 영상'):txt(shot[1],shot[2]));
 view.innerHTML=isMovie?`<video controls playsinline ${page==='dj'?'':'muted'} ${project?'':'loop'} src="${movie}" poster="${poster}"></video>`:`<img src="${project?shot[0]:gameShot(shot[0])}" alt="${txt(shot[1],shot[2])}">`;
 dialog.showModal();
 if(isMovie){
   const video=view.querySelector('video');
   video.play().catch(e=>{if(e.name==='NotAllowedError'&&dialog.open){video.muted=true;video.play().catch(()=>{});}});
 }
}
all('.play-now').forEach(b=>b.onclick=()=>show());all('[data-photo]').forEach(b=>b.onclick=()=>show(Number(b.dataset.photo)));
q('.modal-title button').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{view.querySelector('video')?.pause();view.replaceChildren()});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();
