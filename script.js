const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// The contact form intentionally uses the visitor's email application: no backend or paid service required.
document.getElementById('contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const recipient = 'hello@yourstudio.example'; // Replace with an email address you control.
  const subject = encodeURIComponent(`Website enquiry: ${form.get('topic')}`);
  const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\nTopic: ${form.get('topic')}\n\n${form.get('message')}`);
  document.getElementById('form-note').textContent = 'Opening your email app… If it does not open, email hello@yourstudio.example directly.';
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

// Tiny original canvas runner game.
(() => {
  const canvas = document.getElementById('runner');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const stateEl = document.getElementById('game-state');
  const startBtn = document.getElementById('game-start');
  const helpEl = document.getElementById('game-help');
  let running = false, raf = 0, score = 0, best = Number(localStorage.getItem('rw-best') || 0);
  let player, obstacles, speed, lastTime;
  bestEl.textContent = String(best).padStart(4, '0');
  const W = canvas.width, H = canvas.height, floor = 245;
  function reset() { score = 0; speed = 5; player = {x:90,y:floor-34,w:27,h:34,vy:0,onGround:true}; obstacles=[]; lastTime=0; }
  function draw() {
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='rgba(130,155,190,.13)'; ctx.lineWidth=1;
    for(let x=0;x<W;x+=36){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<H;y+=36){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    ctx.fillStyle='#d6ff3f'; ctx.fillRect(0,floor,W,2);
    ctx.fillStyle='#55e7ff'; ctx.shadowColor='#55e7ff'; ctx.shadowBlur=16;
    ctx.fillRect(player.x,player.y,player.w,player.h); ctx.shadowBlur=0;
    ctx.fillStyle='#ff4fd8';
    obstacles.forEach(o=>{ctx.shadowColor='#ff4fd8';ctx.shadowBlur=14;ctx.fillRect(o.x,o.y,o.w,o.h);ctx.shadowBlur=0;});
    ctx.fillStyle='rgba(214,255,63,.7)';ctx.font='10px monospace';ctx.fillText('RIFTWAVE / RUNNER',16,22);
  }
  function jump(){ if(!running){start();return;} if(player.onGround){player.vy=-12.5;player.onGround=false;} }
  function end(){running=false;cancelAnimationFrame(raf);stateEl.textContent='RUN OVER';startBtn.textContent='Run again ↗';helpEl.textContent='Nice run. Tap Run again to try for a new best.';if(score>best){best=score;localStorage.setItem('rw-best',String(best));bestEl.textContent=String(best).padStart(4,'0');}}
  function loop(time){
    if(!running)return;
    if(!lastTime)lastTime=time; const dt=Math.min((time-lastTime)/16.67,2);lastTime=time;
    player.vy+=.65*dt;player.y+=player.vy*dt;
    if(player.y>=floor-player.h){player.y=floor-player.h;player.vy=0;player.onGround=true;}
    if(Math.random()<.018*dt)obstacles.push({x:W+10,y:floor-30,w:18+Math.random()*12,h:30});
    obstacles.forEach(o=>o.x-=speed*dt); obstacles=obstacles.filter(o=>o.x+o.w>0);
    for(const o of obstacles){if(player.x<o.x+o.w-3&&player.x+player.w>o.x+3&&player.y<o.y+o.h&&player.y+player.h>o.y){end();draw();return;}}
    score+=Math.round(dt);speed=Math.min(10,5+score/900);scoreEl.textContent=String(score).padStart(4,'0');
    draw();raf=requestAnimationFrame(loop);
  }
  function start(){cancelAnimationFrame(raf);reset();running=true;stateEl.textContent='LIVE';startBtn.textContent='Restart ↻';helpEl.textContent='Jump over the blocks. Keep going!';draw();raf=requestAnimationFrame(loop);}
  startBtn.addEventListener('click',start);
  canvas.addEventListener('pointerdown',jump);
  window.addEventListener('keydown',e=>{if(['Space','ArrowUp'].includes(e.code)){e.preventDefault();jump();}});
  reset();draw();
})();