/* ── STARFIELD ── */
const starsEl=document.getElementById('stars');
for(let i=0;i<90;i++){
  const s=document.createElement('div');
  s.className='star-dot';
  const size=Math.random()*2.5+.5;
  s.style.cssText=`width:${size}px;height:${size}px;top:${Math.random()*100}%;left:${Math.random()*100}%;
  --d:${2+Math.random()*4}s;--dl:${Math.random()*5}s;--op:${.2+Math.random()*.6}`;
  starsEl.appendChild(s);
}

/* ── COUNTDOWN ── */
function pad(n){return String(n).padStart(2,'0')}
function tick(){
  const now=new Date();
  const bday=new Date(2026,3,27,0,0,0);
  const diff=bday-now;
  if(diff<=0){
    document.getElementById('ctitle').textContent='Today is Your Day, Love 🌹';
    document.getElementById('csub').textContent='27 April 2026 — Happy Birthday!';
    ['cd','ch','cm','cs'].forEach(id=>document.getElementById(id).textContent='00');
  } else {
    document.getElementById('ctitle').textContent='Counting down to your day';
    document.getElementById('cd').textContent=pad(Math.floor(diff/86400000));
    document.getElementById('ch').textContent=pad(Math.floor((diff%86400000)/3600000));
    document.getElementById('cm').textContent=pad(Math.floor((diff%3600000)/60000));
    document.getElementById('cs').textContent=pad(Math.floor((diff%60000)/1000));
  }
}
tick(); setInterval(tick,1000);

/* ── ROSE PETALS ── */
const canvas=document.getElementById('petals-canvas');
const ctx=canvas.getContext('2d');
let running=false,raf,petals=[];
const pColors=['#F4C0D1','#ED93B1','#D4537E','#FBEAF0','#C8436A','#993556','#F0997B'];

function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight}
resize(); window.addEventListener('resize',resize);

function mkPetal(){
  return{
    x:Math.random()*canvas.width,y:-30,
    w:8+Math.random()*10,h:5+Math.random()*7,
    color:pColors[Math.floor(Math.random()*pColors.length)],
    vx:(Math.random()-.5)*2,vy:1.5+Math.random()*3,
    rot:Math.random()*360,rs:(Math.random()-.5)*5,
    op:.7+Math.random()*.3
  };
}

function drawPetals(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  petals.forEach(p=>{
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.rot*Math.PI/180);
    ctx.globalAlpha=p.op;
    ctx.fillStyle=p.color;
    ctx.beginPath();
    ctx.ellipse(0,0,p.w/2,p.h/2,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
    p.x+=p.vx+Math.sin(p.y*.01)*.8;
    p.y+=p.vy;
    p.rot+=p.rs;
    if(p.y>canvas.height+30){p.y=-30;p.x=Math.random()*canvas.width;}
  });
  if(running) raf=requestAnimationFrame(drawPetals);
}

function togglePetals(){
  const btn=document.getElementById('pbtn');
  if(!running){
    running=true;
    btn.textContent='🌸 Stop';
    btn.classList.add('on');
    petals=[];
    for(let i=0;i<80;i++) petals.push(mkPetal());
    raf=requestAnimationFrame(drawPetals);
  } else {
    running=false;
    btn.textContent='🌹 Shower with petals';
    btn.classList.remove('on');
    cancelAnimationFrame(raf);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    petals=[];
  }
}
