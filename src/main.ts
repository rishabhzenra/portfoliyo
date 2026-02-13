import './style.css';

// ===== STARFIELD BACKGROUND =====
function initStarfield() {
  const canvas = document.getElementById('starfield') as HTMLCanvasElement;
  if (!canvas) return;
  const ctx = canvas.getContext('2d')!;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  interface Star {
    x: number;
    y: number;
    radius: number;
    opacity: number;
    twinkleSpeed: number;
    phase: number;
  }

  const stars: Star[] = [];
  const STAR_COUNT = Math.min(Math.floor((width * height) / 2000), 600);

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.2 + 0.15,
      opacity: Math.random() * 0.5 + 0.08,
      twinkleSpeed: Math.random() * 0.01 + 0.002,
      phase: Math.random() * Math.PI * 2,
    });
  }

  // Shooting stars
  interface ShootingStar {
    x: number;
    y: number;
    length: number;
    speed: number;
    opacity: number;
    angle: number;
    life: number;
    maxLife: number;
  }

  const shootingStars: ShootingStar[] = [];

  function spawnShootingStar() {
    const angle = (Math.random() * 30 + 15) * (Math.PI / 180);
    shootingStars.push({
      x: Math.random() * width * 0.8,
      y: Math.random() * height * 0.3,
      length: Math.random() * 80 + 40,
      speed: Math.random() * 7 + 4,
      opacity: 1,
      angle,
      life: 0,
      maxLife: Math.random() * 40 + 30,
    });
  }

  setInterval(() => {
    if (Math.random() < 0.7) spawnShootingStar();
  }, 2500);

  // Spawn a couple on load
  setTimeout(() => spawnShootingStar(), 800);
  setTimeout(() => spawnShootingStar(), 2000);

  let time = 0;

  // Nebulae offsets
  let nebulaX = 0;
  let nebulaY = 0;

  function draw() {
    ctx.clearRect(0, 0, width, height);

    time += 0.016;
    nebulaX = Math.sin(time * 0.2) * 20;
    nebulaY = Math.cos(time * 0.15) * 15;

    // Deep purple radial gradient
    const gradient = ctx.createRadialGradient(
      width * 0.5 + nebulaX * 0.5,
      height * 0.25 + nebulaY * 0.5,
      0,
      width * 0.5 + nebulaX * 0.5,
      height * 0.25 + nebulaY * 0.5,
      Math.max(width, height)
    );
    gradient.addColorStop(0, 'rgba(30, 15, 55, 0.22)');
    gradient.addColorStop(0.3, 'rgba(16, 10, 35, 0.14)');
    gradient.addColorStop(1, 'rgba(8, 6, 14, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Nebula - top left
    const nebula1 = ctx.createRadialGradient(
      width * 0.12 + nebulaX, height * 0.08 + nebulaY, 0,
      width * 0.12 + nebulaX, height * 0.08 + nebulaY, width * 0.4
    );
    nebula1.addColorStop(0, 'rgba(100, 50, 200, 0.04)');
    nebula1.addColorStop(1, 'rgba(80, 40, 160, 0)');
    ctx.fillStyle = nebula1;
    ctx.fillRect(0, 0, width, height);

    // Nebula - center
    const nebula2 = ctx.createRadialGradient(
      width * 0.6 - nebulaX * 0.7, height * 0.45 - nebulaY * 0.7, 0,
      width * 0.6 - nebulaX * 0.7, height * 0.45 - nebulaY * 0.7, width * 0.35
    );
    nebula2.addColorStop(0, 'rgba(124, 58, 237, 0.025)');
    nebula2.addColorStop(1, 'rgba(124, 58, 237, 0)');
    ctx.fillStyle = nebula2;
    ctx.fillRect(0, 0, width, height);

    // Draw stars with constant flow
    for (const star of stars) {
      // Flow downwards - speed proportional to size for parallax depth
      const speed = star.radius * 0.15;
      star.y += speed;

      // Wrap around
      if (star.y > height) {
        star.y = 0;
        star.x = Math.random() * width;
      }

      const twinkle =
        Math.sin(time * star.twinkleSpeed * 60 + star.phase) * 0.4 + 0.6;
      const alpha = star.opacity * twinkle;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 215, 245, ${alpha})`;
      ctx.fill();

      // Glow on brighter stars
      if (star.radius > 0.8) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${alpha * 0.08})`;
        ctx.fill();
      }
    }

    // Shooting stars - brighter trails
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      ss.life++;
      ss.x += Math.cos(ss.angle) * ss.speed;
      ss.y += Math.sin(ss.angle) * ss.speed;
      ss.opacity = 1 - ss.life / ss.maxLife;

      const tailX = ss.x - Math.cos(ss.angle) * ss.length;
      const tailY = ss.y - Math.sin(ss.angle) * ss.length;

      const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
      grad.addColorStop(0, `rgba(200, 180, 255, 0)`);
      grad.addColorStop(1, `rgba(220, 200, 255, ${ss.opacity * 0.8})`);

      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(ss.x, ss.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Bright head
      ctx.beginPath();
      ctx.arc(ss.x, ss.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${ss.opacity * 0.6})`;
      ctx.fill();

      if (ss.life >= ss.maxLife) {
        shootingStars.splice(i, 1);
      }
    }

    requestAnimationFrame(draw);
  }

  draw();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

// ===== LIVE AGE COUNTER (with seconds) =====
function initAgeCounter() {
  const el = document.getElementById('age-counter');
  if (!el) return;

  // Born: December 18, 2003, 1:40 PM IST
  const birthday = new Date(2003, 11, 18, 13, 40, 0); // Month is 0-indexed, so 11 = December

  function update() {
    const now = new Date();
    const diff = now.getTime() - birthday.getTime();

    const totalSeconds = Math.floor(diff / 1000);
    const years = Math.floor(totalSeconds / (365.25 * 24 * 3600));
    const remaining = totalSeconds - years * Math.floor(365.25 * 24 * 3600);
    const days = Math.floor(remaining / (24 * 3600));
    const hours = Math.floor((remaining % (24 * 3600)) / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;

    el!.textContent = `${years} yrs ${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  update();
  setInterval(update, 1000);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('open');
  });

  menu.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('open');
    });
  });
}

// ===== STAT COUNTER ANIMATION =====
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target as HTMLElement;
        const target = parseInt(el.dataset.target || '0');
        if (entry.isIntersecting) {
          // Animate when scrolling into view
          animateCounter(el, target);
        } else {
          // Reset to 0 when leaving view so it re-animates on next visit
          el.textContent = '0';
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((el) => observer.observe(el));
}

function animateCounter(el: HTMLElement, target: number) {
  const duration = 1800;
  const start = performance.now();

  function update(now: number) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);

    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ===== SMOOTH ACTIVE NAV =====
function initActiveNav() {
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach((section) => observer.observe(section));
}

import { initCodeTrails } from './codeTrail';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initAgeCounter();
  initScrollReveal();
  initMobileMenu();
  initStatCounters();
  initActiveNav();
  initCodeTrails();
});
