/* ===== CURSOR GLOW TRACKER ===== */
(function () {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;
  const speed = 0.08;

  function animate() {
    currentX += (mouseX - currentX) * speed;
    currentY += (mouseY - currentY) * speed;
    glow.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(animate);
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.classList.add('visible');
  });

  document.addEventListener('mouseleave', () => {
    glow.classList.remove('visible');
  });

  animate();
})();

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

/* ===== COPY BUTTON FUNCTIONALITY ===== */
(function () {
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      const copyText = btn.querySelector('.copy-text');
      const copiedText = btn.querySelector('.copied-text');

      try {
        await navigator.clipboard.writeText(textToCopy);

        // Show "Copied!" feedback
        if (copyText) copyText.classList.add('hidden');
        if (copiedText) copiedText.classList.remove('hidden');

        // Reset after 2 seconds
        setTimeout(() => {
          if (copyText) copyText.classList.remove('hidden');
          if (copiedText) copiedText.classList.add('hidden');
        }, 2000);
      } catch (err) {
        console.error('Failed to copy text:', err);
      }
    });
  });
})();

/* ===== MUSIC PLAYER TOGGLE ===== */
(function () {
  const toggle = document.getElementById('music-toggle');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const equalizerBars = document.querySelectorAll('.equalizer-bar');

  if (!toggle || !playIcon || !pauseIcon) return;

  let isPlaying = false;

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

  // Initialize equalizer as paused
  equalizerBars.forEach((bar) => {
    bar.style.animationPlayState = 'paused';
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
