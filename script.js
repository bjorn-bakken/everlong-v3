const intro = document.querySelector('#intro'), experience = document.querySelector('#experience'), begin = document.querySelector('#begin'), replay = document.querySelector('#replay'), exitFullscreen = document.querySelector('#exit-fullscreen'); function mode() { const portrait = matchMedia('(orientation: portrait)').matches; const desktop = matchMedia('(min-width: 900px) and (pointer: fine)').matches; experience.classList.toggle('mode-desktop', desktop); experience.dataset.mode = desktop ? 'desktop' : portrait ? 'portrait' : 'landscape'; } function play() { resetZoom(); mode(); experience.classList.remove('playing'); void experience.offsetWidth; experience.classList.add('playing'); zoomTimer = setTimeout(() => { experience.classList.add('zoom-ready'); }, 14000); } begin.addEventListener('click', () => { intro.hidden = true; experience.hidden = false; play(); if (document.fullscreenEnabled && !document.fullscreenElement) { document.documentElement.requestFullscreen().catch(() => { }) } }); replay.addEventListener('click', play); exitFullscreen.addEventListener('click', () => { if (document.fullscreenElement) { document.exitFullscreen().catch(() => { }) } }); document.addEventListener('fullscreenchange', () => { exitFullscreen.hidden = !document.fullscreenElement; }); addEventListener('resize', mode); addEventListener('orientationchange', mode); mode();

/* Everlong: touch exploration of the FINAL artwork only.
   No changes to the 14-second animation or fullscreen handling. */
const zoomStage = document.querySelector('.stage');
const zoomImage = zoomStage?.querySelector('.final');
let zoomTimer = null;
let zoomScale = 1, zoomX = 0, zoomY = 0;
let touchStartDistance = 0, touchStartScale = 1;
let touchStartX = 0, touchStartY = 0, panStartX = 0, panStartY = 0;
let lastTap = 0;
function zoomAllowed() { return !!zoomImage && experience.classList.contains('zoom-ready'); }
function applyZoom() {
  if (!zoomImage) return;
  const bounds = zoomStage.getBoundingClientRect();
  const maxX = Math.max(0, (zoomScale - 1) * bounds.width / 2);
  const maxY = Math.max(0, (zoomScale - 1) * bounds.height / 2);
  zoomX = Math.max(-maxX, Math.min(maxX, zoomX));
  zoomY = Math.max(-maxY, Math.min(maxY, zoomY));
  zoomImage.style.setProperty('--zoom-scale', String(zoomScale));
  zoomImage.style.setProperty('--zoom-x', zoomX + 'px');
  zoomImage.style.setProperty('--zoom-y', zoomY + 'px');
}
function resetZoom() {
  clearTimeout(zoomTimer);
  experience.classList.remove('zoom-ready');
  zoomScale = 1; zoomX = 0; zoomY = 0;
  applyZoom();
}
function distance(a, b) { return Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY); }
if (zoomStage && zoomImage) {
  zoomStage.addEventListener('touchstart', e => {
    if (!zoomAllowed()) return;
    if (e.touches.length === 2) {
      touchStartDistance = distance(e.touches[0], e.touches[1]);
      touchStartScale = zoomScale;
    } else if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      panStartX = zoomX; panStartY = zoomY;
    }
  }, {passive:false});
  zoomStage.addEventListener('touchmove', e => {
    if (!zoomAllowed()) return;
    if (e.touches.length === 2 && touchStartDistance > 0) {
      e.preventDefault();
      zoomScale = Math.max(1, Math.min(3, touchStartScale * distance(e.touches[0], e.touches[1]) / touchStartDistance));
      if (zoomScale === 1) { zoomX = 0; zoomY = 0; }
      applyZoom();
    } else if (e.touches.length === 1 && zoomScale > 1) {
      e.preventDefault();
      zoomX = panStartX + e.touches[0].clientX - touchStartX;
      zoomY = panStartY + e.touches[0].clientY - touchStartY;
      applyZoom();
    }
  }, {passive:false});
  zoomStage.addEventListener('touchend', e => {
    if (!zoomAllowed()) return;
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      panStartX = zoomX; panStartY = zoomY;
    }
    if (e.touches.length === 0 && e.changedTouches.length === 1) {
      const now = Date.now();
      if (now-lastTap < 320) { zoomScale = 1; zoomX = 0; zoomY = 0; applyZoom(); }
      lastTap = now;
    }
  });
  zoomStage.addEventListener('dblclick', () => {
    if (!zoomAllowed()) return;
    zoomScale = zoomScale > 1 ? 1 : 2;
    zoomX = 0; zoomY = 0; applyZoom();
  });
  addEventListener('resize', () => { if (zoomAllowed()) applyZoom(); });
}
