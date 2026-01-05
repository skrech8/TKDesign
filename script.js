const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
if (burger && mobileNav) {
  burger.addEventListener('click', () => mobileNav.classList.toggle('is-open'));
}

// Simple project filtering
const chips = document.querySelectorAll('.chip');
const grid = document.getElementById('projectGrid');
if (chips.length && grid) {
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const filter = chip.dataset.filter;
      grid.querySelectorAll('[data-tag]').forEach(item => {
        const tag = item.getAttribute('data-tag');
        item.style.display = (filter === 'all' || filter === tag) ? '' : 'none';
      });
    });
  });
}

window.fakeSubmit = function(e){
  e.preventDefault();
  const note = document.getElementById('formNote');
  if (note) note.textContent = 'Form is currently in demo mode. Connect it to Formspree / HubSpot / Zoho, or your backend.';
  return false;
}

/* Animated background (network particles) */
function initBackgroundNetwork(){
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w, h, dpr;
  function resize(){
    dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }

  const rnd = (min,max)=> min + Math.random()*(max-min);

  let points = [];
  function seed(){
    const count = Math.max(40, Math.min(110, Math.floor((w*h)/24000)));
    points = Array.from({length:count}).map(()=>({
      x:rnd(0,w), y:rnd(0,h),
      vx:rnd(-0.35,0.35), vy:rnd(-0.25,0.25),
      r:rnd(1.0,2.2)
    }));
  }

  function step(){
    ctx.clearRect(0,0,w,h);

    // draw points & connections
    for (let i=0;i<points.length;i++){
      const p = points[i];
      p.x += p.vx; p.y += p.vy;

      if (p.x<0 || p.x>w) p.vx *= -1;
      if (p.y<0 || p.y>h) p.vy *= -1;

      // dot
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = 'rgba(210,220,235,0.75)';
      ctx.fill();

      // connections
      for (let j=i+1;j<points.length;j++){
        const q = points[j];
        const dx = p.x-q.x, dy = p.y-q.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 160){
          const a = (1 - dist/160) * 0.35;
          ctx.strokeStyle = `rgba(140,175,255,${a})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x,p.y);
          ctx.lineTo(q.x,q.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(step);
  }

  resize();
  seed();
  window.addEventListener('resize', () => { resize(); seed(); }, {passive:true});
  step();
}

document.addEventListener('DOMContentLoaded', () => initBackgroundNetwork());
