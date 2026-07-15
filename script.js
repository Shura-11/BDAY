/* ============ CONTENT DATA ============ */
const gallery = [
  { src: '1.jpg', cap: '' },
  { src: '2.jpg', cap: '' },
  { src: '3.jpg', cap: '' },
  { src: '4.jpg', cap: '' },
  { src: '5.jpg', cap: '' },
  { src: '6.jpg', cap: '' },
  { src: '7.jpg', cap: '' },
  { src: '8.jpg', cap: '' }
];


const timeline = [


  {year:"Chapter One", title:"First Meeting", copy:"Two strangers, one moment, and a friendship neither of us saw coming.", icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'},
  {year:"Chapter Two", title:"Fun Adventures", copy:"Every trip we said we'd only take once — and somehow took ten more times.", icon:'<path d="M3 11l19-9-9 19-2-8-8-2z"/>'},
  {year:"Chapter Three", title:"Crazy Moments", copy:"The stories we still can't tell without laughing until it hurts.", icon:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>'},
  {year:"Chapter Four", title:"Achievements", copy:"Front row for every win, quietly proud even when you didn't say it out loud.", icon:'<circle cx="12" cy="8" r="6"/><path d="M8.7 13.9 7 23l5-3 5 3-1.7-9.1"/>'},
  {year:"Chapter Five", title:"Birthday Celebration", copy:"And now, another year to celebrate the person who made all of it better.", icon:'<path d="M20 21v-8H4v8"/><path d="M2 21h20"/><path d="M7 8v3M12 8v3M17 8v3"/><path d="M7 4a2 2 0 1 1 2 2 2 2 0 1 1-2 2M12 4a2 2 0 1 1 2 2 2 2 0 1 1-2 2M17 4a2 2 0 1 1 2 2 2 2 0 1 1-2 2"/>'}
];

const message = "Happy Birthday, bro! Thank you for always being there through every challenge, every laugh, and every unforgettable memory. I hope this year brings you happiness, success, good health, and everything you've been working for. Stay strong, keep chasing your dreams, and never stop being the amazing person you are. Cheers to many more adventures together. Happy Birthday! \u{1F382}\u2764\uFE0F";

/* ============ BUILD GALLERY ============ */
const galleryGrid = document.getElementById('galleryGrid');
if (galleryGrid) {
  gallery.forEach((g) => {
    const card = document.createElement('div');
    card.className = 'g-card';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="g-thumb">
        <img class="g-img" src="${g.src}" alt="Gallery image" />
      </div>
      <div class="g-overlay">
        <div class="g-cap">${g.cap ?? ''}</div>
      </div>
    `;

    card.addEventListener('click', () => openGalleryLightbox(g));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openGalleryLightbox(g);
    });

    galleryGrid.appendChild(card);
  });
}

function openGalleryLightbox(g) {
  const lb = document.getElementById('lightbox');
  const inner = document.getElementById('lightboxInner');
  if (!lb || !inner) return;

  // Build image view
  inner.innerHTML = `
    <img class="lb-img" src="${g.src}" alt="${g.cap ?? 'Gallery image'}" />
    <div class="lightbox-cap">${g.cap ?? ''}</div>
  `;

  lb.classList.add('open');
}

document.getElementById('lightboxClose')?.addEventListener('click', () =>
  document.getElementById('lightbox')?.classList.remove('open')
);

document.getElementById('lightbox')?.addEventListener('click', (e) => {
  if (e.target.id === 'lightbox') e.currentTarget.classList.remove('open');
});

/* ============ BUILD TIMELINE ============ */

const timelineList = document.getElementById('timelineList');

timeline.forEach(t=>{
  const item = document.createElement('div');
  item.className = 't-item reveal';
  item.innerHTML = `
    <div class="t-dot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${t.icon}</svg></div>
    <div class="t-year">${t.year}</div>
    <div class="t-title">${t.title}</div>
    <div class="t-copy">${t.copy}</div>
  `;
  timelineList.appendChild(item);
});

/* ============ REVEAL ON SCROLL ============ */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{ threshold:.15 });
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ============ TYPEWRITER ============ */
const typeTarget = document.getElementById('typeTarget');
let typed = false;
const msgObserver = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting && !typed){
      typed = true;
      let i = 0;
      const cursor = typeTarget.querySelector('.cursor');
      const interval = setInterval(()=>{
        if(i < message.length){
          cursor.insertAdjacentText('beforebegin', message[i]);
          i++;
        } else { clearInterval(interval); }
      }, 28);
    }
  });
},{ threshold:.4 });
msgObserver.observe(typeTarget);

/* ============ STARFIELD CANVAS ============ */
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
let stars = [];
function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = document.body.scrollHeight;
  stars = [];
  const count = Math.floor((canvas.width*canvas.height)/9000);
  for(let i=0;i<count;i++){
    stars.push({
      x:Math.random()*canvas.width, y:Math.random()*canvas.height,
      r:Math.random()*1.3+.2, s:Math.random()*.02+.005, o:Math.random(), dir:Math.random()>0.5?1:-1
    });
  }
}
function drawStars(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const grad = ctx.createRadialGradient(canvas.width/2, canvas.height*0.15, 0, canvas.width/2, canvas.height*0.15, canvas.width*0.9);
  grad.addColorStop(0,'rgba(30,58,138,.18)');
  grad.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  stars.forEach(st=>{
    st.o += st.s*st.dir;
    if(st.o>=1||st.o<=0.05) st.dir*=-1;
    ctx.beginPath();
    ctx.arc(st.x,st.y,st.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(243,246,252,${st.o})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
resizeCanvas();
drawStars();
window.addEventListener('resize', resizeCanvas);

/* ============ FIREFLIES ============ */
const fireflyLayer = document.getElementById('fireflies');
for(let i=0;i<22;i++){
  const f = document.createElement('div');
  f.className = 'firefly';
  f.style.left = Math.random()*100+'vw';
  f.style.top = Math.random()*100+'vh';
  f.style.setProperty('--dx', (Math.random()*200-100)+'px');
  f.style.setProperty('--dy', (Math.random()*200-100)+'px');
  f.style.animationDuration = (8+Math.random()*10)+'s, '+(2+Math.random()*3)+'s';
  f.style.animationDelay = (Math.random()*5)+'s';
  fireflyLayer.appendChild(f);
}

/* ============ FLOATING BALLOONS / GIFTS / SPARKLES ============ */
const floatLayer = document.getElementById('floaters');
const shapes = {
  balloon: (c)=>`<svg width="30" height="40" viewBox="0 0 30 40"><ellipse cx="15" cy="15" rx="14" ry="17" fill="${c}"/><path d="M15 32 L13 40 M15 32 L17 40" stroke="${c}" stroke-width="1"/></svg>`,
  gift: (c)=>`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.4"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18"/><path d="M12 8v13"/><path d="M12 8c-2 0-4-1.5-4-3.5S9.5 1 11 2s1 3 1 6zM12 8c2 0 4-1.5 4-3.5S13.5 1 12 2s-1 3 0 6z"/></svg>`,
  sparkle: (c)=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="${c}"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg>`
};
const palette = ['#e9c765','#3b82f6','#f3f6fc'];
const kinds = ['balloon','balloon','gift','sparkle','sparkle'];
for(let i=0;i<16;i++){
  const kind = kinds[Math.floor(Math.random()*kinds.length)];
  const color = palette[Math.floor(Math.random()*palette.length)];
  const el = document.createElement('div');
  el.className = 'floater';
  el.style.left = Math.random()*96+'vw';
  el.style.setProperty('--sway', (Math.random()*140-70)+'px');
  el.style.animationDuration = (14+Math.random()*16)+'s';
  el.style.animationDelay = (Math.random()*18)+'s';
  el.innerHTML = shapes[kind](color);
  floatLayer.appendChild(el);
}

/* ============ MOUSE PARALLAX ============ */
const medallion = document.getElementById('parallax-medallion');
let mx=0,my=0,cx=0,cy=0;
window.addEventListener('mousemove', e=>{
  mx = (e.clientX/window.innerWidth - .5) * 24;
  my = (e.clientY/window.innerHeight - .5) * 24;
});
function parallaxLoop(){
  cx += (mx-cx)*.06; cy += (my-cy)*.06;
  medallion.style.transform = `translate(${cx}px, ${cy}px)`;
  requestAnimationFrame(parallaxLoop);
}
parallaxLoop();

/* ============ CAKE / CONFETTI / FIREWORKS ============ */
const blowBtn = document.getElementById('blowBtn');
const cakeStage = document.getElementById('cakeStage');
const wishText = document.getElementById('wishText');

function fireworks(){
  const duration = 2200;
  const end = Date.now() + duration;
  const colors = ['#e9c765','#3b82f6','#f3f6fc'];
  (function frame(){
    confetti({ particleCount: 3, angle: 60, spread: 55, origin: {x:0}, colors });
    confetti({ particleCount: 3, angle: 120, spread: 55, origin: {x:1}, colors });
    if(Date.now() < end) requestAnimationFrame(frame);
  })();
  setTimeout(()=>{
    confetti({ particleCount: 140, spread: 100, startVelocity: 45, origin:{y:.4}, colors, scalar:1.1 });
  }, 300);
}

blowBtn.addEventListener('click', ()=>{
  cakeStage.classList.add('blown');
  blowBtn.disabled = true;
  blowBtn.textContent = 'Wish Made';
  confetti({ particleCount: 90, spread: 70, origin:{y:.6}, colors:['#e9c765','#3b82f6','#f3f6fc'] });
  setTimeout(fireworks, 200);
  setTimeout(()=> wishText.classList.add('show'), 500);
  playChime();
});

/* ============ AMBIENT MUSIC (Web Audio, no external files needed) ============ */
let audioCtx, masterGain, ambientNodes = [], playing = false;

function ensureAudio(){
  if(!audioCtx){
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.05;
    masterGain.connect(audioCtx.destination);
  }
}

function startAmbient(){
  ensureAudio();
  if(audioCtx.state==='suspended') audioCtx.resume();
  stopAmbient();
  const notes = [261.63, 329.63, 392.00, 523.25]; // C major-ish soft pad
  notes.forEach((f,i)=>{
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = f;
    gain.gain.value = 0;
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start();
    gain.gain.linearRampToValueAtTime(0.18/(i+1), audioCtx.currentTime + 2);
    ambientNodes.push({osc, gain});
  });
  playing = true;
}
function stopAmbient(){
  ambientNodes.forEach(n=>{
    try{
      n.gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + .6);
      n.osc.stop(audioCtx.currentTime + .7);
    }catch(e){}
  });
  ambientNodes = [];
  playing = false;
}
function playChime(){
  ensureAudio();
  if(audioCtx.state==='suspended') audioCtx.resume();
  const seq = [523.25, 659.25, 783.99, 1046.50];
  seq.forEach((f,i)=>{
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'triangle'; osc.frequency.value = f;
    g.gain.value = 0;
    osc.connect(g); g.connect(masterGain);
    const t = audioCtx.currentTime + i*0.18;
    osc.start(t);
    g.gain.linearRampToValueAtTime(0.22, t+0.03);
    g.gain.linearRampToValueAtTime(0, t+0.5);
    osc.stop(t+0.55);
  });
}

const player = document.getElementById('player');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const bgAudio = document.getElementById('bgAudio');

playBtn.addEventListener('click', async ()=>{
  // Prefer the local mp3 track.
  try{
    if(bgAudio){
      if(bgAudio.paused){
        await bgAudio.play();
        playing = true;
        player.classList.remove('paused');
        playIcon.innerHTML = '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>';
      } else {
        bgAudio.pause();
        bgAudio.currentTime = 0;
        playing = false;
        player.classList.add('paused');
        playIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
      }
      return;
    }
  }catch(e){
    // If autoplay is blocked or audio fails, fall back to the WebAudio ambient.
  }

  if(!playing){
    startAmbient();
    player.classList.remove('paused');
    playIcon.innerHTML = '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>';
  } else {
    stopAmbient();
    player.classList.add('paused');
    playIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
  }
});




/* ============ FOOTER YEAR ============ */
document.getElementById('year').textContent = new Date().getFullYear();

