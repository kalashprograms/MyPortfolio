/* ========================================
   DEEP SPACE PORTFOLIO — JavaScript
   Kalash Bhargava
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  //  STARFIELD CANVAS
  // ==========================================
  const starCanvas = document.getElementById('starfield-canvas');
  const starCtx = starCanvas.getContext('2d');
  let stars = [];
  const STAR_COUNT = 250;

  function resizeStarCanvas() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        radius: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.7 + 0.1,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.85 ? '#b24bff' : (Math.random() > 0.7 ? '#00e5ff' : '#ffffff')
      });
    }
  }

  function drawStars(time) {
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    stars.forEach(star => {
      const flicker = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7;
      const alpha = star.opacity * flicker;
      starCtx.beginPath();
      starCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      starCtx.fillStyle = star.color;
      starCtx.globalAlpha = alpha;
      starCtx.fill();
    });
    starCtx.globalAlpha = 1;
  }

  function animateStars(time) {
    drawStars(time);
    requestAnimationFrame(animateStars);
  }

  resizeStarCanvas();
  createStars();
  requestAnimationFrame(animateStars);
  window.addEventListener('resize', () => {
    resizeStarCanvas();
    createStars();
  });



  // ==========================================
  //  TYPED TEXT EFFECT
  // ==========================================
  const phrases = [
    'Exploring the Universe of Code',
    'B.Tech CSE @ OIST',
    'Java Developer & DSA Enthusiast',
    'NVIDIA GenAI Certified',
    'Cosmology & Marvel Fanatic 🌌'
  ];
  const typedOutput = document.getElementById('typed-output');
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 60;

  function typeEffect() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      typedOutput.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 30;
    } else {
      typedOutput.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 70;
    }

    if (!isDeleting && charIndex === current.length) {
      typingSpeed = 2000; // Pause
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
  }
  setTimeout(typeEffect, 1200);

  // ==========================================
  //  NAVBAR SCROLL EFFECT
  // ==========================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ==========================================
  //  MOBILE NAV TOGGLE
  // ==========================================
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // ==========================================
  //  SCROLL REVEAL (Intersection Observer)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  //  PARALLAX SCROLLING
  // ==========================================
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    starCanvas.style.transform = `translateY(${scrolled * 0.3}px)`;
  });
});
