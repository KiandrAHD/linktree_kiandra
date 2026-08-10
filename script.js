/* ===== 3D TILT EFFECT ===== */
(function () {
  const cards = document.querySelectorAll('[data-tilt]');

  cards.forEach((card) => {
    card.style.transformStyle = 'preserve-3d';
    card.style.willChange = 'transform';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const tiltX = (y - centerY) / centerY * 3;
      const tiltY = (centerX - x) / centerX * 3;

      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.01)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });
})();

/* ===== COPY BUTTON FUNCTIONALITY (icon-only feedback) ===== */
(function () {
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');

      try {
        await navigator.clipboard.writeText(textToCopy);

        // Visual feedback: brighten + scale up briefly
        btn.classList.add('copied');
        setTimeout(() => {
          btn.classList.remove('copied');
        }, 1500);
      } catch (err) {
        console.error('Failed to copy text:', err);
      }
    });
  });
})();

/* ===== MUSIC PLAYER TOGGLE (starts PLAYING by default) ===== */
(function () {
  const toggle = document.getElementById('music-toggle');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const equalizerBars = document.querySelectorAll('.equalizer-bar');

  if (!toggle || !playIcon || !pauseIcon) return;

  let isPlaying = true; // Starts in playing state (autoplay visualizer)

  // Ensure initial state reflects "playing"
  playIcon.classList.add('hidden');
  pauseIcon.classList.remove('hidden');
  equalizerBars.forEach((bar) => {
    bar.style.animationPlayState = 'running';
  });

  toggle.addEventListener('click', () => {
    isPlaying = !isPlaying;

    if (isPlaying) {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
      equalizerBars.forEach((bar) => {
        bar.style.animationPlayState = 'running';
      });
    } else {
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
      equalizerBars.forEach((bar) => {
        bar.style.animationPlayState = 'paused';
      });
    }
  });
})();

/* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();