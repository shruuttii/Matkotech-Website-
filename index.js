// ===== DARK MODE (MUST RUN FIRST) =====
(function() {
  const saved = localStorage.getItem('pw-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

// ===== NAVBAR SCROLL EFFECT =====
// ===== MULTI-LANGUAGE SYSTEM =====
(function() {
  const defaultLang = 'en';
  let currentLang = localStorage.getItem('pw-lang') || defaultLang;
  
  window.setLanguage = function(lang) {
    if (typeof translations === 'undefined' || !translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('pw-lang', lang);
    
    // Update HTML attributes
    document.documentElement.lang = lang;
    if (lang === 'ar') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
    
    // Translate texts
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translations[lang][key];
        } else {
          el.innerHTML = translations[lang][key];
        }
      }
    });

    // Update custom dropdown UI across the site
    const flagMap = {
      en: 'us', es: 'es', fr: 'fr', de: 'de',
      zh: 'cn', ar: 'sa', hi: 'in', gu: 'in'
    };
    document.querySelectorAll('#current-lang-flag').forEach(flag => {
      flag.className = 'fi fi-' + (flagMap[lang] || 'us');
    });
  };

  // Run on load
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof translations !== 'undefined') {
      setLanguage(currentLang);
    }
    
    // Custom Dropdown Logic
    document.querySelectorAll('.lang-dropdown').forEach(dropdown => {
      const btn = dropdown.querySelector('.lang-dropdown-btn');
      const menu = dropdown.querySelector('.lang-dropdown-menu');
      
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('open');
      });
      
      menu.querySelectorAll('li').forEach(item => {
        item.addEventListener('click', () => {
          setLanguage(item.getAttribute('data-lang'));
          dropdown.classList.remove('open');
        });
      });
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lang-dropdown')) {
        document.querySelectorAll('.lang-dropdown').forEach(d => d.classList.remove('open'));
      }
    });
  });
})();

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ===== MOBILE MENU TOGGLE =====
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('open');
});
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

// ===== DARK MODE TOGGLE =====
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('pw-theme', next);
    
    // Redraw captcha if present
    if (document.getElementById('captcha-canvas')) {
      drawCaptcha(currentCaptchaText);
    }
  });
}

// ===== STAT COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = +el.dataset.target;
    if (!target) return;
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.id === 'hero-stats') animateCounters();
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

const animatableSelectors = [
  '.service-card', '#hero-stats',
  '.why-card', '.process-step',
  '.sp-card', '.value-card',
  '.about-stat', '.info-card'
];
document.querySelectorAll(animatableSelectors.join(', ')).forEach(el => observer.observe(el));

// ===== REVEAL ANIMATION STYLES =====
const style = document.createElement('style');
style.textContent = `
  .service-card, .why-card, .sp-card, .value-card, .process-step, .about-stat, .info-card {
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .service-card.visible, .why-card.visible, .sp-card.visible,
  .value-card.visible, .process-step.visible, .about-stat.visible, .info-card.visible {
    opacity: 1; transform: translateY(0);
  }
  .service-card:nth-child(2), .why-card:nth-child(2), .sp-card:nth-child(2),
  .value-card:nth-child(2), .process-step:nth-child(3), .about-stat:nth-child(2), .info-card:nth-child(2) { transition-delay: 0.1s; }
  .service-card:nth-child(3), .why-card:nth-child(3), .sp-card:nth-child(3),
  .value-card:nth-child(3), .process-step:nth-child(4), .about-stat:nth-child(3), .info-card:nth-child(3) { transition-delay: 0.2s; }
  .service-card:nth-child(4), .why-card:nth-child(4), .sp-card:nth-child(4),
  .process-step:nth-child(5), .about-stat:nth-child(4) { transition-delay: 0.3s; }
  .sp-card:nth-child(5) { transition-delay: 0.4s; }
  .sp-card:nth-child(6) { transition-delay: 0.5s; }
`;
document.head.appendChild(style);

