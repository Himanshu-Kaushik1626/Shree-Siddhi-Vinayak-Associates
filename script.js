/* ================================================
   SHREE SIDHI VINAYAK ASSOCIATES – script.js
   ================================================ */

// ===== PRELOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) { pre.classList.add('hidden'); }
    initAOS();
    animateStats();
    createParticles();
  }, 1800);
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
    container.appendChild(p);
  }
}

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    document.getElementById('backToTop').classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    document.getElementById('backToTop').classList.remove('show');
  }
  updateActiveNav();
});

hamburger && hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger && hamburger.classList.remove('active');
    navLinks && navLinks.classList.remove('open');
  }
});

// Active nav on scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// ===== BACK TO TOP =====
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});



// ===== AOS (Animate on Scroll) =====
function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  elements.forEach(el => observer.observe(el));
}

// ===== COUNTER ANIMATION =====
function animateStats() {
  const statNums = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = +entry.target.getAttribute('data-target');
        animateCount(entry.target, 0, target, 1500);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => observer.observe(el));
}

function animateCount(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(start + range * ease);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = end;
  };
  requestAnimationFrame(step);
}

// ===== PROPERTIES DATA =====
const propertiesData = [
  {
    id: 1,
    type: 'plot',
    badge: 'Hot Deal',
    title: 'Yamuna Authority Plots (60m – 300m) – Sec 18',
    location: 'YEIDA Sector 18, Near Jewar Airport',
    price: '₹65 Lakh - 2.70 Cr',
    priceNote: 'varies by size',
    img: 'images/plot_site_1.png',
    features: [
      { icon: 'fas fa-ruler-combined', text: '60m / 90m / 120m / 162m / 200m / 300m' },
      { icon: 'fas fa-map-marker-alt', text: 'Premium Sector 18' },
      { icon: 'fas fa-road', text: 'Excellent Connectivity' },
    ]
  },
  {
    id: 2,
    type: 'plot',
    badge: 'Premium Listings',
    title: 'Large Authority Plots (300m – 4000m) – Sec 20',
    location: 'YEIDA Sector 20, Yamuna Expressway',
    price: '₹1.70 Cr - 32.00 Cr',
    priceNote: 'varies by size',
    img: 'images/plot_site_3.png',
    features: [
      { icon: 'fas fa-ruler-combined', text: '300m / 500m / 1000m / 2000m / 4000m' },
      { icon: 'fas fa-crown', text: 'Ultra Premium Location' },
      { icon: 'fas fa-file-signature', text: 'Direct Authority Approved' },
    ]
  },
  {
    id: 3,
    type: 'plot',
    badge: 'Best Investment',
    title: 'Yamuna Authority Plots (120m & 162m) – Sec 17',
    location: 'YEIDA Sector 17, Near Airport',
    price: '₹1.05 Cr - 1.60 Cr',
    priceNote: 'varies by size',
    img: 'images/plot_site_2.png',
    features: [
      { icon: 'fas fa-ruler-combined', text: '120 Sq.Mtr & 162 Sq.Mtr' },
      { icon: 'fas fa-plane', text: 'Close to Jewar Airport' },
      { icon: 'fas fa-road', text: 'Direct Expressway Access' },
    ]
  },
  {
    id: 4,
    type: 'plot',
    badge: 'RERA Registered',
    title: 'Registered 7% Kisan Kota Semi-Commercial',
    location: 'Niloni Mirzapur, Gr. Noida',
    price: '₹60,000 - 1.2 Lakh',
    priceNote: 'per sq mtr',
    img: 'images/plot_kisan_registered.png',
    features: [
      { icon: 'fas fa-store', text: 'Semi-Commercial Plots' },
      { icon: 'fas fa-file-contract', text: '100% Registered & Verified' },
      { icon: 'fas fa-map', text: 'Depends on Village & Sizes' },
    ]
  },
  {
    id: 5,
    type: 'plot',
    badge: 'Limited Stock',
    title: 'Unregistered 7% Kisan Kota (Naksha 11)',
    location: 'Niloni Mirzapur, Greater Noida',
    price: '₹30,000 - 50,000',
    priceNote: 'per sq mtr',
    img: 'images/plot_kisan_unregistered.png',
    features: [
      { icon: 'fas fa-map-marked-alt', text: 'Naksha 11 Approved' },
      { icon: 'fas fa-store', text: 'Semi-Commercial Use' },
      { icon: 'fas fa-percent', text: 'High Appreciation Potential' },
    ]
  },
  {
    id: 6,
    type: 'plot',
    badge: 'New Launch',
    title: 'Yamuna Authority Plots – Sec 16 & 22D',
    location: 'YEIDA Sector 16 & 22D',
    price: '₹1.10 Cr - 1.70 Cr',
    priceNote: 'varies by size',
    img: 'images/plot_authority_sec16.png',
    features: [
      { icon: 'fas fa-ruler-combined', text: '120 Sq.Mtr & 162 Sq.Mtr' },
      { icon: 'fas fa-network-wired', text: 'Sector 16 & 22D Locations' },
      { icon: 'fas fa-check-circle', text: 'Clear Title Registry' },
    ]
  }
];


