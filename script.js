/* ═══════════════════════════════════════════════════════════
   MOTHER'S DAY WEBSITE — SCRIPT.JS
   All interactive features: particles, carousel, music,
   envelope, confetti, typed text, counters, and more.
═══════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────
   1. LOADING SCREEN
────────────────────────────────────── */
function initLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  window.addEventListener('load', () => {
    setTimeout(() => {
      screen.classList.add('hidden');
      // Start hero animations after load
      initTyped();
      initHeartCanvas();
    }, 1800);
  });
}

/* ──────────────────────────────────────
   2. TYPED.JS — Hero Name Typewriter
   🌸 CUSTOMIZE: Edit the 'strings' array to change the typed text
────────────────────────────────────── */
function initTyped() {
  if (typeof Typed === 'undefined') return;
  new Typed('#typed-name', {
    // 🌸 Replace with your mother's name or nicknames
    strings: ['Mom ❤️', 'Our Hero ❤️', 'Our Everything ❤️'],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 2000,
    loop: true,
    showCursor: true,
    cursorChar: '|',
  });
}

/* ──────────────────────────────────────
   3. FLOATING HEARTS CANVAS (Hero)
────────────────────────────────────── */
function initHeartCanvas() {
  const canvas = document.getElementById('heart-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const emojis = ['❤️', '🌸', '💕', '🩷', '💖', '✨', '💝'];
  const particles = Array.from({ length: 28 }, () => createParticle(canvas));

  function createParticle(canvas, fromBottom = false) {
    return {
      x:      Math.random() * canvas.width,
      y:      fromBottom ? canvas.height + 20 : Math.random() * canvas.height,
      emoji:  emojis[Math.floor(Math.random() * emojis.length)],
      size:   12 + Math.random() * 22,
      speedY: 0.4 + Math.random() * 0.8,
      speedX: (Math.random() - 0.5) * 0.6,
      opacity:0.4 + Math.random() * 0.5,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.015 + Math.random() * 0.02,
    };
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.wobble += p.wobbleSpeed;
      p.x += p.speedX + Math.sin(p.wobble) * 0.4;
      p.y -= p.speedY;

      if (p.y < -30) {
        Object.assign(p, createParticle(canvas, true));
      }

      ctx.globalAlpha = p.opacity;
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.emoji, p.x, p.y);
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
}

/* ──────────────────────────────────────
   4. NAVBAR
────────────────────────────────────── */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('nav-toggle');
  const links    = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scrolled class
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // Mobile menu toggle
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ──────────────────────────────────────
   5. SCROLL PROGRESS BAR
────────────────────────────────────── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop    = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width    = `${(scrollTop / scrollHeight) * 100}%`;
  }, { passive: true });
}

/* ──────────────────────────────────────
   6. BACK TO TOP BUTTON
────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ──────────────────────────────────────
   7. DARK / LIGHT MODE TOGGLE
────────────────────────────────────── */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme') || 'light';
  applyTheme(saved);

  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

/* ──────────────────────────────────────
   8. GALLERY — GLightbox
────────────────────────────────────── */
function initGallery() {
  if (typeof GLightbox === 'undefined') return;
  GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    autoplayVideos: true,
    skin: 'clean',
  });
}

