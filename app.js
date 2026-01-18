// app.js - GSAP animations and interactive logic for Heritage App
// We'll use GSAP for simple entrance and modal animations.
// If GSAP isn't available from a CDN, the page falls back gracefully.

// helper to select elements
const qs = (s, root=document) => root.querySelector(s);
const qsa = (s, root=document) => Array.from(root.querySelectorAll(s));

function initAnimations(){
  if(typeof gsap === 'undefined'){
    console.warn('GSAP not found — animations disabled.');
    return;
  }

  // animate header
  gsap.from('.header h1', {y: -20, opacity: 0, duration: 0.8, ease: 'power2.out'});
  gsap.from('.grid .card', {y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out'});

  // hover tilt effect
  qsa('.card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width/2);
      const dy = e.clientY - (rect.top + rect.height/2);
      const rx = -dy/20; const ry = dx/20;
      gsap.to(card, {rotationX: rx, rotationY: ry, transformPerspective:800, duration:0.4});
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {rotationX:0, rotationY:0, duration:0.6, ease:'power3.out'});
    });
  });
}

function setupCards(){
  qsa('.card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.id));
    card.addEventListener('keydown', (e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); openModal(card.dataset.id); } });
  });
}

function openModal(id){
  const modal = qs('.modal');
  const item = qs(`.card[data-id="${id}"]`);
  if(!modal || !item) return;
  const title = item.querySelector('h3').innerText;
  const desc = item.querySelector('p').innerText;
  const src = item.querySelector('img').src;

  qs('.modal .panel img').src = src;
  qs('.modal .meta h2').innerText = title;
  qs('.modal .meta p').innerText = desc;

  modal.style.display = 'flex';
  if(typeof gsap !== 'undefined'){
    gsap.fromTo('.modal .panel', {y:30, scale:0.98, opacity:0}, {y:0, scale:1, opacity:1, duration:0.5, ease:'back.out(1.2)'});
    gsap.fromTo('.modal .backdrop', {opacity:0}, {opacity:1, duration:0.4});
  }
}

function closeModal(){
  const modal = qs('.modal');
  if(!modal) return;
  if(typeof gsap !== 'undefined'){
    gsap.to('.modal .panel', {y:20, scale:0.98, opacity:0, duration:0.35, ease:'power2.in', onComplete: ()=> modal.style.display='none'});
    gsap.to('.modal .backdrop', {opacity:0, duration:0.3});
  }else{
    modal.style.display='none';
  }
}

function initModalHandlers(){
  const modal = qs('.modal');
  if(!modal) return;
  qs('.modal .close').addEventListener('click', closeModal);
  qs('.modal .backdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });
}

// init
window.addEventListener('DOMContentLoaded', ()=>{
  initAnimations();
  setupCards();
  initModalHandlers();
});
