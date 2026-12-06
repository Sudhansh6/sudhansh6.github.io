// How Lumo knows things: everything you have feeds one private index, which Home, Ask and each Focus read from.
import { app, ui } from './day';
import { esc } from './util';

const SOURCES: [icon: string, name: string][] = [
  [app('notes'), 'Notes and voice notes'], [ui('message-circle'), 'Chats with Lumo'], [app('whatsapp'), 'Messages'],
  [app('gmail'), 'Mail'], [app('calendar'), 'Calendar'], [app('slack'), 'Slack'], [app('notion'), 'Notion'],
  [app('library'), 'Any website'], [ui('bell'), 'Notifications'],
];
const OUT: [string, string][] = [
  ['Home', 'Shows what needs you right now'],
  ['Search and Ask', 'Finds anything, answers with cards'],
  ['Focuses', 'One page per part of your life'],
];

export function mountContext(root: HTMLElement) {
  root.classList.add('ld');
  root.innerHTML = `<div class="ld-ctx">
    <div class="ld-ctx-col"><h5>Everything you have</h5><div class="ld-ctx-srcs">${SOURCES.map(([i, n]) => `<span class="ld-ctx-src">${i}${esc(n)}</span>`).join('')}</div></div>
    <i class="ld-ctx-flow" aria-hidden="true"></i>
    <div class="ld-ctx-core"><span class="ld-orb" aria-hidden="true"></span><b>One index</b><span>Search across all of it at once, kept on your phone</span></div>
    <i class="ld-ctx-flow" aria-hidden="true"></i>
    <div class="ld-ctx-col"><h5>What you see</h5><div class="ld-ctx-out">${OUT.map(([t, d]) => `<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div></div>
  </div>`;
}