/* ──────────────────────────────────────
   9. MESSAGES CAROUSEL
────────────────────────────────────── */
function initCarousel() {
  const track  = document.getElementById('messages-track');
  const dotsEl = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('prev-msg');
  const nextBtn = document.getElementById('next-msg');

  if (!track) return;

  const cards = track.querySelectorAll('.message-card');
  let current = 0;
  let autoTimer;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function goTo(index) {
    current = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  function autoAdvance() {
    autoTimer = setInterval(() => goTo(current + 1), 15000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoAdvance();
  }

  autoAdvance();
}

/* ──────────────────────────────────────
   10. ENVELOPE / LETTER ANIMATION
────────────────────────────────────── */
function initEnvelope() {
  const envelope   = document.getElementById('envelope');
  const letterPaper = document.getElementById('letter-paper');
  const closeBtn   = document.getElementById('close-letter');

  if (!envelope || !letterPaper) return;

  envelope.addEventListener('click', () => {
    envelope.classList.add('opened');
    setTimeout(() => {
      letterPaper.classList.add('open');
    }, 300);
  });

  closeBtn.addEventListener('click', () => {
    letterPaper.classList.remove('open');
    setTimeout(() => {
      envelope.classList.remove('opened');
    }, 300);
  });

  // Close on backdrop click
  letterPaper.addEventListener('click', (e) => {
    if (e.target === letterPaper) {
      closeBtn.click();
    }
  });
}

/* ──────────────────────────────────────
   11. MUSIC PLAYER
   🌸 CUSTOMIZE: Add your song details to the playlist array below
────────────────────────────────────── */
function initMusicPlayer() {
  const audio       = document.getElementById('audio-player');
  const playBtn     = document.getElementById('play-btn');
  const playIcon    = document.getElementById('play-icon');
  const disc        = document.getElementById('music-disc');
  const titleEl     = document.getElementById('music-title');
  const artistEl    = document.getElementById('music-artist');
  const progressFill= document.getElementById('music-progress-fill');
  const currentTime = document.getElementById('music-current');
  const durationEl  = document.getElementById('music-duration');
  const prevBtn     = document.getElementById('prev-track');
  const nextBtn     = document.getElementById('next-track');

  if (!audio) return;

  // 🌸 CUSTOMIZE: Add your songs here
  const playlist = [
    {
      title: 'A Song for Mom',
      artist: 'Dedicated with all our love ❤️',
      src: 'assets/MP4 to MP3 Converter - FreeConvert.com.mp3', // 🌸 Replace with your music file path
    },
    // Add more songs:
    // { title: 'Second Song', artist: 'Artist Name', src: 'assets/music/song2.mp3' },
  ];

  let trackIndex = 0;
  let isPlaying  = false;

  function loadTrack(index) {
    const track = playlist[index];
    if (!track) return;
    titleEl.textContent  = track.title;
    artistEl.textContent = track.artist;
    audio.src = track.src;
    audio.load();
  }

  function togglePlay() {
    if (!audio.src || audio.src.endsWith('/')) {
      // No audio loaded — show tip
      return;
    }
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        // Autoplay blocked — user must interact
      });
    }
  }

  audio.addEventListener('play',  () => {
    isPlaying = true;
    playIcon.textContent = '⏸';
    disc.classList.add('playing');
  });

  audio.addEventListener('pause', () => {
    isPlaying = false;
    playIcon.textContent = '▶';
    disc.classList.remove('playing');
  });

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${pct}%`;
    currentTime.textContent  = formatTime(audio.currentTime);
  });

  audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('ended', () => {
    trackIndex = (trackIndex + 1) % playlist.length;
    loadTrack(trackIndex);
    audio.play().catch(() => {});
  });

  playBtn.addEventListener('click', togglePlay);

  prevBtn.addEventListener('click', () => {
    trackIndex = (trackIndex - 1 + playlist.length) % playlist.length;
    loadTrack(trackIndex);
    if (isPlaying) audio.play().catch(() => {});
  });

  nextBtn.addEventListener('click', () => {
    trackIndex = (trackIndex + 1) % playlist.length;
    loadTrack(trackIndex);
    if (isPlaying) audio.play().catch(() => {});
  });

  // Progress bar click to seek
  const progressBar = document.querySelector('.music-progress-bar');
  if (progressBar) {
    progressBar.addEventListener('click', (e) => {
      const rect = progressBar.getBoundingClientRect();
      const pct  = (e.clientX - rect.left) / rect.width;
      audio.currentTime = pct * audio.duration;
    });
  }

  loadTrack(trackIndex);
  // Auto-play on load
  audio.play().catch(() => {
    // Autoplay blocked by browser — user can click play button
  });
}

function formatTime(secs) {
  if (isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
document.addEventListener("DOMContentLoaded", function () {
    const audio = document.getElementById("audio-player");

    // Try to play automatically when the page loads
    audio.play().catch(() => {
        console.log("Autoplay was blocked by the browser.");

        // Play after the user's first interaction if autoplay is blocked
        document.addEventListener(
            "click",
            function () {
                audio.play();
            },
            { once: true }
        );
    });
});

/* ──────────────────────────────────────
   12. CELEBRATION COUNTER
   🌸 CUSTOMIZE: Set data-birth-year in the HTML to your mother's birth year
────────────────────────────────────── */
function initCounter() {
  const el = document.getElementById('birth-year-data');
  if (!el) return;

  const birthYear = parseInt(el.dataset.birthYear) || 1960; // 🌸 Default fallback
  const now = new Date();
  const years = now.getFullYear() - birthYear;
  const days  = Math.floor((now - new Date(birthYear, 0, 1)) / (1000 * 60 * 60 * 24));

  function animateCount(id, target, duration = 2000) {
    const el = document.getElementById(id);
    if (!el) return;
    const start = performance.now();
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  // Trigger when section is visible
  const section = document.getElementById('countdown');
  if (!section) return;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCount('cnt-years', years);
      animateCount('cnt-days',  days, 2500);
      observer.disconnect();
    }
  }, { threshold: 0.4 });

  observer.observe(section);
}

/* ──────────────────────────────────────
   13. CONFETTI (Canvas Confetti)
────────────────────────────────────── */
function initConfetti() {
  const btn = document.getElementById('confetti-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (typeof confetti === 'undefined') return;

    // Big burst
    confetti({
      particleCount: 180,
      spread: 100,
      startVelocity: 50,
      origin: { x: 0.5, y: 0.6 },
      colors: ['#e8637a', '#f7b8c4', '#d4a44c', '#f0d285', '#b89fd4', '#ffffff'],
    });

    // Left side
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.7 },
        colors: ['#e8637a', '#f0d285', '#b89fd4'],
      });
    }, 300);

    // Right side
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.7 },
        colors: ['#e8637a', '#f0d285', '#b89fd4'],
      });
    }, 500);

    // Hearts
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { x: 0.5, y: 0.5 },
        shapes: ['circle'],
        colors: ['#e8637a', '#c94060'],
        scalar: 1.5,
      });
    }, 700);
  });
}

/* ──────────────────────────────────────
   14. AOS — Animate on Scroll
────────────────────────────────────── */
function initAOS() {
  if (typeof AOS === 'undefined') return;
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
  });
}

/* ──────────────────────────────────────
   15. SMOOTH SCROLL for anchor links
────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"], .scroll-to[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = document.getElementById('navbar')?.offsetHeight || 70;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ──────────────────────────────────────
   16. AUTO-CONFETTI on Finale visibility
────────────────────────────────────── */
function initFinaleObserver() {
  const finale = document.getElementById('finale');
  if (!finale || typeof confetti === 'undefined') return;

  let fired = false;
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      // Gentle entry confetti
      setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 80,
          origin: { x: 0.5, y: 0.7 },
          colors: ['#e8637a', '#f7b8c4', '#d4a44c', '#b89fd4'],
          gravity: 0.8,
        });
      }, 500);
    }
  }, { threshold: 0.5 });

  observer.observe(finale);
}

/* ──────────────────────────────────────
   17. RANDOM FLOATING HEARTS (body overlay)
────────────────────────────────────── */
function initRandomHearts() {
  const heartEmojis = ['❤️', '🌸', '💕', '💖', '🩷'];

  function spawnHeart() {
    const heart = document.createElement('div');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.cssText = `
      position: fixed;
      left: ${Math.random() * 100}vw;
      bottom: -40px;
      font-size: ${14 + Math.random() * 20}px;
      opacity: ${0.4 + Math.random() * 0.4};
      pointer-events: none;
      z-index: 10;
      animation: floatHeartUp ${4 + Math.random() * 4}s ease-out forwards;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }

  // Add keyframe dynamically
  if (!document.getElementById('heart-keyframe')) {
    const style = document.createElement('style');
    style.id = 'heart-keyframe';
    style.textContent = `
      @keyframes floatHeartUp {
        0%   { transform: translateY(0) rotate(0deg); opacity: 0.8; }
        100% { transform: translateY(-110vh) rotate(${Math.random() > 0.5 ? '' : '-'}30deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  // Spawn hearts intermittently
  setInterval(spawnHeart, 3500);
}

/* ──────────────────────────────────────
   18. SECTION ENTRANCE SHIMMER
   Adds a subtle glow to sections as they enter viewport
────────────────────────────────────── */
function initSectionGlow() {
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.style.transition = 'background 0.8s ease';
    });
  }, { threshold: 0.1 });
  sections.forEach(s => observer.observe(s));
}

/* ──────────────────────────────────────
   19. REASON CARDS — Heart burst on hover
────────────────────────────────────── */
function initReasonCards() {
  document.querySelectorAll('.reason-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.reason-icon');
      if (icon) {
        icon.style.animation = 'none';
        icon.offsetHeight; // reflow
        icon.style.animation = 'heartPulse 0.4s ease';
      }
    });
  });
}

/* ──────────────────────────────────────
   20. TIMELINE CARDS — Highlight on scroll
────────────────────────────────────── */
function initTimeline() {
  const timelineCards = document.querySelectorAll('.timeline-card');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.borderColor = 'rgba(232,99,122,0.4)';
      }
    });
  }, { threshold: 0.6 });
  timelineCards.forEach(c => observer.observe(c));
}

/* ──────────────────────────────────────
   INIT — Run everything when DOM is ready
────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();    // 1. Loading screen
  initNavbar();           // 4. Navbar
  initScrollProgress();   // 5. Scroll progress bar
  initBackToTop();        // 6. Back to top
  initThemeToggle();      // 7. Dark/light mode
  initGallery();          // 8. GLightbox gallery
  initCarousel();         // 9. Messages carousel
  initEnvelope();         // 10. Envelope/letter
  initMusicPlayer();      // 11. Music player
  initCounter();          // 12. Celebration counter
  initConfetti();         // 13. Confetti button
  initAOS();              // 14. AOS scroll animations
  initSmoothScroll();     // 15. Smooth scrolling
  initFinaleObserver();   // 16. Auto confetti on finale
  initRandomHearts();     // 17. Floating hearts
  initSectionGlow();      // 18. Section glow
  initReasonCards();      // 19. Reason card effects
  initTimeline();         // 20. Timeline highlights
});