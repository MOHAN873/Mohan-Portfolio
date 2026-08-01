/* Main Application Logic for Daggumati Mohan Sai Portfolio */

// Skill Dataset
const SKILLS_DATA = [
  // Programming & Web
  { name: 'Python', category: 'programming', level: 90, badge: 'Proficient', icon: 'fa-brands fa-python' },
  { name: 'ReactJS', category: 'programming', level: 85, badge: 'Advanced', icon: 'fa-brands fa-react' },
  { name: 'NodeJS', category: 'programming', level: 82, badge: 'Advanced', icon: 'fa-brands fa-node-js' },
  { name: 'JavaScript (ES6+)', category: 'programming', level: 88, badge: 'Advanced', icon: 'fa-brands fa-js' },
  { name: 'HTML / CSS', category: 'programming', level: 90, badge: 'Expert', icon: 'fa-brands fa-html5' },
  { name: 'OOPS Concepts', category: 'programming', level: 85, badge: 'Core', icon: 'fa-solid fa-cubes' },
  
  // Hardware & IoT
  { name: 'Microcontrollers', category: 'hardware', level: 88, badge: 'Hardware', icon: 'fa-solid fa-microchip' },
  { name: 'FPGA Platforms', category: 'hardware', level: 80, badge: 'Hardware', icon: 'fa-solid fa-memory' },
  { name: 'IoT Systems & Telemetry', category: 'hardware', level: 85, badge: 'Deployed', icon: 'fa-solid fa-network-wired' },
  { name: 'Sensor Interfacing', category: 'hardware', level: 86, badge: 'Embedded', icon: 'fa-solid fa-plug' },

  // Databases & Tools
  { name: 'MySQL', category: 'databases', level: 85, badge: 'Relational', icon: 'fa-solid fa-database' },
  { name: 'SQLite', category: 'databases', level: 80, badge: 'Embedded DB', icon: 'fa-solid fa-server' },
  { name: 'Git / GitHub', category: 'databases', level: 88, badge: 'VCS', icon: 'fa-brands fa-github' },
  { name: 'VS Code', category: 'databases', level: 95, badge: 'IDE', icon: 'fa-solid fa-code' },
  { name: 'Data Structures', category: 'databases', level: 84, badge: 'CS Core', icon: 'fa-solid fa-sitemap' },

  // Soft Skills & Languages
  { name: 'Communication', category: 'soft', level: 90, badge: 'Soft Skill', icon: 'fa-solid fa-comments' },
  { name: 'Team Leadership', category: 'soft', level: 88, badge: 'Leadership', icon: 'fa-solid fa-users-gear' },
  { name: 'Problem Solving', category: 'soft', level: 92, badge: 'Analytical', icon: 'fa-solid fa-lightbulb' },
  { name: 'Adaptability', category: 'soft', level: 90, badge: 'Agile', icon: 'fa-solid fa-arrows-spin' },
  { name: 'Languages (EN, TE, HI, TA)', category: 'soft', level: 95, badge: 'Multilingual', icon: 'fa-solid fa-language' }
];

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initTypingEffect();
  renderSkills('all');
  initFilterTabs();
  initNavbarScroll();
  initFAQAccordion();
  initThemeToggle();
  initMobileMenu();
});

/* 1. Particle Canvas Background */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 20), 65);

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(2, 132, 199, 0.4)' : 'rgba(0, 229, 255, 0.4)';
    const lineColor = isLight ? 'rgba(2, 132, 199, ' : 'rgba(0, 229, 255, ';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `${lineColor}${(1 - dist / 130) * 0.15})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* 2. Typing Effect */
function initTypingEffect() {
  const el = document.getElementById('typing-element');
  if (!el) return;

  const titles = [
    'MERN Full Stack Web Apps',
    'Industrial IoT & Embedded Systems',
    'Machine Learning & Music MIR',
    'Technical 1-on-1 Mentorship'
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      el.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentTitle.length) {
      speed = 1800; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }
  type();
}

/* 3. Skills Rendering */
function renderSkills(category) {
  const container = document.getElementById('skills-container');
  if (!container) return;

  const filtered = category === 'all' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter(s => s.category === category);

  container.innerHTML = filtered.map(skill => `
    <div class="skill-card">
      <div class="skill-header">
        <span class="skill-name">
          <i class="${skill.icon}" style="color: var(--accent-cyan)"></i>
          ${skill.name}
        </span>
        <span class="skill-badge">${skill.badge}</span>
      </div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
      </div>
    </div>
  `).join('');
}

function initFilterTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');
      renderSkills(filter);
    });
  });
}

/* 4. Navbar Scroll & Mobile Menu */
function initNavbarScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    if (links.style.display === 'flex') {
      links.style.display = 'none';
    } else {
      links.style.display = 'flex';
      links.style.flexDirection = 'column';
      links.style.position = 'absolute';
      links.style.top = '100%';
      links.style.left = '0';
      links.style.width = '100%';
      links.style.background = 'var(--bg-secondary)';
      links.style.padding = '1.5rem';
      links.style.borderBottom = '1px solid var(--border-color)';
    }
  });
}

/* 5. FAQ Accordion */
function initFAQAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const q = item.querySelector('.faq-question');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      items.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        const ans = item.querySelector('.faq-answer');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });
}

/* 6. Theme Toggle */
function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', target);

    const icon = toggle.querySelector('i');
    if (target === 'light') {
      icon.className = 'fa-solid fa-sun';
    } else {
      icon.className = 'fa-solid fa-moon';
    }
  });
}

/* Contact Form Submission Handler */
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value;
  alert(`Thank you ${name}! Your message has been sent to Daggumati Mohan Sai. He will get back to you shortly.`);
  document.getElementById('contact-form').reset();
}
