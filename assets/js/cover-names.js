/* Couple's names written on the blank card the opening film ends on. */
(() => {
  'use strict';
  const stage = document.getElementById('coverStage');
  const video = document.getElementById('envVideo');
  const names = window.OLIVE_CONFIG?.hero?.names || [];
  if (!stage || !video || names.length < 2) return;

  const box = document.createElement('div');
  box.className = 'cover-names';
  box.setAttribute('aria-hidden', 'true');
  const line = (cls, text) => { const s = document.createElement('span'); s.className = cls; s.textContent = text; return s; };
  box.append(line('cn-name', names[0]), line('cn-amp', '&'), line('cn-name', names[1]));
  stage.appendChild(box);

  // The card is fully open from about 3.6 s into the film.
  const SHOW_AT = 3.5;
  const check = () => { if (video.currentTime >= SHOW_AT || video.ended) box.classList.add('show'); };
  video.addEventListener('timeupdate', check);
  video.addEventListener('ended', check);
})();
