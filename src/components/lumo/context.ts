// How Lumo knows things: everything you have feeds Lumo, which decides what you see and where.
import { app, ui } from './day';
import { esc } from './util';

const SOURCES: [icon: string, name: string][] = [
  [app('notes'), 'Notes and voice notes'], [ui('message-circle'), 'Chats with Lumo'], [app('whatsapp'), 'WhatsApp'],
  [app('gmail'), 'Gmail'], [app('notion'), 'Notion'], [app('library'), 'Any website'], [ui('bell'), 'Notifications'], [ui('clock'), 'System events'],
];
const OUT: [string, string][] = [
  ['Home', 'What needs you right now'],
  ['App cues', 'The apps you need for this moment'],
  ['Focuses', 'One page per part of your life'],
  ['Search and Ask', 'Answers as cards you can use'],
  ['Notification Center', 'Sorted, so promos wait quietly'],
];

export function mountContext(root: HTMLElement) {
  root.classList.add('ld');
  root.innerHTML = `<div class="ld-ctx">
    <div class="ld-ctx-col"><h5>Everything you have</h5><div class="ld-ctx-srcs">${SOURCES.map(([i, n]) => `<span class="ld-ctx-src">${i}${esc(n)}</span>`).join('')}</div></div>
    <i class="ld-ctx-flow" aria-hidden="true"></i>
    <div class="ld-ctx-core"><span class="ld-orb" aria-hidden="true"></span><b>Lumo</b><span>Reads it all together and decides what matters</span></div>
    <i class="ld-ctx-flow" aria-hidden="true"></i>
    <div class="ld-ctx-col"><h5>What you see</h5><div class="ld-ctx-out">${OUT.map(([t, d]) => `<div><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div></div>
  </div>`;
}
