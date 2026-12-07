// Two days with one Lumo Home, played inside a phone frame (plain DOM and CSS, made-up data, no network).
// One global timeline drives everything: the header clock moves, the Home pager slides between Focuses
// (Home, Work, a trip), cards expand in and collapse out, sheets rise for a voice note or a question, and
// what you said earlier shows up later. The side panel names the idea each moment shows.
import { esc } from './util';
import { LOGO, UI } from './icons';

// ── Icons ────────────────────────────────────────────────────────────────────────────────────────────────────────
export const ui = (name: string, cls = '') =>
  `<svg class="ld-ui ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${UI[name]}</svg>`;
/** App icons: the brand's own logo on its own colour, like the launcher shows them. */
const BRAND: Record<string, [bg: string, fg: string, logo?: string, glyph?: string]> = {
  uber: ['#000000', '#ffffff', 'uber'], lyft: ['#ff00bf', '#ffffff', 'lyft'], whatsapp: ['#25d366', '#ffffff', 'whatsapp'],
  slack: ['#ffffff', '#4a154b', 'slack'], gmail: ['#ffffff', '#ea4335', 'gmail'], calendar: ['#ffffff', '#4285f4', 'googlecalendar'],
  spotify: ['#191414', '#1db954', 'spotify'], maps: ['#ffffff', '#34a853', 'googlemaps'], united: ['#0a2a5e', '#ffffff', 'unitedairlines'],
  amazon: ['#232f3e', '#ff9900', 'amazon'], notion: ['#ffffff', '#111111', 'notion'], ups: ['#351c15', '#ffb500', 'ups'],
  instagram: ['linear-gradient(45deg,#f9a825,#e91e63 55%,#7b1fa2)', '#ffffff', 'instagram'],
  lime: ['#14d26a', '#ffffff', undefined, 'bike'], opentable: ['#da3743', '#ffffff', undefined, 'utensils'],
  notes: ['#f7e282', '#3a3000', undefined, 'notebook-pen'], library: ['#2f6fb6', '#ffffff', undefined, 'store'],
};
export const app = (id: string, cls = '') => {
  const [bg, fg, logo, glyph] = BRAND[id];
  const art = logo ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${fg}" d="${LOGO[logo]}"/></svg>` : `<span style="color:${fg}">${ui(glyph!)}</span>`;
  return `<span class="ld-app ${cls}" style="background:${bg}">${art}</span>`;
};

const pill = (id: string, name: string) => `<span class="ld-pill">${app(id, 'sm')}${esc(name)}</span>`;
const pills = (list: [string, string][]) => `<div class="ld-pills">${list.map(([i, n]) => pill(i, n)).join('')}</div>`;

