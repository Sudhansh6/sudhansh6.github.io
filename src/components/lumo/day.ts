// One made-up [Test] day with Lumo, played as a story inside a phone frame: plain DOM and CSS, no video.
// Each scene is one moment where Home shows just what needs you, or the one bar answers with a card.
import { esc } from './util';

type Frame = { ms: number; html: string };
type Scene = { time: string; title: string; caption: string; battery?: string; frames: Frame[] };
type RowSpec = { tile?: string; color?: string; title: string; sub?: string; act?: string; cls?: string };

const row = (r: RowSpec) =>
  `<div class="ld-hrow${r.cls ? ` ${r.cls}` : ''}">${r.tile ? `<span class="ld-tile" style="background:${r.color ?? '#a5ad9f'}">${esc(r.tile)}</span>` : ''}<span class="ld-row-text"><span class="ld-row-title">${esc(r.title)}</span>${r.sub ? `<span class="ld-row-sub">${esc(r.sub)}</span>` : ''}</span>${r.act ? `<span class="ld-act">${esc(r.act)}</span>` : ''}</div>`;
const group = (rows: RowSpec[], cls = '') => `<div class="ld-group${cls ? ` ${cls}` : ''}">${rows.map(row).join('')}</div>`;
const sec = (name: string, cls = '') => `<div class="ld-sec${cls ? ` ${cls}` : ''}">${esc(name)}</div>`;
const head = (day: string, time: string, glance: string) =>
  `<div class="ld-date">${esc(day)}</div><div class="ld-clock">${esc(time)}</div><div class="ld-glance">${esc(glance)}</div>`;
const bar = (text = 'Search or ask', typed = false) =>
  `<div class="ld-pbar${typed ? ' typed' : ''}"><span class="ld-orb" aria-hidden="true"></span><span>${esc(text)}</span>${typed ? '<i class="ld-caret"></i>' : ''}</div>`;
const apps = (list: [string, string][], cls = '') =>
  `<div class="ld-apps${cls ? ` ${cls}` : ''}">${list.map(([n, c]) => `<span class="ld-app"><span class="ld-tile" style="background:${c}">${n[0]}</span>${esc(n)}</span>`).join('')}</div>`;
const screen = (body: string, foot = bar()) => `<div class="ld-screen">${body}</div>${foot}`;
const heads = (tile: string, color: string, title: string, text: string) =>
  `<div class="ld-heads"><span class="ld-tile" style="background:${color}">${tile}</span><span class="ld-row-text"><span class="ld-row-title">${esc(title)}</span><span class="ld-row-sub">${esc(text)}</span></span></div>`;
const calm = '<div class="ld-calm">Nothing needs you</div>';
const done = (text: string) => `<div class="ld-receipt"><span class="ok">✓</span><span>${esc(text)}</span></div>`;
const answer = (title: string, body: string) =>
  `<div class="ld-fill"></div><div class="ld-lumo-head ld-pop"><span class="ld-orb"></span>${esc(title)}</div>${body}`;

const DINNER: RowSpec = { tile: 'D', color: '#e8c089', title: '[Test] Dinner with Sam', sub: '19:30 · Lupa' };
const pass = (cls = '') => `<div class="ld-pass${cls ? ` ${cls}` : ''}">
  <div class="ld-pass-top"><span>[Test] Boarding pass</span><span>UA 1720</span></div>
  <div class="ld-pass-route"><b>SFO</b><i>→</i><b>LAS</b></div>
  <div class="ld-pass-grid"><span>Gate<b>B12</b></span><span>Boards<b>08:40</b></span><span>Seat<b>14C</b></span></div>
  <div class="ld-qr" aria-hidden="true"></div></div>`;

