// Shared landing page for the studio's second and third games.
function makeShowcase({ko,txt,play,down,close,upRight,star}) {
 const orbit=document.body.dataset.page==='orbit';
 const title=orbit?txt('GIRL IN ORBIT','궤도 소녀'):'DJ Ballz Blast';
 const genre=orbit?txt('Focus timer & story','스토리 집중 타이머'):txt('Musical brick breaker','음악 벽돌깨기');
 const slogan=orbit?txt('A little closer still','조금만 더 가까이'):txt('Every brick has a beat.','벽돌을 깨고 비트를 쌓아요.');
 const lead=orbit
   ?txt('You have a task on Earth. She has a planet to observe. Set a timer and spend the next few minutes together.','내가 책을 펼치면 소녀는 궤도 위에서 지구를 관측해요. 오늘 할 일과 시간을 정하고, 같은 시간에 각자의 일에 집중해요.')
   :txt('Line up a shot and let the balls fly. Every brick you break adds a drum hit to the track.','각도를 정하고 공을 쏘세요. 벽돌이 하나씩 깨질 때마다 흐르는 음악에 맞춰 드럼 소리가 더해져요.');
 const heading=orbit?txt('A day in orbit','궤도 위에서 보낸 하루'):txt('Behind the decks','내 손끝에서 터지는 비트');
 const caption=orbit
   ?txt('Sunrise fills the lab. As your timer runs, she takes notes. When the session ends, take a breather and see what she has to say.','창밖에 해가 떠오르고, 타이머가 흐르는 동안 소녀는 관측 일지를 적어요. 집중이 끝나면 잠깐 쉬면서 소녀의 이야기를 들어 보세요.')
   :txt('Watch a single volley slip behind the bricks and set off a combo. Drag the record back and forth to scratch over the beat.','좁은 틈으로 들어간 공이 벽과 벽돌 사이를 튕기며 콤보를 만들어요. 레코드판을 앞뒤로 문지르면 비트 위에 스크래치 소리가 얹혀요.');
 const shots=orbit?[
   ['sunrise.jpg','Sunrise over Earth','연구실의 일출'],
   ['focus.jpg','Focus session','함께 집중하는 시간'],
   ['story.jpg','First contact','첫 대화']
 ]:[
   ['aim.webp','Line up a shot','발사 각도 잡기'],
   ['bounce.webp','Chain reactions','연속으로 튕기는 공'],
   ['combo.webp','Combo bonus','콤보 보너스']
 ];
 const poster=shots[orbit?0:2][0],watch=txt('Watch gameplay','플레이 영상 보기');
 const titleArt=orbit?
   `<h1>${title}</h1><div class="orbit-line" aria-hidden="true">${star}</div>`:
   `<h1 aria-label="DJ Ballz Blast"><span><i>D</i>J</span><span><i>B</i>allz <i>B</i>last</span></h1>`;
 const scene=orbit?'<div class="space-window" aria-hidden="true"></div>':
   `<div class="dj-machine" aria-hidden="true"><div class="record"></div>
    <div class="bricks">${'<i></i>'.repeat(12)}</div>
    <img src="bounce.webp" alt="" width="810" height="1440">
    <div class="trajectory"></div></div>`;
 const html=`<main class="showcase ${orbit?'orbit':'dj'}">
 <section class="opening">
   ${orbit?scene:''}
   <div class="wrap">
    <div class="introduction">
     <div class="category"><span></span>${txt('In development','개발 중')}<em>·</em>${genre}</div>
     ${titleArt}<h2>${slogan}</h2><p>${lead}</p>
     <div class="actions"><button class="action play-now">${play} ${watch}</button><a class="more-scenes" href="#scenes">${txt('Screenshots','게임 화면')} ${down}</a></div>
    </div>
    ${orbit?'':scene}
   </div>
 </section>
 <section class="feature-media" id="gameplay"><div class="wrap">
  <div class="reel">
   <button class="play-now still" aria-label="${watch}"><img src="${poster}" alt="">
    <b>${play}</b><small>${orbit?'00:28':'00:17'}</small></button>
   <div class="reel-text"><div class="eyebrow">${star} ${txt('GAMEPLAY','플레이 영상')}</div>
    <h2>${heading}</h2><p>${caption}</p>
    <p class="capture-note">${orbit?txt('Development footage · Korean interface · No audio','개발 중 플레이 영상 · 한국어 화면 · 무음'):txt('Development footage · Game audio included','개발 중 플레이 영상 · 게임 사운드 포함')}</p>
   </div>
  </div>
  <section id="scenes" class="screens"><h2>${txt('Screenshots','게임 화면')}</h2>
   <div class="strip">${shots.map(([src,en,kr],i)=>`<button data-photo="${i}"><img loading="lazy" src="${src}" width="${orbit?1600:810}" height="${orbit?900:1440}" alt=""><span>${txt(en,kr)} ${upRight}</span></button>`).join('')}</div>
  </section>
 </div></section>
 <dialog id="player" class="${orbit?'wide-film':'portrait-film'}" aria-label="${title}"><div class="modal-title"><span></span><button aria-label="${txt('Close','닫기')}">${close}</button></div><div class="view"></div></dialog>
 </main>`;
 return {title,html,poster,shots};
}