// ── Timeline ─────────────────────────────────────────────────────────────────────────────────────────────────────
// Only what Lumo does today. It surfaces, organizes and links; you decide, and you write your own messages.
/** `swipe`: when the pager follows the person's tab tap, in ms into the beat (default SWIPE). */
type Beat = { feature: string; caption: string; ms: number; date: string; clock: string; focus: 0 | 1 | 2; swipe?: number };
const B = { morning: 0, note: 1, work: 2, reply: 3, evening: 4, ride: 5, ask: 6, source: 7, birthday: 8, pass: 9, trip: 10 } as const;
const BEATS: Beat[] = [
  { feature: 'Home shows only what matters now', date: 'Thursday, Dec 10', clock: '7:30', focus: 0, ms: 6000,
    caption: 'No grid of apps. Your first meeting, the package arriving today and the apps you usually open in the morning.' },
  { feature: 'Notes in a second', date: 'Thursday, Dec 10', clock: '8:10', focus: 0, ms: 8500,
    caption: 'Double-press the side key and talk. Switch to Live to chat with Lumo, or to Video for a video note. Notes are transcribed, saved, and become part of what Lumo knows.' },
  { feature: 'A Focus for each part of life', date: 'Thursday, Dec 10', clock: '9:05', focus: 1, ms: 6500,
    caption: 'A dot means something new arrived in a Focus. Tap Work and you see only work: who needs you and what is next. Promos wait quietly in the Notification Center.' },
  { feature: 'Reply without opening the app', date: 'Thursday, Dec 10', clock: '12:30', focus: 0, ms: 9000, swipe: 2600,
    caption: 'Jordan asks about dinner, so a dot appears on Home. Reply right there, in your own words, without opening WhatsApp.' },
  { feature: 'Orders and returns, at a glance', date: 'Thursday, Dec 10', clock: '5:40', focus: 0, ms: 7500,
    caption: 'Back on Home: the package arrived, and the return from your mail shows where to drop it off and by when.' },
  { feature: 'One tap to get there', date: 'Thursday, Dec 10', clock: '7:35', focus: 0, ms: 7500,
    caption: 'Dinner is coming up. One tap opens Uber or Lyft with the restaurant already set as the destination.' },
  { feature: 'Ask, and get a card you can use', date: 'Thursday, Dec 10', clock: '9:10', focus: 0, ms: 11500,
    caption: 'One bar to search or ask. As you type, it spots airports, places and dates. Answers come back as cards you can change.' },
  { feature: 'Any app or website can be a source', date: 'Thursday, Dec 10', clock: '9:30', focus: 0, ms: 9500,
    caption: 'Add a website you use, sign in once, and Lumo learns to read it. If the site changes, it repairs how it reads it.' },
  { feature: 'Search everything, including what you said', date: 'Saturday, Dec 12', clock: '7:15', focus: 0, ms: 9000,
    caption: 'It’s Ava’s birthday. Search finds the gift idea from Thursday’s voice note. You write the wish yourself.' },
  { feature: 'Your boarding pass, when you need it', date: 'Saturday, Dec 12', clock: '7:50', focus: 2, ms: 6500,
    caption: 'The trip has its own Focus. At the airport it leads with the boarding pass from your mail.' },
  { feature: 'Everything for the trip, in one place', date: 'Saturday, Dec 12', clock: '10:20', focus: 2, ms: 7500,
    caption: 'The hotel, the rental car, your plans and the messages about the trip, gathered from every app into one page.' },
];
const S: number[] = [];
BEATS.reduce((t, b) => (S.push(t), t + b.ms), 0);
const END = S[S.length - 1] + BEATS[BEATS.length - 1].ms;
/** Absolute time of `ms` into beat `b`. */
const at = (b: number, ms = 0) => S[b] + ms;
const endOf = (b: number) => S[b] + BEATS[b].ms;
/** The pager follows a tab tap this long into a beat. */
const SWIPE = 700;
const swipeOf = (b: number) => BEATS[b].swipe ?? SWIPE;

/** A block that is shown during the given [from, to) ranges; it expands in and collapses out smoothly. */
const step = (ranges: [number, number][], html: string, cls = '') =>
  `<div class="ld-step ${cls}" data-on="${ranges.map((r) => r.join('-')).join(' ')}"><div class="ld-step-in">${html}</div></div>`;
const shown = (ranges: [number, number][], html: string, cls: string) => `<div class="${cls}" data-on="${ranges.map((r) => r.join('-')).join(' ')}">${html}</div>`;
const typed = (t: number, text: string, speed = 38) => `<span data-type-at="${t}" data-speed="${speed}" data-type="${esc(text)}"></span>`;
/** Typed text in pieces; entity pieces light up once fully typed, the way the bar recognizes them. */
function typedSeq(t: number, pieces: (string | [string, string])[], speed = 60) {
  let html = '', clock = t;
  for (const p of pieces) {
    const [text, kind] = typeof p === 'string' ? [p, ''] : p;
    const span = typed(clock, text, speed);
    clock += text.length * speed;
    html += kind ? `<span class="ld-ent ld-ent-${kind}" data-done-at="${clock}">${span}</span>` : span;
  }
  return html;
}
const swap = (t: number, now: string, next: string) => `<span class="ld-swap" data-swap-at="${t}" data-swap="${esc(next)}">${esc(now)}</span>`;
const tapAt = (t?: number) => (t ? ` data-tap="${t}"` : '');

// ── Lumo's pieces ────────────────────────────────────────────────────────────────────────────────────────────────
const sec = (name: string) => `<div class="ld-sec">${esc(name)}</div>`;
const rowHtml = (icon: string, title: string, sub = '', act = '', tap?: number, cls = '') =>
  `<div class="ld-hrow ${cls}">${icon}<span class="ld-row-text"><span class="ld-row-title">${title}</span>${sub ? `<span class="ld-row-sub">${sub}</span>` : ''}</span>${act.startsWith('<span class="ld-status-chip') ? act : act ? `<span class="ld-act"${tapAt(tap)}>${act}</span>` : ''}</div>`;