const SCENES: Scene[] = [
  {
    time: 'Thu 07:45', title: 'Morning', battery: '92%',
    caption: 'Home shows just what’s next. No grid of apps.',
    frames: [
      { ms: 1000, html: screen(head('Thursday', '07:45', '')) },
      { ms: 4000, html: screen(head('Thursday', '07:45', '[Test] Standup at 9:30') + sec('Now') + group([{ tile: 'S', color: '#93b4d6', title: '[Test] Standup', sub: '9:30 · video call', act: 'Join' }], 'ld-pop') + sec('Later') + group([DINNER], 'ld-pop') + sec('Apps for now') + apps([['Maps', '#8fc79c'], ['Spotify', '#79c381'], ['Gmail', '#ee8b80'], ['News', '#c9c3b6']], 'ld-pop')) },
    ],
  },
  {
    time: 'Thu 12:30', title: 'A message to answer', battery: '74%',
    caption: 'A friend asks to confirm. The reply is ready to send.',
    frames: [
      { ms: 1700, html: screen(head('Thursday', '12:30', '') + sec('Now') + calm + heads('W', '#8fc79c', '[Test] Sam · WhatsApp', 'Are we still on for 7:30?')) },
      { ms: 2600, html: screen(head('Thursday', '12:30', '') + sec('Needs you') + group([{ tile: 'W', color: '#8fc79c', title: '[Test] Sam', sub: 'Reply: “Yes! See you at 7:30.”', act: 'Send', cls: 'ld-hi' }], 'ld-pop')) },
      { ms: 1800, html: screen(head('Thursday', '12:30', '') + sec('Needs you') + done('Sent to [Test] Sam')) },
    ],
  },
  {
    time: 'Thu 17:40', title: 'Leaving the office', battery: '51%',
    caption: 'Time to head home: the ride home by bike.',
    frames: [
      { ms: 1200, html: screen(head('Thursday', '17:40', '') + sec('Later') + group([DINNER])) },
      { ms: 4000, html: screen(head('Thursday', '17:40', 'Home by bike in 22 min') + sec('Now') + group([{ tile: '🚲', color: '#8fc79c', title: 'Home by bike · 22 min', sub: 'Dry until 19:00 · light traffic', act: 'Go', cls: 'ld-hi' }], 'ld-pop') + sec('Later') + group([DINNER])) },
    ],
  },
  {
    time: 'Thu 19:05', title: 'Dinner plans', battery: '44%',
    caption: 'Cab fares from different apps, side by side.',
    frames: [
      { ms: 1200, html: screen(head('Thursday', '19:05', '[Test] Dinner with Sam at 19:30') + sec('Now') + group([DINNER])) },
      { ms: 4200, html: screen(head('Thursday', '19:05', '[Test] Dinner with Sam at 19:30') + sec('Now') + group([DINNER]) + sec('Ride to Lupa', 'ld-pop') + group([{ tile: 'L', color: '#c58aa6', title: 'Lyft · $12', sub: '6 min away · cheapest', act: 'Open', cls: 'ld-hi' }, { tile: 'U', color: '#c9c3b6', title: 'Uber · $14', sub: '3 min away', act: 'Open' }], 'ld-pop')) },
    ],
  },
  {
    time: 'Fri 08:00', title: 'A birthday', battery: '96%',
    caption: 'It’s Maya’s birthday: a nudge and a note, ready.',
    frames: [
      { ms: 2800, html: screen(head('Friday', '08:00', '') + sec('Needs you') + group([{ tile: '🎂', color: '#f7e282', title: '[Test] Maya’s birthday', sub: 'Today · you usually text her', act: 'Wish', cls: 'ld-hi' }], 'ld-pop')) },
      { ms: 2400, html: screen(head('Friday', '08:00', '') + sec('Needs you') + group([{ tile: 'M', color: '#f7e282', title: 'To [Test] Maya', sub: '“Happy birthday, Maya! 🎉”', act: 'Send', cls: 'ld-hi' }])) },
    ],
  },
  {
    time: 'Fri 10:15', title: 'Ask anything', battery: '90%',
    caption: 'One bar to ask or search. Answers come as cards.',
    frames: [
      { ms: 900, html: screen(head('Friday', '10:15', '') + calm, bar('weather at the', true)) },
      { ms: 1100, html: screen(head('Friday', '10:15', '') + calm, bar('weather at the Grand Canyon this weekend', true)) },
      { ms: 4200, html: screen('<div class="ld-me">weather at the Grand Canyon this weekend</div>' + answer('[Test] Grand Canyon · this weekend', group([{ tile: '☀', color: '#f7e282', title: 'Sat · 14° / -2°', sub: 'Sunny · best day for the trail' }, { tile: '☁', color: '#c9c3b6', title: 'Sun · 9° / -4°', sub: 'Windy · pack a jacket' }], 'ld-pop') + '<div class="ld-btns ld-pop"><button class="ld-primary" tabindex="-1">Add to trip</button></div>'), bar('Ask a follow-up')) },
    ],
  },
  {
    time: 'Sat 07:20', title: 'At the airport', battery: '88%',
    caption: 'Your boarding pass, gate and boarding time.',
    frames: [
      { ms: 1100, html: screen(head('Saturday', '07:20', '[Test] UA 1720 boards 08:40')) },
      { ms: 4300, html: screen(head('Saturday', '07:20', '[Test] UA 1720 boards 08:40') + sec('Now') + pass('ld-pop')) },
    ],
  },
  {
    time: 'Sat 12:10', title: 'The trip', battery: '61%',
    caption: 'Everything for the trip, in one place.',
    frames: [
      { ms: 5200, html: screen('<div class="ld-focus-head ld-pop"><span class="ld-orb"></span><span><b>[Test] Grand Canyon trip</b><i>Sat–Wed · from mail, messages and notes</i></span></div>' + sec('Bookings') + group([{ tile: '✈', color: '#c58aa6', title: 'UA 1720 · SFO → LAS', sub: 'Landed 10:05' }, { tile: 'H', color: '#e8c089', title: 'The LINQ Hotel', sub: 'Check in from 16:00', act: 'Map' }], 'ld-pop') + sec('Plans') + group([{ title: 'Sun · Bright Angel Trail', sub: 'Sunrise start · from [Test] Sam' }], 'ld-pop') + sec('To-dos') + '<div class="ld-group ld-pop"><div class="ld-todo"><span class="ld-box"></span>Download offline maps</div></div>', bar('Ask about this trip')) },
    ],
  },
];

