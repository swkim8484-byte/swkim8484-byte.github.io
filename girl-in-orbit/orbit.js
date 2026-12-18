// Render inside GlowPulse's shared navigation, image viewer and footer.
function makeShowcase({ko, txt, play, down, close, upRight}) {
  const title = txt('GIRL IN ORBIT', '궤도 소녀');
  const youtube = 'uTh7muojIPo';
  const link = 'https://youtu.be/' + youtube;
  const trailer = txt('Watch trailer', '트레일러 보기');
  const open = txt('View full size', '크게 보기');
  const spark = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 0C13.2 10.3 13.7 10.8 24 12 13.7 13.2 13.2 13.7 12 24 10.8 13.7 10.3 13.2 0 12 10.3 10.8 10.8 10.3 12 0Z"/></svg>';
  const enlarge = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>';
  const places = [
    ['seoul', 'Seoul', '서울'], ['london', 'London', '런던'], ['new-york', 'New York', '뉴욕']
  ];
  const shots = [
    ['focus.webp', 'A focus session', '함께 집중하는 시간'],
    ['ara.webp', 'Meeting Ara', '아라의 첫인사'],
    ['window.webp', 'A childhood wish', '어린 날의 꿈'],
    ['station.webp', 'By the station window', '정거장 창가에서'],
    ...places.map(([id,en,kr]) => [id+'.webp', 'From orbit · '+en, '궤도에서 본 '+kr])
  ];
  const caption = i => txt(shots[i][1], shots[i][2]);
  const frame = (i, cls='') => `<button type="button" class="screen ${cls}" data-photo="${i}" aria-label="${caption(i)} · ${open}">
    <img src="${shots[i][0]}" alt="${caption(i)}" loading="lazy" decoding="async" width="1920" height="1080">
    <span class="expand">${enlarge}</span></button>`;
  const intro = txt(
    'Ara sends a signal from orbit. You answer. Set a timer, work alongside her, and hear a little more of her story each time you take a break.',
    '궤도 정거장에서 아라가 보낸 신호를 당신이 받았어요. 각자의 자리에서 함께 집중하고, 쉬는 시간마다 서로를 조금씩 알아 가요.');
  const html = `<main class="orbit">
    <section class="opening" aria-labelledby="orbit-title">
      <img class="lab" fetchpriority="high" width="2240" height="1368" alt="" src="lab.webp">
      <div class="wrap">
        <div class="introduction">
          <div class="kicker">${spark}${txt('Story-driven focus game','스토리형 집중 게임')}</div>
          <div class="title-lock">
            <h1 id="orbit-title">${title}</h1>
            <div class="motto"><i></i>${txt('A little closer still','조금만 더 가까이')}<i></i></div>
          </div>
          <p>${intro}</p>
          <div class="hero-actions">
            <a class="watch" data-film href="${link}" target="_blank" rel="noopener" aria-haspopup="dialog">${play}${trailer}<small>0:45</small></a>
            <a class="look" href="#gameplay">${txt('Gameplay','게임 살펴보기')}${down}</a>
          </div>
        </div>
      </div>
    </section>
    <div class="night">
      <section class="wrap feature" id="gameplay" aria-labelledby="work-heading">
        ${frame(0, 'focus-frame')}
        <div class="copy-block">
          <div class="kicker">${spark}${txt('Gameplay','함께하는 시간')}</div>
          <h2 id="work-heading">${txt('Two desks, one timer','두 개의 책상, 하나의 타이머')}</h2>
          <p>${txt('Choose a task and start the timer. As you settle in, Ara leans over her keyboard to study a strange gravitational signal.', '할 일을 정하고 타이머를 켜면 아라도 책상 앞으로 다가와요. 당신이 일하는 동안 아라는 정거장에서 포착한 이상한 중력 신호를 분석해요.')}</p>
          <p>${txt('Each session brings you closer to the next conversation. On a break, answer Ara and find out what brought her to orbit.', '집중한 시간이 쌓이면 다음 이야기가 열려요. 잠깐 일을 내려놓고, 아라가 이곳까지 온 사연을 들어 보세요.')}</p>
          <a class="plain" href="${link}" target="_blank" rel="noopener">${txt('Watch on YouTube','YouTube에서 보기')}${upRight}</a>
        </div>
      </section>
      <section class="wrap feature earth" aria-labelledby="earth-heading">
        <div class="copy-block">
          <div class="kicker">${spark}${txt('From orbit','궤도에서 바라본 지구')}</div>
          <h2 id="earth-heading">${txt('Your sky, her view','당신의 하늘, 아라의 창밖')}</h2>
          <p>${txt('Choose a place on Earth. Local daylight and cloud cover shape the view through Ara’s window, bringing a little of your world into hers.', '사는 곳을 골라 보세요. 그곳의 시간과 구름 정보에 따라 아라의 창밖 풍경이 달라져요. 당신이 올려다본 구름을 아라는 위에서 내려다봐요.')}</p>
          <div class="places" role="group" aria-label="${txt('Choose an in-game view','게임 화면 지역 선택')}">
            ${places.map(([id,en,kr],i)=>`<button aria-controls="region-views" aria-pressed="${i===0}" data-place="${i}">${txt(en,kr)}</button>`).join('')}
          </div>
          <small class="note">${txt('Select a city to see a scene captured in the game.','도시를 선택하면 게임에서 촬영한 풍경이 바뀌어요.')}</small>
        </div>
        <div id="region-views">${places.map((_,i)=>frame(i+4, i===0?'active':'')).join('')}</div>
      </section>
      <section class="wrap moments" id="scenes" aria-labelledby="story-heading">
        <div class="kicker">${spark}${txt('Screenshots','게임 화면')}</div>
        <h2 id="story-heading">${txt('Moments from Ara’s story','아라가 들려주는 이야기')}</h2>
        <div class="still-grid">
          ${[1,2,3].map(i=>`<figure>${frame(i)}<figcaption>${caption(i)}</figcaption></figure>`).join('')}
        </div>
        <div class="end-line"><i></i>${spark}<i></i></div>
        <p class="in-development">${title} &nbsp; · &nbsp; ${txt('In development','개발 중')}</p>
      </section>
    </div>
    <dialog id="player" aria-label="${title}">
      <div class="modal-title"><span></span><a class="external" href="${link}" target="_blank" rel="noopener">YouTube ${upRight}</a>
        <button aria-label="${txt('Close','닫기')}">${close}</button></div>
      <div class="view"></div>
    </dialog>
  </main>`;

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.querySelector('.orbit');
    document.querySelector('#mainNav a[href="#gameplay"]').textContent = txt('Gameplay','게임 소개');
    document.querySelectorAll('.switch').forEach(a => a.href = a.lang==='ko' ? 'ko.html' : 'index.html');
    const viewer = root.querySelector('#player');
    const screens = root.querySelectorAll('#region-views .screen');
    const controls = root.querySelectorAll('[data-place]');
    controls.forEach((button, index) => button.addEventListener('click', () => {
      controls.forEach((b,i) => b.setAttribute('aria-pressed', String(index===i)));
      screens.forEach((s,i) => s.classList.toggle('active', index===i));
    }));
    root.querySelector('[data-film]').addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal || location.protocol==='file:') return;
      event.preventDefault();
      viewer.querySelector('.modal-title span').textContent = txt('Official gameplay trailer','공식 게임플레이 트레일러');
      const player = document.createElement('iframe');
      player.title = title + ' — ' + trailer;
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      player.allowFullscreen = true;
      player.src = 'https://www.youtube-nocookie.com/embed/'+youtube+'?autoplay=1&playsinline=1&rel=0&hl='+(ko?'ko':'en');
      viewer.querySelector('.view').replaceChildren(player);
      viewer.showModal();
    });
  }, {once:true});
  return {title, html, shots};
}