const group = (...rows: string[]) => `<div class="ld-group">${rows.join('')}</div>`;
const card = (head: string, body: string, cls = '') => `<div class="ld-gc ${cls}">${head}${body}</div>`;
const cardHead = (icon: string, title: string, sub = '') =>
  `<div class="ld-gc-head">${icon}<span class="ld-row-text"><span class="ld-gc-title">${title}</span>${sub ? `<span class="ld-row-sub">${sub}</span>` : ''}</span></div>`;
const btn = (label: string, tap?: number, icon = '', cls = 'ld-primary') => `<span class="${cls}"${tapAt(tap)}>${icon}${esc(label)}</span>`;
const btns = (...b: string[]) => `<div class="ld-btns">${b.join('')}</div>`;
const receipt = (text: string) => `<div class="ld-receipt">${ui('check')}<span>${esc(text)}</span></div>`;
const fact = (icon: string, text: string) => `<div class="ld-fact">${ui(icon)}<span>${text}</span></div>`;
const field = (label: string, value: string, tap?: number) => `<span class="ld-field"${tapAt(tap)}><i>${esc(label)}</i>${value}</span>`;
const toast = (from: number, to: number, icon: string, text: string) => shown([[from, to]], `${icon}<span>${esc(text)}</span>`, 'ld-toast');
const status = (text: string, ok = true) => `<span class="ld-status-chip${ok ? ' ok' : ''}">${esc(text)}</span>`;

