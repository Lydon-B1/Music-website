// Music portfolio script
document.addEventListener('DOMContentLoaded', () => {
  // set year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const audio = document.getElementById('audioPlayer');
  const playlistEl = document.getElementById('playlist');
  let playlist = [];
  let current = 0;

  function loadTrack(index) {
    const item = playlist[index];
    if (!item) return;
    const src = item.getAttribute('data-src');
    audio.src = src;
    // highlight
    playlist.forEach(li => li.classList.remove('active'));
    item.classList.add('active');
    current = index;
  }

  // If an audio manifest is present, populate the playlist dynamically.
  if (window.playlistFiles && Array.isArray(window.playlistFiles) && playlistEl) {
    playlistEl.innerHTML = '';
    window.playlistFiles.forEach((f, idx) => {
      const li = document.createElement('li');
      li.setAttribute('data-src', f.src);
      li.textContent = f.title || f.src.split('/').pop();
      li.addEventListener('click', () => {
        loadTrack(idx);
        audio.play().catch(() => {});
      });
      playlistEl.appendChild(li);
    });
    playlist = Array.from(playlistEl.querySelectorAll('li'));
  } else {
    // fallback: use any li elements already in the DOM
    playlist = Array.from(document.querySelectorAll('#playlist li'));
    playlist.forEach((li, idx) => {
      li.addEventListener('click', () => {
        loadTrack(idx);
        audio.play().catch(() => {});
      });
    });
  }

  // prev / next
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    const i = (current - 1 + playlist.length) % playlist.length;
    loadTrack(i);
    audio.play().catch(() => {});
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    const i = (current + 1) % playlist.length;
    loadTrack(i);
    audio.play().catch(() => {});
  });

  // when track ends, go to next
  audio.addEventListener('ended', () => {
    const i = (current + 1) % playlist.length;
    loadTrack(i);
    audio.play().catch(() => {});
  });

  // initialize first track if available
  if (playlist.length > 0) {
    loadTrack(0);
  }

  // Small UX: pause video when audio plays
  const video = document.getElementById('showreel');
  if (audio && video) {
    audio.addEventListener('play', () => { if (!video.paused) video.pause(); });
  }
});