// ===== CAPTCHA SYSTEM =====
let currentCaptchaText = "";

function generateCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  currentCaptchaText = result;
  drawCaptcha(result);
}

function drawCaptcha(text) {
  const canvas = document.getElementById('captcha-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  
  // Clear
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Background Noise
  ctx.fillStyle = isDark ? "#2d3748" : "#f7fafc";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Decorative lines
  for (let i = 0; i < 15; i++) {
    ctx.strokeStyle = `rgba(${Math.random() * 255},${Math.random() * 255},${Math.random() * 255}, 0.3)`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.stroke();
  }

  // Alphanumeric Text
  ctx.font = "bold 26px 'Outfit', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  
  for (let i = 0; i < text.length; i++) {
    const x = 20 + i * 18;
    const y = 22 + (Math.random() - 0.5) * 8;
    const angle = (Math.random() - 0.5) * 0.4;
    
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = isDark ? "#ffffff" : "#1a202c";
    ctx.fillText(text[i], 0, 0);
    ctx.restore();
  }
}

// ===== CONTACT FORM HANDLER =====
function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const captchaInput = document.getElementById('contact-captcha');
  
  if (captchaInput && captchaInput.value.toLowerCase() !== currentCaptchaText.toLowerCase()) {
    alert('Invalid Security Code. Please try again.');
    generateCaptcha();
    captchaInput.value = "";
    captchaInput.focus();
    return;
  }

  const success = document.getElementById('form-success');
  if (form && success) {
    form.style.display = 'none';
    success.classList.add('show');
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  const captchaCanvas = document.getElementById('captcha-canvas');
  if (captchaCanvas) {
    generateCaptcha();
    document.getElementById('refresh-captcha').addEventListener('click', generateCaptcha);
  }
  
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }

  // ===== KEY CAPABILITIES CAROUSEL =====
  document.querySelectorAll('.kc-track').forEach(track => {
    let isDown = false, startX, scrollLeft;
    track.addEventListener('mousedown', e => {
      isDown = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => { isDown = false; });
    track.addEventListener('mouseup', () => { isDown = false; });
    track.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      track.scrollLeft = scrollLeft - (x - startX);
    });
  });
});

// ===== KEY CAPABILITIES CAROUSEL SCROLL =====
function kcScroll(trackId, dir) {
  const track = document.getElementById(trackId);
  if (track) track.scrollBy({ left: dir * 220, behavior: 'smooth' });
}