// ── Home pages: one Home, its cards come and go as the day moves ─────────────────────────────────────────────────
const HOME = [
  // Thursday
  step([[at(B.reply, swipeOf(B.reply) + 300), endOf(B.reply)]], sec('Needs you') + group(rowHtml(app('whatsapp'), 'Jordan', 'Are we still on for dinner at 8?', 'Reply', at(B.reply, 3600), 'ld-hi')
    + step([[at(B.reply, 4000), at(B.reply, 7700)]], `<div class="ld-reply"><span>${typed(at(B.reply, 4300), 'Yes! See you at Café Rosa at 8', 75)}<i class="ld-caret"></i></span>${btn('Send', at(B.reply, 7200))}</div>`)
    + step([[at(B.reply, 7700), endOf(B.reply)]], `<div class="ld-sent">${ui('check')}Sent</div>`))),
  step([[at(B.morning, 600), at(B.reply)]], sec('Coming up') + group(rowHtml(app('calendar'), 'Design review', '9:30 · Room 2', 'Join'))),
  step([[at(B.reply), endOf(B.source)]], sec('Coming up') + group(rowHtml(app('calendar'), 'Dinner with Jordan', 'Café Rosa · 8:00 PM'))),
  step([[at(B.ride, 500), endOf(B.ride)]], card(cardHead(ui('car', 'ld-q'), 'Ride to Café Rosa', 'For dinner with Jordan at 8:00'),
    `<div class="ld-facts">${fact('navigation', 'From where you are')}${fact('map-pin', 'To Café Rosa, 18 Harbor Lane')}</div>`
    + btns(btn('Open Uber', at(B.ride, 4200), app('uber', 'xs')), btn('Open Lyft', undefined, app('lyft', 'xs'), 'ld-secondary')))),
  step([[at(B.morning, 1300), at(B.evening)]], sec('Arriving today') + group(rowHtml(app('amazon'), 'Running socks', 'Amazon · between 2 and 6 PM', 'Track'))),
  step([[at(B.evening), endOf(B.evening)], [at(B.source, 8200), endOf(B.source)]], sec('Updates')
    + step([[at(B.source, 8200), endOf(B.source)]], group(rowHtml(app('library'), 'Your hold is ready', 'City Library · pick up by Dec 17')))
    + step([[at(B.evening), endOf(B.evening)]], group(rowHtml(app('amazon'), 'Delivered: running socks', 'Left at the front desk')))),
  step([[at(B.evening, 800), endOf(B.evening)]], sec('To do') + card(cardHead(app('amazon'), 'Return: desk lamp', 'Return confirmed · from your mail'),
    `<div class="ld-facts">${fact('map-pin', 'The UPS Store, 500 Main St')}${fact('clock', 'Drop off by Mon, Feb 1')}${fact('package', '$34.99 refund')}</div>`
    + btns(btn('Show QR code', at(B.evening, 5600), ui('qr-code')), btn('Directions', undefined, '', 'ld-secondary')))),
  step([[at(B.morning, 2100), at(B.reply)]], sec('Apps for now') + pills([['spotify', 'Spotify'], ['gmail', 'Gmail'], ['maps', 'Maps']])),
  step([[at(B.evening, 1600), endOf(B.ride)]], sec('Apps for now') + pills([['lime', 'Lime'], ['spotify', 'Spotify'], ['maps', 'Maps']])),
  step([[at(B.note, 6900), at(B.reply)], [endOf(B.ride), endOf(B.source)]], sec('Recent notes') + `<div class="ld-pills">${pill('notes', 'Return lamp, Ava’s gift…')}</div>`),
  // Saturday
  step([[at(B.birthday, 200), endOf(B.birthday)]], sec('Today') + group(rowHtml('<span class="ld-avatar">A</span>', 'Ava’s birthday', 'You usually text her on WhatsApp', 'Message', at(B.birthday, 7600)))),
  step([[at(B.birthday, 900), endOf(B.birthday)]], sec('Coming up') + group(rowHtml(app('united'), 'Flight to Portland', 'UA 482 · boards 8:40 · SFO', 'Open'))),
];
const WORK = [
  step([[at(B.work, 1300), endOf(B.reply)]], sec('Needs you') + group(rowHtml(app('slack'), 'Nina', 'Can you send the slides before 10?', 'Reply'))
),
  step([[at(B.work, 2000), endOf(B.reply)]], sec('Coming up') + group(rowHtml(app('calendar'), 'Design review', '9:30 · Room 2', 'Join'), rowHtml(app('notion'), 'Roadmap draft', 'Shared with you by Theo', 'Open'))),
  step([[at(B.work, 2700), endOf(B.reply)]], `<div class="ld-more">26 promos and updates are waiting quietly in the Notification Center</div>`),
];
const TRIP = [
  step([[at(B.pass, SWIPE + 400), endOf(B.pass)]], `<div class="ld-pass"><div class="ld-pass-band">${app('united', 'xs')}<b>United</b><span>Boarding pass · from Gmail</span></div>
    <div class="ld-pass-route"><div><b>SFO</b><span>San Francisco</span></div><i>${ui('plane')}</i><div><b>PDX</b><span>Portland</span></div></div>
    <div class="ld-pass-grid"><span>Flight<b>UA 482</b></span><span>Gate<b>B12</b></span><span>Boards<b>8:40</b></span><span>Seat<b>14C</b></span></div>
    ${btns(btn('Open boarding pass', at(B.pass, 4800)))}</div>`),
  step([[at(B.pass, SWIPE + 1300), endOf(B.pass)]], sec('Apps for now') + pills([['united', 'United'], ['uber', 'Uber'], ['spotify', 'Spotify']])),
  step([[at(B.trip, 300), endOf(B.trip)]], `<div class="ld-srcs">${[['gmail', 'Gmail'], ['calendar', 'Calendar'], ['notes', 'Notes'], ['whatsapp', 'WhatsApp']].map(([i, n], k) => shown([[at(B.trip, 300 + k * 300), endOf(B.trip)]], `${app(i, 'xs')}${n}`, 'ld-src')).join('')}</div>`),
  step([[at(B.trip, 1500), endOf(B.trip)]], sec('Stay') + group(rowHtml(app('gmail'), 'The Riverside Hotel', 'Check-in 4 PM · two nights', 'Directions'),
    rowHtml(app('gmail'), 'Rental car · Hertz', 'Pick up at the airport'))),
  step([[at(B.trip, 2400), endOf(B.trip)]], sec('Plans') + group(rowHtml(app('notes'), 'Sunday · Forest Park hike', 'Start before 8 · from your notes'))),
  step([[at(B.trip, 3300), endOf(B.trip)]], sec('Messages') + group(rowHtml(app('whatsapp'), 'Jordan', 'Landed! Meet you at the car counter'))),
];

