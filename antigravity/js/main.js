// ===================================================
// Main JS — Sankalp Hospital 3D Experience
// main.js
// ===================================================
import { initScene } from './scene.js';

// ---- LOADER ----
let loadProgress = 0;
const loaderFill = document.getElementById('loaderFill');
const loader = document.getElementById('loader');

const interval = setInterval(() => {
    loadProgress += Math.random() * 18 + 5;
    if (loadProgress >= 100) {
        loadProgress = 100;
        clearInterval(interval);
        setTimeout(hideLoader, 400);
    }
    loaderFill.style.width = loadProgress + '%';
}, 120);

function hideLoader() {
    loader.classList.add('hidden');
}

// ---- THREE.JS SCENE ----
initScene();

// ---- NAVIGATION ----
const sections = document.querySelectorAll('.scene-section');
const navLinks = document.querySelectorAll('.nav-link');
const scrollDots = document.querySelectorAll('.scroll-dot');

function getActiveSectionIndex() {
    let active = 0;
    sections.forEach((s, i) => {
        const rect = s.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) active = i;
    });
    return active;
}

function updateNav() {
    const idx = getActiveSectionIndex();
    navLinks.forEach(l => l.classList.toggle('active', +l.dataset.section === idx));
    scrollDots.forEach(d => d.classList.toggle('active', +d.dataset.section === idx));
}

window.addEventListener('scroll', updateNav, { passive: true });

// Dot navigation
scrollDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const idx = +dot.dataset.section;
        sections[idx]?.scrollIntoView({ behavior: 'smooth' });
    });
});

// Nav link scroll
navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const idx = +link.dataset.section;
        sections[idx]?.scrollIntoView({ behavior: 'smooth' });
    });
});

// ---- MODAL ----
const bookBtn = document.getElementById('bookBtn');
const bookModal = document.getElementById('bookModal');
const modalClose = document.getElementById('modalClose');

bookBtn.addEventListener('click', () => bookModal.classList.remove('hidden'));
modalClose.addEventListener('click', () => bookModal.classList.add('hidden'));
bookModal.addEventListener('click', e => {
    if (e.target === bookModal) bookModal.classList.add('hidden');
});

// Call & Explore buttons
document.getElementById('callBtn')?.addEventListener('click', () => {
    window.location.href = 'tel:+919760160555';
});
document.getElementById('exploreBtn')?.addEventListener('click', () => {
    sections[3]?.scrollIntoView({ behavior: 'smooth' });
});

// ---- SERVICES SPHERES ----
const spheres = document.querySelectorAll('.service-sphere');
spheres.forEach(sphere => {
    sphere.addEventListener('mouseenter', () => sphere.classList.add('active'));
    sphere.addEventListener('mouseleave', () => sphere.classList.remove('active'));
    sphere.addEventListener('click', () => sphere.classList.toggle('active'));
});

// ---- INTERSECTION OBSERVER (section entrance animations) ----
const observerOpts = { threshold: 0.15, rootMargin: '-60px 0px' };
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOpts);

sections.forEach(s => sectionObserver.observe(s));

// ---- CURSOR GLOW EFFECT ----
const cursorGlow = document.createElement('div');
cursorGlow.id = 'cursorGlow';
cursorGlow.style.cssText = `
  position: fixed;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 5;
  background: radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: opacity 0.3s;
  top: -200px; left: -200px;
`;
document.body.appendChild(cursorGlow);

window.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ---- ADD ENTRANCE CSS ----
const style = document.createElement('style');
style.textContent = `
  .scene-section {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .scene-section.in-view {
    opacity: 1;
    transform: translateY(0);
  }
  #home {
    opacity: 1;
    transform: none;
  }
`;
document.head.appendChild(style);

// Home section always visible
document.getElementById('home').classList.add('in-view');