// ===== NAV SEARCH BAR =====
(function() {
  const wrap = document.getElementById('nav-search-wrap');
  const input = document.getElementById('nav-search-input');
  const results = document.getElementById('nav-search-results');
  if (!wrap || !input || !results) return;

  const pages = [
    { title: 'Home', url: 'index.html', keywords: 'home landing main engineering matkotech distributors pvt ltd' },
    { title: 'About Us', url: 'about.html', keywords: 'about company team history mission vision values precision excellence' },
    { title: 'Products & Services', url: 'services.html', keywords: 'products services solutions offerings electrical mechanical firmware software supply chain program industrial design' },
    { title: 'Contact Us', url: 'contact.html', keywords: 'contact email phone address quote location ahmedabad inquiry sales' },
    { title: 'Electrical Design', url: 'electrical-design.html', keywords: 'electrical pcb circuit board schematic layout library management prototyping dfm component sourcing board bringup functional validation power supply signal integrity fpga asic' },
    { title: 'Mechanical Design', url: 'mechanical-design.html', keywords: 'mechanical cad enclosure thermal fea 3d modeling 2d drawings reverse engineering dfm certification compliance assembly design' },
    { title: 'Firmware Design', url: 'firmware-design.html', keywords: 'firmware embedded software microcontroller rtos linux aosp bare metal iot sdlc fota comms test automation factory test plan' },
    { title: 'Industrial Design', url: 'industrial-design.html', keywords: 'industrial product design aesthetics ergonomics ideation sketching user experience ux 3d surface modeling concept rendering cmf rapid prototyping' },
    { title: 'Software Development', url: 'software-development.html', keywords: 'software app mobile web ios android flutter application development cloud backend systems embedded ui machine learning devops ci/cd' },
    { title: 'Supply Chain Management', url: 'supply-chain.html', keywords: 'supply chain sourcing vendor bom procurement lifecycle management vendor management cost reduction inventory optimization logistics distribution' },
    { title: 'Program Management', url: 'program-management.html', keywords: 'program project management timeline budget cross-functional coordination risk mitigation agile waterfall budgeting cost control stakeholder reporting pitch decks client relations' },
  ];

  // Logic for showing/hiding results and performing search
  input.addEventListener('focus', () => {
    if (input.value.trim().length >= 2) results.classList.add('has-results');
  });

  input.addEventListener('input', function() {
    var q = input.value.trim().toLowerCase();
    results.innerHTML = '';
    if (q.length < 2) { results.classList.remove('has-results'); return; }
    var matches = pages.filter(function(p) {
      return p.title.toLowerCase().includes(q) || p.keywords.includes(q);
    });
    if (matches.length === 0) { results.classList.remove('has-results'); return; }
    matches.forEach(function(p) {
      var a = document.createElement('a');
      a.className = 'nav-search-result-item';
      a.href = p.url;
      a.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>' + p.title;
      results.appendChild(a);
    });
    results.classList.add('has-results');
  });

  input.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      wrap.classList.remove('open');
      input.value = '';
      results.innerHTML = '';
      results.classList.remove('has-results');
    }
  });

  document.addEventListener('click', function(e) {
    if (!wrap.contains(e.target)) {
      wrap.classList.remove('open');
      input.value = '';
      results.innerHTML = '';
      results.classList.remove('has-results');
    }
  });
})();

// ===== TECH BACKGROUND ANIMATION (FIRMWARE SERVICES) =====
(function() {
  const canvas = document.getElementById('tech-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let particles = [];
  
  function init() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    particles = [];
    const numParticles = window.innerWidth < 768 ? 40 : 80;
    
    for(let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1
      });
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);
    
    // Set colors based on theme
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const dotColor = isDark ? 'rgba(45, 157, 78, 0.4)' : 'rgba(45, 157, 78, 0.2)'; // Green tint
    const lineColor = isDark ? 'rgba(229, 107, 107, ' : 'rgba(229, 107, 107, '; // Orange tint lines
    
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      
      // Bounce off walls
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();
    });
    
    // Connect close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          // Opacity based on distance
          const opacity = 1 - (dist / 120);
          ctx.strokeStyle = lineColor + (opacity * 0.15) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }
  
  window.addEventListener('resize', init);
  init();
  animate();
})();

// ===== FIRMWARE SERVICES CAROUSEL LOGIC =====
(function() {
  const carousel = document.getElementById('fw-services-carousel');
  const prevBtn = document.querySelector('.fw-carousel-prev');
  const nextBtn = document.querySelector('.fw-carousel-next');

  if (!carousel) return;

  // Next / Prev Button Logic
  const getScrollAmount = () => {
    // Scroll by one card width + gap (approx 344px)
    return 344;
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });
  }

  // Mouse Drag to Scroll Logic
  let isDown = false;
  let startX;
  let scrollLeft;

  carousel.addEventListener('mousedown', (e) => {
    isDown = true;
    carousel.classList.add('dragging');
    // Disable snap behavior while dragging for smoothness
    carousel.style.scrollSnapType = 'none';
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener('mouseleave', () => {
    isDown = false;
    carousel.classList.remove('dragging');
    carousel.style.scrollSnapType = 'x mandatory';
  });

  carousel.addEventListener('mouseup', () => {
    isDown = false;
    carousel.classList.remove('dragging');
    // Re-enable snap so the nearest card snaps into place
    carousel.style.scrollSnapType = 'x mandatory';
  });

  carousel.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault(); // Prevent text selection
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast multiplier
    carousel.scrollLeft = scrollLeft - walk;
  });
})();