// ===== GLOBAL LISTINGS STATE =====
let currentPropertiesData = [];
let isPropertiesExpanded = false;

// ===== RENDER PROPERTIES =====
function renderProperties(data) {
  const grid = document.getElementById('propertiesGrid');
  if (!grid) return;
  
  currentPropertiesData = data;
  
  // Decide how many properties to show
  let displayData = data;
  const btnWrap = document.getElementById('viewMoreBtnWrap');
  const btn = document.getElementById('viewMoreBtn');
  
  if (data.length > 6) {
    if (btnWrap) btnWrap.style.display = 'block';
    if (!isPropertiesExpanded) {
      displayData = data.slice(0, 6);
      if (btn) btn.innerHTML = '<i class="fas fa-th-list"></i> View More Properties';
    } else {
      if (btn) btn.innerHTML = '<i class="fas fa-minus-circle"></i> Show Less Properties';
    }
  } else {
    if (btnWrap) btnWrap.style.display = 'none';
  }

  grid.innerHTML = displayData.map((p, i) => `
    <div class="prop-card" data-type="${p.type}" data-aos="fade-up" data-aos-delay="${i * 100}" id="prop-${p.id}">
      <div class="prop-img">
        <img src="${p.photo || p.img}" alt="${p.title}" loading="lazy" onerror="this.src='images/property_plot.png'" />
        <div class="prop-badge ${p.status === 'sold' ? 'badge-sold' : ''}">${p.status === 'sold' ? '🏷️ SOLD OUT' : (p.badge || 'Featured')}</div>
        <button class="prop-fav" onclick="toggleFav(this)" aria-label="Favourite">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="prop-info">
        <div class="prop-location"><i class="fas fa-map-marker-alt"></i> ${p.location}</div>
        <h3 class="prop-title">${p.title}</h3>
        <div class="prop-features">
          ${p.features.map(f => `<div class="prop-feat"><i class="${f.icon}"></i> ${f.text}</div>`).join('')}
        </div>
        <div class="prop-footer">
          <div class="prop-price">
            ${p.status === 'sold' ? '<span style="color:#ef4444;font-size:1.1rem">SOLD OUT</span>' : p.price}
            <span>${p.status !== 'sold' ? (p.priceNote || '') : 'Not Available'}</span>
          </div>
          ${p.status !== 'sold' ? `<button class="prop-btn" onclick="enquireProperty('${(p.title || '').replace(/'/g, "\\'")}')">
            Enquire
          </button>` : '<span style="color:#ef4444;font-size:0.82rem;font-weight:700">🏷️ Sold</span>'}
        </div>
      </div>
    </div>
  `).join('');
  // Re-init AOS for new elements
  setTimeout(initAOS, 50);
}

// ===== TOGGLE PROPERTIES EXPAND =====
function togglePropertiesExpand() {
  isPropertiesExpanded = !isPropertiesExpanded;
  renderProperties(currentPropertiesData);
  if (!isPropertiesExpanded) {
    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
  }
}

// ===== FILTER PROPERTIES =====
function filterProperties(filter) {
  const stored = localStorage.getItem('ssva_properties_v2');
  let source = propertiesData;
  if (stored) { try { source = JSON.parse(stored); } catch(e) {} }
  const filtered = filter === 'all' ? source : source.filter(p => p.type === filter);
  isPropertiesExpanded = false; // reset expand state on filter
  renderProperties(filtered);
}

// Filter button clicks
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterProperties(btn.dataset.filter);
  });
});

// Initial render – reads from localStorage (set by Admin Panel)
loadAndRenderProperties();

function loadAndRenderProperties() {
  const stored = localStorage.getItem('ssva_properties_v2');
  if (stored) {
    try {
      const adminProps = JSON.parse(stored);
      renderProperties(adminProps);
      return;
    } catch(e) {}
  }
  renderProperties(propertiesData);
}

// ===== FAVOURITE TOGGLE =====
function toggleFav(btn) {
  btn.classList.toggle('active');
  if (btn.classList.contains('active')) {
    showToast('Added to favourites ❤️', 'success');
  } else {
    showToast('Removed from favourites', 'warning');
  }
}

// ===== ENQUIRE PROPERTY =====
function enquireProperty(title) {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const msg = document.getElementById('message');
    if (msg) msg.value = `Hello Shri Siddhi Vinayak Associates, I am interested in: ${title}.\nPlease share details and arrange a site visit.`;
    document.getElementById('contactForm').classList.add('highlight');
    setTimeout(() => document.getElementById('contactForm').classList.remove('highlight'), 1000);
  }, 800);
}

// ===== TESTIMONIALS SLIDER =====
let currentSlide = 0;
const track = document.getElementById('testimonialTrack');
const cards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('testiDots');
let autoplayInterval;

function getVisibleCount() {
  return window.innerWidth < 768 ? 1 : window.innerWidth < 900 ? 2 : 3;
}

function getTotalSlides() {
  return Math.max(0, cards.length - getVisibleCount());
}

function createDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  for (let i = 0; i <= getTotalSlides(); i++) {
    const dot = document.createElement('div');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

function goToSlide(index) {
  const total = getTotalSlides();
  currentSlide = Math.max(0, Math.min(index, total));
  const cardWidth = cards[0].offsetWidth + 28;
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  document.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

document.getElementById('testiNext') && document.getElementById('testiNext').addEventListener('click', () => {
  goToSlide(currentSlide < getTotalSlides() ? currentSlide + 1 : 0);
  resetAutoplay();
});
document.getElementById('testiPrev') && document.getElementById('testiPrev').addEventListener('click', () => {
  goToSlide(currentSlide > 0 ? currentSlide - 1 : getTotalSlides());
  resetAutoplay();
});

function startAutoplay() {
  autoplayInterval = setInterval(() => {
    goToSlide(currentSlide < getTotalSlides() ? currentSlide + 1 : 0);
  }, 4000);
}
function resetAutoplay() { clearInterval(autoplayInterval); startAutoplay(); }

createDots();
startAutoplay();
window.addEventListener('resize', () => { createDots(); goToSlide(0); });

// ===== CONTACT FORM =====
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const name = document.getElementById('fullName').value;
  const phone = document.getElementById('phoneNum').value;
  const interest = document.getElementById('propInterest').value;
  const budget = document.getElementById('budgetPref').value;
  const message = document.getElementById('message').value;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  // Build WhatsApp message
  const waMsg = encodeURIComponent(
    `Hello Shri Siddhi Vinayak Associates,\n\nNew Enquiry from Website:\n` +
    `Name: ${name}\nPhone: ${phone}\nInterest: ${interest}\nBudget: ${budget}\nMessage: ${message}`
  );
  setTimeout(() => {
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
    showToast('Enquiry sent! We will call you shortly. 📞', 'success');
    // Open WhatsApp with prefilled message
    setTimeout(() => {
      window.open(`https://wa.me/917409086873?text=${waMsg}`, '_blank');
    }, 1000);
  }, 1500);
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  // Styles
  Object.assign(toast.style, {
    position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%) translateY(20px)',
    background: type === 'success' ? 'rgba(16,185,129,0.95)' : 'rgba(245,158,11,0.95)',
    color: '#fff', padding: '14px 28px', borderRadius: '50px',
    display: 'flex', alignItems: 'center', gap: '10px',
    fontFamily: 'Outfit, sans-serif', fontWeight: '600', fontSize: '0.95rem',
    boxShadow: '0 10px 40px rgba(0,0,0,0.3)', zIndex: '9999',
    backdropFilter: 'blur(10px)', opacity: '0',
    transition: 'all 0.4s ease', whiteSpace: 'nowrap'
  });

  setTimeout(() => { toast.style.opacity = '1'; toast.style.transform = 'translateX(-50%) translateY(0)'; }, 50);
  setTimeout(() => {
    toast.style.opacity = '0'; toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    heroImg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
});

// ===== TYPEWRITER EFFECT (subtle) =====
const heroTitle = document.querySelector('.hero-title');
// Already rendered static — good for SEO

// ===== MASTER PLAN LIGHTBOX =====
let mapScale = 1;
let mapX = 0, mapY = 0;
let isDragging = false;
let startX, startY;

function openMapLightbox() {
  const lb = document.getElementById('mapLightbox');
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
  mapScale = 1; mapX = 0; mapY = 0;
  applyMapTransform();
  setupLightboxDrag();
}

function closeMapLightbox() {
  const lb = document.getElementById('mapLightbox');
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

function zoomMap(delta) {
  mapScale = Math.min(Math.max(mapScale + delta, 0.5), 4);
  applyMapTransform();
}

function resetMapZoom() {
  mapScale = 1; mapX = 0; mapY = 0;
  applyMapTransform();
}

function applyMapTransform() {
  const img = document.getElementById('lightboxImg');
  if (img) {
    img.style.transform = `scale(${mapScale}) translate(${mapX / mapScale}px, ${mapY / mapScale}px)`;
  }
}

function setupLightboxDrag() {
  const wrap = document.getElementById('lightboxImgWrap');
  if (!wrap) return;

  wrap.onmousedown = (e) => {
    isDragging = true;
    startX = e.clientX - mapX;
    startY = e.clientY - mapY;
    wrap.style.cursor = 'grabbing';
  };
  wrap.onmousemove = (e) => {
    if (!isDragging) return;
    mapX = e.clientX - startX;
    mapY = e.clientY - startY;
    applyMapTransform();
  };
  wrap.onmouseup = () => { isDragging = false; wrap.style.cursor = 'grab'; };
  wrap.onmouseleave = () => { isDragging = false; };

  // Scroll to zoom
  wrap.onwheel = (e) => {
    e.preventDefault();
    zoomMap(e.deltaY < 0 ? 0.15 : -0.15);
  };
}

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMapLightbox();
});

console.log('%cShri Siddhi Vinayak Associates 🕉', 'color:#d4a017; font-size:20px; font-weight:bold;');
console.log('%cWebsite loaded successfully ✅', 'color:#10b981; font-size:14px;');
console.log('%cDesigned by Himanshu Sharma', 'color:#94a3b8; font-size:12px;');