export function mountDay(root: HTMLElement) {
  root.classList.add('ld');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.innerHTML = `
    <div class="ld-day${still ? ' ld-static' : ''}">
      <div class="ld-phone"><div class="lumo-screen" aria-hidden="true"><div class="ld-status"><span class="ld-st-time"></span><span class="ld-st-bat"></span></div><div class="ld-view"></div></div></div>
      <div class="ld-day-side">
        <div class="ld-day-now" aria-live="polite"><span class="ld-day-time"></span><h4></h4><p></p></div>
        <div class="ld-day-ctrl"><button class="ld-play" type="button"></button><span class="ld-day-count"></span></div>
        <ol class="ld-chapters">${SCENES.map((s, i) => `<li><button type="button" data-scene="${i}" aria-label="${esc(`${s.time} · ${s.title}`)}"><span class="ld-ch-time">${esc(s.time)}</span><span class="ld-ch-title">${esc(s.title)}</span><span class="ld-ch-cap">${esc(s.caption)}</span><span class="ld-ch-bar"><i></i></span></button></li>`).join('')}</ol>
      </div>
    </div>`;
  const view = root.querySelector<HTMLElement>('.ld-view')!, play = root.querySelector<HTMLButtonElement>('.ld-play')!;
  const stTime = root.querySelector<HTMLElement>('.ld-st-time')!, stBat = root.querySelector<HTMLElement>('.ld-st-bat')!;
  const nowTime = root.querySelector<HTMLElement>('.ld-day-time')!, nowTitle = root.querySelector('h4')!, nowCap = root.querySelector('.ld-day-now p')!;
  const count = root.querySelector<HTMLElement>('.ld-day-count')!, chapters = [...root.querySelectorAll<HTMLElement>('[data-scene]')];

  let scene = 0, frame = -1, elapsed = 0, playing = !still, visible = false, last = 0, raf = 0;
  const total = (s: Scene) => s.frames.reduce((a, f) => a + f.ms, 0);

  function show(i: number, f: number) {
    const s = SCENES[i], changed = i !== scene || frame === -1;
    scene = i; frame = f;
    view.innerHTML = s.frames[f].html;
    if (changed) {
      view.classList.remove('ld-enter'); void view.offsetWidth; view.classList.add('ld-enter');
      stTime.textContent = s.time.split(' ')[1]; stBat.textContent = s.battery ?? '';
      nowTime.textContent = s.time; nowTitle.textContent = s.title; nowCap.textContent = s.caption;
      count.textContent = `${i + 1} of ${SCENES.length}`;
      chapters.forEach((c, j) => { c.classList.toggle('on', j === i); c.classList.toggle('done', j < i); c.setAttribute('aria-current', String(j === i)); });
    }
  }
  function progress() {
    chapters[scene].querySelector<HTMLElement>('i')!.style.width = `${Math.min(100, (elapsed / total(SCENES[scene])) * 100)}%`;
  }
  function jump(i: number) {
    chapters.forEach((c) => (c.querySelector<HTMLElement>('i')!.style.width = ''));
    elapsed = 0; frame = -1;
    // Without motion, each chapter shows its finished state.
    show(i, still ? SCENES[i].frames.length - 1 : 0);
    if (still) elapsed = total(SCENES[i]);
    progress();
  }
  function tick(t: number) {
    raf = 0;
    if (!root.isConnected || !playing || !visible) return;
    elapsed += Math.min(100, t - (last || t)); last = t;
    const s = SCENES[scene];
    if (elapsed >= total(s)) { jump((scene + 1) % SCENES.length); }
    else {
      let at = 0, f = 0;
      while (f < s.frames.length - 1 && elapsed >= at + s.frames[f].ms) at += s.frames[f++].ms;
      if (f !== frame) show(scene, f);
      progress();
    }
    raf = requestAnimationFrame(tick);
  }
  function run() { if (!raf && playing && visible) { last = 0; raf = requestAnimationFrame(tick); } }
  function label() {
    play.innerHTML = playing ? '<span aria-hidden="true">❚❚</span> Pause' : '<span aria-hidden="true">▶</span> Play';
    play.setAttribute('aria-pressed', String(playing));
  }

  play.addEventListener('click', () => { playing = !playing; label(); run(); });
  root.querySelector('.ld-chapters')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-scene]');
    if (b) { jump(Number(b.dataset.scene)); run(); }
  });
  // Play only while the phone is on screen.
  new IntersectionObserver((seen) => { visible = seen.some((s) => s.isIntersecting); run(); }, { threshold: 0.25 }).observe(root.querySelector('.ld-phone')!);

  jump(0); label();
}