// ── Overlays: banners, the voice note, Ask, sources and search ───────────────────────────────────────────────────
const headsUp = (from: number, to: number, icon: string, title: string, text: string) =>
  shown([[from, to]], `${icon}<span class="ld-row-text"><span class="ld-row-title">${esc(title)}</span><span class="ld-row-sub">${esc(text)}</span></span>`, 'ld-heads');
const VOICE = shown([[at(B.note, 900), at(B.note, 6400)]], `<div class="ld-sheet-grip"></div>
  <div class="ld-voice-top">${ui('mic')}<b>${swap(at(B.note, 5400), 'Recording', 'Saved to Notes')}</b><span>${swap(at(B.note, 5400), '0:07', '')}</span></div>
  <div class="ld-wave">${Array.from({ length: 28 }, (_, i) => `<i style="--d:${(i * 37) % 9}"></i>`).join('')}</div>
  <p class="ld-voice-text">${typed(at(B.note, 1500), 'Return the desk lamp at the UPS Store before Monday. And Ava would love a watercolor class for her birthday.', 30)}</p>
  <div class="ld-voice-modes"><span>${ui('audio-lines')}Live</span><span>${ui('video')}Video</span></div>`, 'ld-sheet ld-voice');
const Q1: [number, number] = [at(B.ask, 500), at(B.ask, 2000)];
const Q2: [number, number] = [at(B.ask, 3600), at(B.ask, 6000)];
const Q3: [number, number] = [at(B.birthday, 1600), at(B.birthday, 3000)];
const ASK = shown([[Q1[1], endOf(B.ask) - 600]], `<div class="ld-sheet-grip"></div>
  ${step([[Q1[1], Q2[1]]], '<div class="ld-me">200 dollars in rupees</div>')}
  ${step([[Q1[1] + 400, Q2[1]]], card(cardHead(ui('search', 'ld-q'), '₹16,920', '200 US dollars at today’s rate'), ''))}
  ${step([[Q2[1], endOf(B.ask)]], '<div class="ld-me">flights <b>SFO</b> to <b>Portland</b> next friday</div>')}
  ${step([[Q2[1] + 500, endOf(B.ask)]], card(cardHead(app('united', 'xs'), 'Flights to Portland', 'Prices from Google Flights'),
    `<div class="ld-fields">${field('From', 'SFO')}${field('To', 'PDX')}${field('Depart', swap(at(B.ask, 8600), 'Fri, Dec 18', 'Sat, Dec 19'), at(B.ask, 8200))}</div>`
    + group(rowHtml(app('united', 'sm'), `United · ${swap(at(B.ask, 8600), '$129', '$98')}`, 'Nonstop · 1h 35m · 7:05 AM'),
      rowHtml('<span class="ld-airline">WN</span>', `Southwest · ${swap(at(B.ask, 8600), '$142', '$119')}`, 'Nonstop · 1h 40m · 9:20 AM'))
    + btns(btn('Open in Google Flights', at(B.ask, 10200)))))}`, 'ld-sheet ld-ask');
const SOURCE = shown([[at(B.source, 300), at(B.source, 7800)]], `<div class="ld-sheet-grip"></div>
  <div class="ld-sheet-title">Sources</div>
  ${group(rowHtml(app('gmail'), 'Gmail', '', status('Connected')), rowHtml(app('calendar'), 'Calendar', '', status('Connected')),
    rowHtml(app('whatsapp'), 'WhatsApp', '', status('Linked')), rowHtml(app('uber'), 'Uber', '', status('Linked')))}
  ${step([[at(B.source, 300), at(B.source, 2000)]], `<div class="ld-add"${tapAt(at(B.source, 1500))}>${ui('search')}Add a website</div>`)}
  ${step([[at(B.source, 2000), at(B.source, 7800)]], card(cardHead(app('library'), 'Add a website', ''),
    `<div class="ld-input">${typed(at(B.source, 2300), 'citylibrary.org/account', 55)}</div>`
    + step([[at(B.source, 3800), at(B.source, 7800)]], `<div class="ld-learn">${swap(at(B.source, 5200), 'Signed in. Learning how to read this page…', 'Found a list: My holds (2)')}</div>`)
    + step([[at(B.source, 5800), at(B.source, 7800)]], receipt('Added · Lumo checks it a few times a day'))))}`, 'ld-sheet ld-sources');
