/* ===== Starfield Canvas (Opening Screen) ===== */
(function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.005
      });
    }
  }

  function draw() {
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, width, height);

    const gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width * 0.6);
    gradient.addColorStop(0, 'rgba(88, 28, 135, 0.15)');
    gradient.addColorStop(0.5, 'rgba(30, 27, 75, 0.1)');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => {
      star.opacity += star.twinkleSpeed;
      if (star.opacity > 1 || star.opacity < 0.2) star.twinkleSpeed *= -1;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
      ctx.fill();

      star.y -= star.speed;
      if (star.y < 0) {
        star.y = height;
        star.x = Math.random() * width;
      }
    });

    requestAnimationFrame(draw);
  }

  resize();
  createStars(200);
  draw();
  window.addEventListener('resize', () => { resize(); createStars(200); });
})();

/* ===== Typewriter Effect ===== */
function typewriter(element, text, speed = 40) {
  return new Promise(resolve => {
    let i = 0;
    element.textContent = '';
    const interval = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(interval);
        element.classList.add('done');
        resolve();
      }
    }, speed);
  });
}

async function initTypewriters() {
  const elements = document.querySelectorAll('.typewriter');
  for (const el of elements) {
    const text = el.getAttribute('data-text');
    if (text) await typewriter(el, text, 35);
    await new Promise(r => setTimeout(r, 400));
  }
}

/* ===== Enter Universe ===== */
const enterBtn = document.getElementById('enter-btn');
const opening = document.getElementById('opening');
const universe = document.getElementById('universe');