// ===== HOME HERO PARTICLE ANIMATION (over robot PCB bg) =====
(function() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height, particles = [], animId;

  function init() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    particles = [];
    const count = Math.min(Math.floor((width * height) / 12000), 80);
    for (let i = 0; i < count; i++) {
      const isGreen = Math.random() > 0.4;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 1.8 + 0.6,
        color: isGreen ? '#22c55e' : '#f97316',
        alpha: Math.random() * 0.5 + 0.3,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01
      });
    }
  }

  function animate() {
    animId = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          const alpha = (1 - dist / 140) * 0.12;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.pulse += p.pulseSpeed;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      const pulsedAlpha = p.alpha + Math.sin(p.pulse) * 0.15;
      const pulsedSize = p.size + Math.sin(p.pulse) * 0.4;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, pulsedAlpha));
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, pulsedSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  window.addEventListener('resize', () => { cancelAnimationFrame(animId); init(); animate(); });
  init();
  animate();
})();

// ===== BACK TO TOP NAVIGATOR =====
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.id = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="m18 15-6-6-6 6"/>
      </svg>
    `;
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();


// ===== CUSTOM MULTI-SELECT LOGIC =====
(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.getElementById('ms-wrapper');
    const trigger = document.getElementById('ms-trigger');
    const options = document.querySelectorAll('.ms-option input[name="service"]');
    const selectAll = document.getElementById('ms-all');
    const selectedText = document.getElementById('ms-selected-text');
    const othersCheckbox = document.getElementById('ms-others');
    const othersContainer = document.getElementById('others-msg-container');

    if (!wrapper || !trigger) return;

    // Toggle dropdown
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      wrapper.classList.toggle('open');
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove('open');
      }
    });

    // Toggle others container and update trigger text
    function updateSelection() {
      const selected = Array.from(options)
        .filter(opt => opt.checked && opt.id !== 'ms-all')
        .map(opt => {
          const textEl = opt.parentElement.querySelector('.ms-text');
          return textEl ? textEl.textContent : '';
        });

      if (selected.length === 0) {
        selectedText.textContent = "Select Options";
      } else if (selected.length === options.length - 1 && !othersCheckbox.checked) {
        // All engineering services selected
        selectedText.textContent = "All Services Selected";
      } else if (selected.length > 2) {
        selectedText.textContent = `${selected.length} services selected`;
      } else {
        selectedText.textContent = selected.join(', ');
      }

      // Handle "Others" message box
      if (othersCheckbox && othersCheckbox.checked) {
        othersContainer.style.setProperty('display', 'block', 'important');
      } else {
        othersContainer.style.setProperty('display', 'none', 'important');
      }
      
      // Update Select All state (exclude Others)
      const engineeringOptions = Array.from(options).filter(opt => opt.id !== 'ms-others');
      const allChecked = engineeringOptions.every(opt => opt.checked);
      if (selectAll) selectAll.checked = allChecked;
    }

    // Individual option change
    options.forEach(opt => {
      opt.addEventListener('change', updateSelection);
      // Prevent dropdown from closing when clicking options
      opt.parentElement.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    });

    // Explicit Mail Icon Logic
    const mailIcon = document.querySelector('.ms-mail-icon');
    if (mailIcon) {
      mailIcon.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (othersCheckbox) {
          othersCheckbox.checked = true;
          updateSelection();
        }
      });
    }

    // Select All logic
    if (selectAll) {
      selectAll.addEventListener('change', () => {
        options.forEach(opt => {
          if (opt.id !== 'ms-others') {
            opt.checked = selectAll.checked;
          }
        });
        updateSelection();
      });
    }

    // Initial run
    updateSelection();
  });
})();
