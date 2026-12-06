// Recordings from the phone, made on synthetic [Test] data only (never real notifications, messages or accounts).
// To add one: drop the file at its `src` under public/ and set `ready: true`. Until then the slot is a placeholder.
import { esc } from './util';

const MEDIA: { src: string; caption: string; ready: boolean }[] = [
  { src: '/assets/video/lumo/one-bar.mp4', caption: 'One bar: a conversion, then a flight', ready: false },
  { src: '/assets/video/lumo/flights-card.mp4', caption: 'Editing a flights card in place', ready: false },
  { src: '/assets/img/lumo/home-and-focus.webp', caption: 'Home, then a trip Focus', ready: false },
];

export function mountMedia(root: HTMLElement) {
  root.classList.add('ld');
  root.innerHTML = `<div class="ld-media">${MEDIA.map((m) => m.ready
    ? `<figure class="ld-slot ready">${m.src.endsWith('.mp4')
      ? `<video src="${esc(m.src)}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(m.caption)}"></video>`
      : `<img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy" />`}</figure>`
    : `<div class="ld-slot" role="img" aria-label="Placeholder: ${esc(m.caption)}"><b>${esc(m.caption)}</b><span>Synthetic recording coming soon</span><span class="ld-mono">${esc(m.src)}</span></div>`).join('')}</div>`;
}