enterBtn.addEventListener('click', () => {
  opening.classList.add('fade-out');
  setTimeout(() => {
    opening.classList.add('hidden');
    opening.classList.remove('active');
    universe.classList.remove('hidden');
    initUniverse();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 1200);
});

initTypewriters();

/* ===== Sparkle Mouse Trail ===== */
(function initSparkleTrail() {
  const canvas = document.getElementById('sparkle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  document.addEventListener('mousemove', e => {
    for (let i = 0; i < 3; i++) {
      particles.push({
        x: e.clientX + (Math.random() - 0.5) * 20,
        y: e.clientY + (Math.random() - 0.5) * 20,
        size: Math.random() * 4 + 2,
        life: 1,
        decay: Math.random() * 0.02 + 0.015,
        hue: Math.random() * 60 + 260
      });
    }
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {
      p.life -= p.decay;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.life})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== Universe Initialization ===== */
function initUniverse() {
  initBackgroundParticles();
  initScrollAnimations();
  initSectionNav();
  initPolaroids();
  initMusic();
  initEnvelope();
  initConfetti();
  initMusicTypewriter();
}

/* ===== Background Floating Stars with Hidden Messages ===== */
const surpriseMessages = [
  "You're the best! 💫",
  "Sanjana = Sunshine ☀️",
  "Friendship goals! 🌟",
  "Always in my heart ❤️",
  "You're one of a kind ✨",
  "Best friend forever! 🌸",
  "Grateful for you 🙏",
  "Our bond is magic 🪄",
  "You make life beautiful 🌈",
  "Cheers to us! 🥂"
];

function initBackgroundParticles() {
  const container = document.getElementById('bg-particles');
  const tooltip = document.getElementById('star-surprise');
  let surpriseIndex = 0;

  for (let i = 0; i < 40; i++) {
    const star = document.createElement('div');
    star.className = 'bg-star';
    if (i % 5 === 0) star.classList.add('surprise-star');
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDuration = `${Math.random() * 15 + 10}s`;
    star.style.animationDelay = `${Math.random() * 10}s`;

    if (star.classList.contains('surprise-star')) {
      star.addEventListener('click', e => {
        const msg = surpriseMessages[surpriseIndex % surpriseMessages.length];
        surpriseIndex++;
        tooltip.textContent = msg;
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY - 50}px`;
        tooltip.classList.add('show');
        setTimeout(() => tooltip.classList.remove('show'), 2500);
      });
    }

    container.appendChild(star);
  }
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        if (entry.target.classList.contains('timeline-item')) return;

        entry.target.querySelectorAll('.timeline-item').forEach((item, i) => {
          setTimeout(() => item.classList.add('visible'), i * 200);
        });

        entry.target.querySelectorAll('.special-card').forEach((card, i) => {
          setTimeout(() => card.classList.add('visible'), i * 150);
        });
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.section-header, .timeline, .special-cards, .timeline-item').forEach(el => {
    observer.observe(el);
  });

  document.querySelectorAll('.timeline-item').forEach(item => observer.observe(item));
}

/* ===== Section Navigation ===== */
function initSectionNav() {
  const nav = document.getElementById('section-nav');
  const buttons = nav.querySelectorAll('button');
  const sections = document.querySelectorAll('.universe-section');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-section');
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    });
  });

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        buttons.forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-section') === id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));
}

/* ===== Polaroid Photo Modal ===== */
function initPolaroids() {
  const polaroids = document.querySelectorAll('.polaroid');
  const modal = document.getElementById('photo-modal');
  const modalPhoto = document.getElementById('modal-photo');
  const modalMessage = document.getElementById('modal-message');
  const modalClose = document.getElementById('modal-close');

  polaroids.forEach(polaroid => {
    polaroid.addEventListener('click', () => {
      const photo = polaroid.querySelector('.polaroid-photo');
      const message = polaroid.querySelector('.memory-message').textContent;
      const img = photo.querySelector('img');

      modalPhoto.style.background = '';
      if (img) {
        modalPhoto.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
      } else {
        modalPhoto.style.background = photo.style.background;
        modalPhoto.innerHTML = photo.innerHTML;
      }
      modalMessage.textContent = message;
      modal.classList.add('active');
    });
  });

  function closeModal() {
    modal.classList.remove('active');
  }

  modalClose.addEventListener('click', closeModal);
  modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ===== Music Player ===== */
function initMusic() {
  const btn = document.getElementById('music-btn');
  const vinyl = document.getElementById('vinyl');
  const waves = document.getElementById('music-waves');
  const btnIcon = btn.querySelector('.music-btn-icon');
  const btnText = btn.querySelector('.music-btn-text');
  const audio = document.getElementById('friendship-song');

  function setPlayingState(playing) {
    vinyl.classList.toggle('spinning', playing);
    waves.classList.toggle('active', playing);
    btn.classList.toggle('playing', playing);
    btnIcon.textContent = playing ? '⏸' : '▶';
    btnText.textContent = playing ? 'Pause' : 'Play Our Song';
  }

  btn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => setPlayingState(true)).catch(() => {});
    } else {
      audio.pause();
      setPlayingState(false);
    }
  });

  audio.addEventListener('ended', () => setPlayingState(false));
}

function initMusicTypewriter() {
  const el = document.querySelector('.typewriter-music');
  if (!el) return;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const text = el.getAttribute('data-text');
      typewriter(el, text, 40);
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(el);
}

/* ===== Envelope ===== */
function initEnvelope() {
  const envelope = document.getElementById('envelope');
  const hint = document.getElementById('envelope-hint');
  let opened = false;

  envelope.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    envelope.classList.add('open');
    hint.style.opacity = '0';

    for (let i = 0; i < 20; i++) {
      setTimeout(() => createMiniSparkle(envelope), i * 80);
    }
  });
}

function createMiniSparkle(element) {
  const rect = element.getBoundingClientRect();
  const sparkle = document.createElement('div');
  sparkle.textContent = '✨';
  sparkle.style.cssText = `
    position: fixed;
    left: ${rect.left + rect.width / 2 + (Math.random() - 0.5) * 100}px;
    top: ${rect.top + rect.height / 2 + (Math.random() - 0.5) * 60}px;
    font-size: ${Math.random() * 12 + 10}px;
    pointer-events: none;
    z-index: 9999;
    animation: sparkle-fade 1s ease forwards;
  `;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
}

const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
  @keyframes sparkle-fade {
    0% { opacity: 1; transform: scale(0) rotate(0deg); }
    50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
    100% { opacity: 0; transform: scale(0) rotate(360deg) translateY(-30px); }
  }
`;
document.head.appendChild(sparkleStyle);

/* ===== Confetti ===== */
function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let confetti = [];
  let animating = false;
  let width, height;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  function createConfetti() {
    const colors = ['#a855f7', '#ec4899', '#6366f1', '#fbbf24', '#f472b6', '#818cf8'];
    confetti = [];
    for (let i = 0; i < 150; i++) {
      confetti.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * 3 + 2,
        angle: Math.random() * Math.PI * 2,
        spin: Math.random() * 0.2 - 0.1,
        opacity: Math.random() * 0.5 + 0.5
      });
    }
  }

  function drawConfetti() {
    ctx.clearRect(0, 0, width, height);
    let active = false;

    confetti.forEach(c => {
      c.y += c.speed;
      c.x += Math.sin(c.angle) * 2;
      c.angle += c.spin;

      if (c.y < height + 20) active = true;

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.globalAlpha = c.opacity;
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    });

    if (active) {
      requestAnimationFrame(drawConfetti);
    } else {
      animating = false;
    }
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !animating) {
      animating = true;
      createConfetti();
      drawConfetti();
    }
  }, { threshold: 0.3 });

  const surpriseSection = document.getElementById('surprise');
  if (surpriseSection) observer.observe(surpriseSection);
}

/* ===== Opening Screen Hidden Star Surprises ===== */
(function initOpeningStarSurprises() {
  const canvas = document.getElementById('starfield');
  const tooltip = document.getElementById('star-surprise');
  let index = 0;

  canvas.addEventListener('click', e => {
    if (!opening.classList.contains('active') && !opening.classList.contains('fade-out')) return;
    if (opening.classList.contains('hidden')) return;

    const msg = surpriseMessages[index % surpriseMessages.length];
    index++;
    tooltip.textContent = msg;
    tooltip.style.left = `${e.clientX}px`;
    tooltip.style.top = `${e.clientY - 50}px`;
    tooltip.classList.add('show');
    setTimeout(() => tooltip.classList.remove('show'), 2500);
  });
})();