const SEARCH = shown([[Q3[1], at(B.birthday, 7200)]], `<div class="ld-sheet-grip"></div>
  ${sec('Notes')}${group(rowHtml(app('notes'), 'Voice note · Thursday', '…and Ava would love a <mark>watercolor class</mark> for her birthday'))}
  ${sec('Messages')}${group(rowHtml(app('whatsapp'), 'Ava', '“that watercolor studio downtown looks so fun”'))}
  ${sec('Web')}${group(rowHtml(ui('search', 'ld-q'), 'Search the web for “ava gift”', 'Opens in your browser'))}
`, 'ld-sheet ld-search');

const QUERIES: [[number, number], (string | [string, string])[]][] = [
  [Q1, ['200 dollars in rupees']],
  [Q2, ['flights ', ['sfo', 'airport'], ' to ', ['portland', 'airport'], ' ', ['next friday', 'date']]],
  [Q3, [['ava', 'person'], ' gift']],
];
const ENTITIES = shown([[at(B.ask, 4100), Q2[1]]], `${shown([[at(B.ask, 4400), Q2[1]]], `${ui('plane')}SFO · San Francisco`, 'ld-ent-chip')}${shown([[at(B.ask, 4900), Q2[1]]], `${ui('plane')}PDX · Portland`, 'ld-ent-chip')}${shown([[at(B.ask, 5700), Q2[1]]], `${ui('calendar')}Fri, Dec 18`, 'ld-ent-chip')}`, 'ld-ents');
const idle: [number, number][] = [[0, Q1[0]], [Q1[1], Q2[0]], [Q2[1], Q3[0]], [Q3[1], END + 1]];
const BAR = `${ENTITIES}<div class="ld-pbar" data-focus="${QUERIES.map(([[a, b]]) => `${a}-${b}`).join(' ')}"><span class="ld-pbar-text">
  ${shown(idle, 'Search or ask', 'ld-ph')}
  ${QUERIES.map(([[a, b], pieces]) => shown([[a, b]], `${typedSeq(a, pieces)}<i class="ld-caret"></i>`, 'ld-ph')).join('')}
  </span>${ui('mic', 'ld-mic')}</div>`;

const TABS = ['Home', 'Work', 'Portland'];
/** Tab taps: the person switches Focus; Lumo never does it for them. */
const TAB_TAPS = BEATS.map((b, i) => (i > 0 && b.focus !== BEATS[i - 1].focus ? [b.focus, at(i, swipeOf(i) - 450)] : null)).filter(Boolean) as [number, number][];
/** A dot on a tab: something new arrived in that Focus; it clears when the person opens it. */
const DOTS: [number, number][][] = [
  [[at(B.reply, 600), at(B.reply, swipeOf(B.reply) - 450)]],
  [[at(B.morning, 3600), at(B.work, swipeOf(B.work) - 450)]],
  [[at(B.birthday, 4200), at(B.pass, swipeOf(B.pass) - 450)]],
];

export function mountDay(root: HTMLElement) {
  root.classList.add('ld');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.innerHTML = `
    <div class="ld-day${still ? ' ld-static' : ''}">
      <div class="ld-phone">
        ${shown([[at(B.note, 250), at(B.note, 450)], [at(B.note, 560), at(B.note, 760)]], '', 'ld-sidekey')}
        <div class="lumo-screen" aria-hidden="true">
          <div class="ld-status"><span></span><span class="ld-status-icons"><i class="ld-wifi"></i><i class="ld-batt"></i></span></div>
          <div class="ld-view">
            <div class="ld-hdr"><div><div class="ld-date"></div><div class="ld-clock"></div></div><div class="ld-hdr-btns"><span class="ld-round">${ui('sliders-horizontal')}</span><span class="ld-round">${ui('bell')}</span></div></div>
            <div class="ld-tabs">${TABS.map((t, i) => `<span data-tab="${i}"${TAB_TAPS.filter(([f]) => f === i).slice(0, 1).map(([, t]) => ` data-tap="${t}"`).join('')}>${esc(t)}${shown(DOTS[i], '', 'ld-tab-dot')}</span>`).join('')}<i class="ld-tab-ink"></i></div>
            <div class="ld-pager"><div class="ld-track">
              <div class="ld-page">${HOME.join('')}</div><div class="ld-page">${WORK.join('')}</div><div class="ld-page">${TRIP.join('')}</div>
            </div></div>
            ${headsUp(at(B.reply, 300), at(B.reply, 2200), app('whatsapp'), 'Jordan · WhatsApp', 'Are we still on for dinner at 8?')}
            ${headsUp(at(B.evening, 200), at(B.evening, 1900), app('amazon'), 'Amazon', 'Delivered: running socks')}
            ${toast(at(B.ride, 4400), at(B.ride, 6200), app('uber', 'xs'), 'Opening Uber · destination: Café Rosa')}
            ${toast(at(B.evening, 5800), at(B.evening, 7300), app('gmail', 'xs'), 'Opening the return email with the QR code')}
            ${toast(at(B.birthday, 7800), at(B.birthday, 8900), app('whatsapp', 'xs'), 'Opening your chat with Ava')}
            ${shown([[at(B.note, 900), at(B.note, 6400)], [Q1[1], endOf(B.ask) - 600], [at(B.source, 300), at(B.source, 7800)], [Q3[1], at(B.birthday, 7200)]], '', 'ld-scrim')}
            ${VOICE}${ASK}${SOURCE}${SEARCH}
            ${BAR}
          </div>
        </div>
      </div>
      <div class="ld-day-side">
        <div class="ld-day-now" aria-live="polite"><h4></h4><p></p></div>
        <div class="ld-day-ctrl"><button class="ld-play" type="button"></button><span class="ld-day-count"></span></div>
        <ol class="ld-chapters">${BEATS.map((b, i) => `<li><button type="button" data-beat="${i}"><span class="ld-ch-title">${esc(b.feature)}</span><span class="ld-ch-cap">${esc(b.caption)}</span><span class="ld-ch-bar"><i></i></span></button></li>`).join('')}</ol>
      </div>
    </div>`;

  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const all = (sel: string) => [...root.querySelectorAll<HTMLElement>(sel)];
  const view = $('.ld-view'), play = $<HTMLButtonElement>('.ld-play'), track = $('.ld-track'), ink = $('.ld-tab-ink');
  const dateEl = $('.ld-date'), clockEl = $('.ld-clock'), nowBox = $('.ld-day-now'), count = $('.ld-day-count');
  const tabs = all('[data-tab]'), chapters = all('[data-beat]');
  const ranged = all('[data-on]').map((el) => ({ el, r: el.dataset.on!.split(' ').map((p) => p.split('-').map(Number)) }));
  const dones = all('[data-done-at]'), types = all('[data-type]'), taps = all('[data-tap]'), swaps = all('[data-swap-at]');
  const bar = $('.ld-pbar'), focusRanges = bar.dataset.focus!.split(' ').map((r) => r.split('-').map(Number));
  swaps.forEach((el) => (el.dataset.was = el.textContent ?? ''));

  let t = 0, beat = -1, focus = -1, playing = !still, visible = false, last = 0, raf = 0;

  function placeInk(i: number) {
    const tab = tabs[i];
    ink.style.transform = `translateX(${tab.offsetLeft}px)`;
    ink.style.width = `${tab.offsetWidth}px`;
  }
  /** Reserve the tallest caption's height so the page never jumps as captions change length. */
  function sizeNow() {
    const h = nowBox.querySelector('h4')!, p = nowBox.querySelector('p')!, keep = [h.textContent, p.textContent];
    nowBox.style.minHeight = '';
    let max = 0;
    for (const b of BEATS) { h.textContent = b.feature; p.textContent = b.caption; max = Math.max(max, nowBox.offsetHeight); }
    [h.textContent, p.textContent] = keep;
    nowBox.style.minHeight = `${max}px`;
  }
  sizeNow();
  document.fonts?.ready.then(sizeNow);
  addEventListener('resize', sizeNow);
  function setBeat(i: number) {
    const b = BEATS[i];
    if (clockEl.textContent !== b.clock) { clockEl.textContent = b.clock; clockEl.classList.remove('roll'); void clockEl.offsetWidth; clockEl.classList.add('roll'); }
    dateEl.textContent = b.date;
    nowBox.querySelector('h4')!.textContent = b.feature;
    nowBox.querySelector('p')!.textContent = b.caption;
    nowBox.classList.remove('ld-enter'); void nowBox.offsetWidth; nowBox.classList.add('ld-enter');
    count.textContent = `${i + 1} of ${BEATS.length}`;
    chapters.forEach((c, j) => { c.classList.toggle('on', j === i); c.classList.toggle('done', j < i); c.setAttribute('aria-current', String(j === i)); });
  }
  /** Apply the whole timeline at time `now`. Idempotent, so jumping, pausing and looping are safe. */
  function render(now: number) {
    let i = 0;
    while (i + 1 < BEATS.length && now >= S[i + 1]) i++;
    if (i !== beat) { beat = i; setBeat(i); }
    const f = i > 0 && now < S[i] + swipeOf(i) ? BEATS[i - 1].focus : BEATS[i].focus;
    if (f !== focus) { focus = f; track.style.transform = `translateX(${-f * 100}%)`; tabs.forEach((tab, j) => tab.classList.toggle('on', j === f)); placeInk(f); }
    for (const { el, r } of ranged) el.classList.toggle('in', r.some(([a, b]) => now >= a && now < b));
    for (const el of types) {
      const text = el.dataset.type!, from = Number(el.dataset.typeAt), speed = Number(el.dataset.speed);
      const n = Math.max(0, Math.min(text.length, Math.floor((now - from) / speed)));
      if (el.textContent!.length !== n) el.textContent = text.slice(0, n);
    }
    for (const el of dones) el.classList.toggle('done', now >= Number(el.dataset.doneAt));
    for (const el of taps) { const a = Number(el.dataset.tap); el.classList.toggle('tapped', now >= a && now < a + 450); }
    for (const el of swaps) {
      const on = now >= Number(el.dataset.swapAt), text = on ? el.dataset.swap! : el.dataset.was!;
      if (el.textContent !== text) { el.textContent = text; el.classList.remove('flash'); if (on) { void el.offsetWidth; el.classList.add('flash'); } }
    }
    bar.classList.toggle('typing', focusRanges.some(([a, b]) => now >= a && now < b));
    chapters.forEach((c, j) => (c.querySelector<HTMLElement>('i')!.style.width = j === i ? `${Math.min(100, ((now - S[j]) / BEATS[j].ms) * 100)}%` : ''));
  }
  /** Jump to a time behind a short fade, so a skip never shows every card animating at once. */
  let fading = 0;
  function jump(to: number) {
    clearTimeout(fading);
    view.classList.add('ld-out');
    fading = window.setTimeout(() => {
      root.classList.add('ld-snap'); t = to; render(t); void root.offsetWidth; root.classList.remove('ld-snap');
      view.classList.remove('ld-out'); last = 0;
    }, 280);
  }
  function tick(now: number) {
    raf = 0;
    if (!root.isConnected || !playing || !visible) return;
    if (!view.classList.contains('ld-out')) {
      t += Math.min(64, now - (last || now));
      if (t >= END + 600) jump(0); else render(t);
    }
    last = now;
    raf = requestAnimationFrame(tick);
  }
  function run() { if (!raf && playing && visible) { last = 0; raf = requestAnimationFrame(tick); } }
  function label() {
    play.innerHTML = playing ? '<span aria-hidden="true">❚❚</span> Pause' : '<span aria-hidden="true">▶</span> Play';
    play.setAttribute('aria-pressed', String(playing));
  }

  play.addEventListener('click', () => { playing = !playing; label(); run(); });
  $('.ld-chapters').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-beat]');
    if (!b) return;
    const i = Number(b.dataset.beat);
    // Reduced motion: show each moment's finished state.
    if (still) { t = endOf(i) - 1; render(t); } else { jump(S[i]); run(); }
  });
  new IntersectionObserver((seen) => { visible = seen.some((s) => s.isIntersecting); run(); }, { threshold: 0.25 }).observe($('.ld-phone'));
  addEventListener('resize', () => focus >= 0 && placeInk(focus));

  root.classList.add('ld-snap'); t = still ? endOf(0) - 1 : 0; render(t); void root.offsetWidth; root.classList.remove('ld-snap');
  requestAnimationFrame(() => placeInk(focus));
  label();
}
