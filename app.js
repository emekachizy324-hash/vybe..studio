/* ═══════════════════════════════════════
   VYBE — app.js
═══════════════════════════════════════ */

'use strict';

// ── STATE ──────────────────────────────
const state = {
  user: null,
  currentFeed: 'foryou',
  currentPage: 'home',
  likedPosts: new Set(),
  followedUsers: new Set(),
  activePostId: null,
  animFrames: {},
};

// ── DATA ──────────────────────────────
const USERS = [
  { id:1, name:'Luna Starr',    handle:'lunastarr',  emoji:'🌙', verified:true,  followers:'2.3M', following:'412', likes:'18.4M' },
  { id:2, name:'Kai Ocean',     handle:'kaiocean',   emoji:'🌊', verified:false, followers:'891K', following:'234', likes:'7.2M'  },
  { id:3, name:'Nova Blaze',    handle:'novablaze',  emoji:'🔥', verified:true,  followers:'5.1M', following:'89',  likes:'42.1M' },
  { id:4, name:'Zara Pulse',    handle:'zarapulse',  emoji:'⚡', verified:false, followers:'342K', following:'701', likes:'3.8M'  },
  { id:5, name:'Rex Phantom',   handle:'rexphantom', emoji:'👻', verified:true,  followers:'1.7M', following:'156', likes:'11.9M' },
  { id:6, name:'Mia Cosmos',    handle:'miacosmos',  emoji:'🪐', verified:false, followers:'628K', following:'529', likes:'5.6M'  },
  { id:7, name:'Ash Thunder',   handle:'ashthunder', emoji:'🌩', verified:true,  followers:'3.4M', following:'210', likes:'29.7M' },
  { id:8, name:'Ivy Neon',      handle:'ivyneon',    emoji:'💚', verified:false, followers:'475K', following:'832', likes:'4.1M'  },
];

const POSTS = [
  { id:1,  userId:1, anim:'fire',     caption:'When the beat drops and you just KNOW 🔥 #fyp #music #viral #vybe',   music:'🎵 Midnight Dreams - Luna Starr',   views:'4.2M', likes:'847K', comments:'12.3K', shares:'89.2K' },
  { id:2,  userId:2, anim:'ocean',    caption:'Found my peace out here 💙 the waves never lie #ocean #aesthetic #chill', music:'🎵 Wave Theory - Kai Ocean',        views:'1.8M', likes:'234K', comments:'4.5K',  shares:'23.1K' },
  { id:3,  userId:3, anim:'galaxy',   caption:'We are literally made of stardust ✨ #space #galaxy #fyp #deep',        music:'🎵 Stardust Remix - Nova Blaze',    views:'9.1M', likes:'1.2M', comments:'31.4K', shares:'204K'  },
  { id:4,  userId:4, anim:'lightning',caption:'POV: you finally snapped ⚡ #fyp #energy #hype #trending',              music:'🎵 Electric Feel - Zara Pulse',     views:'3.3M', likes:'512K', comments:'9.8K',  shares:'67.5K' },
  { id:5,  userId:5, anim:'matrix',   caption:'They said it was impossible... 👻 #hacker #techtok #code #fyp',         music:'🎵 Digital Ghost - Rex Phantom',   views:'6.7M', likes:'934K', comments:'18.2K', shares:'112K'  },
  { id:6,  userId:6, anim:'aurora',   caption:'3am and the sky is doing THIS?? 🪐 #northernlights #nature #wow',        music:'🎵 Aurora Borealis - Mia Cosmos',  views:'2.4M', likes:'389K', comments:'7.1K',  shares:'45.8K' },
  { id:7,  userId:7, anim:'neon',     caption:'City never sleeps and neither do I 🌩 #nightlife #city #aesthetic',      music:'🎵 Neon Jungle - Ash Thunder',     views:'5.5M', likes:'778K', comments:'14.6K', shares:'93.4K' },
  { id:8,  userId:8, anim:'plasma',   caption:'This filter is NOT filter 💚 #fyp #trippy #mind #vybe',                 music:'🎵 Plasma Wave - Ivy Neon',        views:'1.1M', likes:'167K', comments:'3.2K',  shares:'19.7K' },
  { id:9,  userId:1, anim:'sunset',   caption:'Golden hour hits different when you earn it 🌙 #motivation #glow #fyp',  music:'🎵 Golden Hour - Luna Starr',      views:'7.8M', likes:'1.1M', comments:'22.9K', shares:'178K'  },
  { id:10, userId:3, anim:'confetti', caption:'WE HIT 5 MILLION!!! 🔥🎉 thank you all so much I love you guys #milestone', music:'🎵 Celebration - Nova Blaze',    views:'12.4M','likes':'2.1M',comments:'48.7K', shares:'341K'  },
];

const COMMENTS = {
  1:[ {u:'🌟 star_kid',    t:'This absolutely SLAPS 🔥🔥',           time:'2h', likes:1240},
      {u:'🎵 beatdropper',  t:'The way I watched this 47 times…',      time:'3h', likes:892},
      {u:'🌙 nightowl99',   t:'Luna never misses omg',                 time:'4h', likes:567},
      {u:'🫶 vybe_fan',     t:'This is the content I come here for!!', time:'5h', likes:341} ],
  3:[ {u:'🪐 spacegeek',   t:'sending this to every human being',     time:'1h', likes:2341},
      {u:'✨ cosmicvibes',  t:'I literally teared up???',              time:'2h', likes:1102},
      {u:'🔭 stargazer',   t:'the universe said HI',                  time:'3h', likes:789} ],
};
for(let i=1;i<=10;i++) if(!COMMENTS[i]) COMMENTS[i]=[
  {u:'💬 user_'+Math.floor(Math.random()*9999), t:'This is so good!!',    time:'1h', likes:Math.floor(Math.random()*500)},
  {u:'🔥 vybe_fan_'+i,                          t:'Cant stop watching 😭', time:'2h', likes:Math.floor(Math.random()*300)},
];

const NOTIFS = [
  { avatar:'🌟', type:'like',    typeIcon:'❤️',  typeColor:'#FF2D78', text:'<strong>star_kid</strong> and <strong>142 others</strong> liked your post',      time:'2m',  thumb:'fire',   unread:true  },
  { avatar:'🎵', type:'follow',  typeIcon:'👤',  typeColor:'#00D4FF', text:'<strong>beatdropper</strong> started following you',                              time:'5m',  thumb:null,     unread:true  },
  { avatar:'🔥', type:'comment', typeIcon:'💬',  typeColor:'#7B2FBE', text:'<strong>novablaze</strong> commented: "this is FIRE omg 🔥"',                    time:'12m', thumb:'ocean',  unread:true  },
  { avatar:'⚡', type:'duet',   typeIcon:'🎭',  typeColor:'#FFD60A', text:'<strong>zarapulse</strong> dueted your video',                                    time:'1h',  thumb:'galaxy', unread:false },
  { avatar:'🌙', type:'like',   typeIcon:'❤️',  typeColor:'#FF2D78', text:'<strong>lunastarr</strong> liked your comment',                                   time:'2h',  thumb:null,     unread:false },
  { avatar:'👻', type:'mention', typeIcon:'@',   typeColor:'#00d97e', text:'<strong>rexphantom</strong> mentioned you: "@yourvybe check this out!!"',         time:'3h',  thumb:'neon',   unread:false },
  { avatar:'🪐', type:'follow',  typeIcon:'👤',  typeColor:'#00D4FF', text:'<strong>miacosmos</strong> started following you',                                time:'5h',  thumb:null,     unread:false },
];

const HASHTAGS = [
  {tag:'#fyp',         emoji:'🔥', views:'482B'},
  {tag:'#viral',       emoji:'⚡', views:'128B'},
  {tag:'#aesthetic',   emoji:'✨', views:'89B'},
  {tag:'#music',       emoji:'🎵', views:'74B'},
  {tag:'#nightlife',   emoji:'🌃', views:'51B'},
  {tag:'#space',       emoji:'🚀', views:'43B'},
];

const TRENDING_SOUNDS = [
  {name:'Midnight Dreams',   artist:'Luna Starr',   plays:'18.4M'},
  {name:'Electric Feel',     artist:'Zara Pulse',   plays:'14.2M'},
  {name:'Neon Jungle',       artist:'Ash Thunder',  plays:'11.8M'},
  {name:'Aurora Borealis',   artist:'Mia Cosmos',   plays:'9.3M' },
  {name:'Digital Ghost',     artist:'Rex Phantom',  plays:'7.7M' },
];

const SHARE_APPS = [
  {name:'WhatsApp', icon:'💬', bg:'#25D366'},
  {name:'Instagram',icon:'📸', bg:'linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)'},
  {name:'Twitter',  icon:'🐦', bg:'#1DA1F2'},
  {name:'Snapchat', icon:'👻', bg:'#FFFC00'},
  {name:'TikTok',   icon:'🎵', bg:'#000'},
  {name:'Telegram', icon:'✈️', bg:'#0088cc'},
  {name:'Discord',  icon:'🎮', bg:'#5865F2'},
  {name:'Copy',     icon:'🔗', bg:'#333'},
];

// ── CANVAS ANIMATIONS ─────────────────
const animations = {};

animations.fire = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const particles = Array.from({length:120},()=>mkFireParticle(W,H));
  function mkFireParticle(W,H){ return {x:W/2+(Math.random()-0.5)*W*0.6,y:H,vx:(Math.random()-0.5)*2,vy:-(Math.random()*4+2),life:Math.random(),size:Math.random()*18+4}; }
  function frame(){
    ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.fillRect(0,0,W,H);
    particles.forEach(p=>{
      p.x+=p.vx+(Math.random()-0.5)*1.5; p.y+=p.vy; p.life-=0.012; p.size*=0.99;
      if(p.life<=0){ Object.assign(p,mkFireParticle(W,H)); p.life=1; }
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*p.life);
      g.addColorStop(0,`rgba(255,240,120,${p.life})`);
      g.addColorStop(0.4,`rgba(255,80,0,${p.life*0.8})`);
      g.addColorStop(1,'rgba(255,0,0,0)');
      ctx.beginPath(); ctx.arc(p.x,p.y,p.size*p.life,0,Math.PI*2);
      ctx.fillStyle=g; ctx.fill();
    });
    return requestAnimationFrame(frame);
  }
  ctx.fillStyle='#0a0005'; ctx.fillRect(0,0,W,H);
  return frame();
};

animations.ocean = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t=0;
  function frame(){
    ctx.fillStyle='#020b18'; ctx.fillRect(0,0,W,H);
    const grd=ctx.createLinearGradient(0,0,0,H); grd.addColorStop(0,'#041d3a'); grd.addColorStop(1,'#020b18');
    ctx.fillStyle=grd; ctx.fillRect(0,0,W,H);
    [[[],'rgba(0,150,255,0.35)',H*0.45,30,0.012],
     [[],'rgba(0,100,200,0.45)',H*0.55,25,0.018],
     [[],'rgba(0,60,160,0.55)',H*0.65,20,0.025]].forEach(([,col,y,amp,spd],i)=>{
      ctx.beginPath(); ctx.moveTo(0,H);
      for(let x=0;x<=W;x+=8){
        const wy=y+Math.sin(x*0.015+t*(i+1)*spd*15)*amp+Math.sin(x*0.025+t*spd*20)*amp*0.4;
        x===0?ctx.moveTo(x,wy):ctx.lineTo(x,wy);
      }
      ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fillStyle=col; ctx.fill();
    });
    // bubbles
    for(let b=0;b<6;b++){
      const bx=((b*137+t*30)%W), by=H-((t*60+b*80)%H)*0.7;
      ctx.beginPath(); ctx.arc(bx,by,3+b%3,0,Math.PI*2);
      ctx.strokeStyle=`rgba(100,220,255,${0.3+b%3*0.1})`; ctx.lineWidth=1.5; ctx.stroke();
    }
    t+=0.016; return requestAnimationFrame(frame);
  }
  return frame();
};

animations.galaxy = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const stars = Array.from({length:200},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.5+0.5,twinkle:Math.random()*Math.PI*2,speed:Math.random()*0.05+0.01}));
  const nebula = Array.from({length:8},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*80+40,color:[`rgba(120,0,200,`,`rgba(0,60,200,`,`rgba(200,0,80,`][Math.floor(Math.random()*3)]}));
  let t=0;
  function frame(){
    ctx.fillStyle='#020010'; ctx.fillRect(0,0,W,H);
    nebula.forEach(n=>{ const g=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r); g.addColorStop(0,n.color+'0.18)'); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); });
    stars.forEach(s=>{ s.twinkle+=s.speed; const a=0.4+Math.sin(s.twinkle)*0.5; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fillStyle=`rgba(255,255,255,${a})`; ctx.fill(); });
    // shooting star
    const sx=(t*120)%W*1.5, sy=(t*60)%H;
    ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx-40,sy+20); ctx.strokeStyle='rgba(255,255,255,0.6)'; ctx.lineWidth=1.5; ctx.stroke();
    t+=0.016; return requestAnimationFrame(frame);
  }
  return frame();
};

animations.aurora = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t=0;
  const cols=['rgba(0,255,150,','rgba(100,50,255,','rgba(0,200,255,','rgba(255,100,200,'];
  function frame(){
    ctx.fillStyle='#020510'; ctx.fillRect(0,0,W,H);
    cols.forEach((col,i)=>{
      ctx.beginPath();
      for(let x=0;x<=W;x+=10){
        const y=H*0.3+Math.sin(x*0.008+t+i*1.2)*80+Math.sin(x*0.02+t*1.5+i)*30;
        x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.lineTo(W,0); ctx.lineTo(0,0); ctx.closePath();
      const g=ctx.createLinearGradient(0,0,0,H*0.6); g.addColorStop(0,col+'0)'); g.addColorStop(0.5,col+'0.15)'); g.addColorStop(1,col+'0)');
      ctx.fillStyle=g; ctx.fill();
    });
    t+=0.008; return requestAnimationFrame(frame);
  }
  return frame();
};

animations.lightning = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t=0, flashTimer=0;
  function bolt(x,y,ex,ey,w,depth){
    if(depth===0||w<0.3) return;
    const mx=(x+ex)/2+(Math.random()-0.5)*60, my=(y+ey)/2+(Math.random()-0.5)*60;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(mx,my); ctx.lineTo(ex,ey);
    ctx.strokeStyle=`rgba(150,180,255,${w/3})`; ctx.lineWidth=w; ctx.shadowColor='#8888ff'; ctx.shadowBlur=10; ctx.stroke();
    if(Math.random()<0.4) bolt(mx,my,mx+(Math.random()-0.5)*80,my+60,w*0.5,depth-1);
  }
  function frame(){
    ctx.fillStyle='rgba(2,2,20,0.35)'; ctx.fillRect(0,0,W,H);
    flashTimer--;
    if(flashTimer<=0){ bolt(W*0.3+Math.random()*W*0.4,0,W/2+(Math.random()-0.5)*100,H,4,6); flashTimer=15+Math.floor(Math.random()*40); }
    t+=0.016; return requestAnimationFrame(frame);
  }
  ctx.fillStyle='#020214'; ctx.fillRect(0,0,W,H);
  return frame();
};

animations.matrix = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cols = Math.floor(W/16);
  const drops = Array.from({length:cols},()=>Math.random()*H/16);
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function frame(){
    ctx.fillStyle='rgba(0,0,0,0.07)'; ctx.fillRect(0,0,W,H);
    ctx.font='14px monospace';
    drops.forEach((y,i)=>{
      const c=chars[Math.floor(Math.random()*chars.length)];
      const bright=Math.random()>0.98;
      ctx.fillStyle=bright?'#fff':`rgba(0,${180+Math.floor(Math.random()*75)},${50+Math.floor(Math.random()*50)},0.85)`;
      ctx.fillText(c,i*16,y*16);
      if(y*16>H&&Math.random()>0.975) drops[i]=0; else drops[i]+=0.5;
    });
    return requestAnimationFrame(frame);
  }
  ctx.fillStyle='#000'; ctx.fillRect(0,0,W,H);
  return frame();
};

animations.neon = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t=0;
  const lines=Array.from({length:12},(_,i)=>({y:i*(H/12),hue:i*30,speed:(Math.random()-0.5)*0.5}));
  function frame(){
    ctx.fillStyle='rgba(0,0,8,0.2)'; ctx.fillRect(0,0,W,H);
    lines.forEach(l=>{
      l.y+=l.speed; if(l.y<0)l.y=H; if(l.y>H)l.y=0;
      const grd=ctx.createLinearGradient(0,0,W,0);
      grd.addColorStop(0,'transparent'); grd.addColorStop(0.5,`hsla(${l.hue+t*20},100%,60%,0.8)`); grd.addColorStop(1,'transparent');
      ctx.beginPath(); ctx.moveTo(0,l.y); ctx.lineTo(W,l.y);
      ctx.strokeStyle=grd; ctx.lineWidth=2; ctx.shadowColor=`hsl(${l.hue+t*20},100%,60%)`; ctx.shadowBlur=12; ctx.stroke();
    });
    // grid
    ctx.shadowBlur=0;
    for(let x=0;x<W;x+=80){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.strokeStyle='rgba(255,0,150,0.04)'; ctx.lineWidth=1; ctx.stroke(); }
    for(let y=0;y<H;y+=80){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.strokeStyle='rgba(0,200,255,0.04)'; ctx.lineWidth=1; ctx.stroke(); }
    t+=0.016; return requestAnimationFrame(frame);
  }
  return frame();
};

animations.plasma = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t=0;
  const img = ctx.createImageData(W,H);
  function frame(){
    for(let y=0;y<H;y+=4) for(let x=0;x<W;x+=4){
      const v=Math.sin(x/60+t)+Math.sin(y/40+t*1.2)+Math.sin((x+y)/80+t*0.8)+Math.sin(Math.sqrt(x*x+y*y)/50+t);
      const h=(v+4)/8;
      const r=Math.floor(Math.sin(h*Math.PI*2)*127+128);
      const g=Math.floor(Math.sin(h*Math.PI*2+2)*127+128);
      const b=Math.floor(Math.sin(h*Math.PI*2+4)*127+128);
      for(let dy=0;dy<4;dy++) for(let dx=0;dx<4;dx++){
        const idx=((y+dy)*W+(x+dx))*4;
        img.data[idx]=r; img.data[idx+1]=g; img.data[idx+2]=b; img.data[idx+3]=255;
      }
    }
    ctx.putImageData(img,0,0); t+=0.025; return requestAnimationFrame(frame);
  }
  return frame();
};

animations.sunset = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t=0;
  function frame(){
    const grd=ctx.createLinearGradient(0,0,0,H);
    grd.addColorStop(0,`hsl(${260+Math.sin(t)*10},60%,18%)`);
    grd.addColorStop(0.4,`hsl(${20+Math.sin(t*0.5)*10},80%,35%)`);
    grd.addColorStop(0.7,`hsl(${35+Math.sin(t)*5},100%,55%)`);
    grd.addColorStop(1,`hsl(${15},80%,25%)`);
    ctx.fillStyle=grd; ctx.fillRect(0,0,W,H);
    const sx=W/2, sy=H*0.45+Math.sin(t*0.3)*10;
    const sunG=ctx.createRadialGradient(sx,sy,0,sx,sy,90);
    sunG.addColorStop(0,'rgba(255,240,100,1)'); sunG.addColorStop(0.4,'rgba(255,160,30,0.9)'); sunG.addColorStop(1,'rgba(255,80,0,0)');
    ctx.beginPath(); ctx.arc(sx,sy,90,0,Math.PI*2); ctx.fillStyle=sunG; ctx.fill();
    t+=0.016; return requestAnimationFrame(frame);
  }
  return frame();
};

animations.confetti = (canvas) => {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pieces = Array.from({length:150},()=>({x:Math.random()*W,y:Math.random()*H-H,vx:(Math.random()-0.5)*3,vy:Math.random()*4+2,rot:Math.random()*360,rspd:(Math.random()-0.5)*8,w:8+Math.random()*10,h:4+Math.random()*6,hue:Math.random()*360}));
  function frame(){
    ctx.fillStyle='rgba(10,5,20,0.25)'; ctx.fillRect(0,0,W,H);
    pieces.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy; p.rot+=p.rspd;
      if(p.y>H){p.y=-20;p.x=Math.random()*W;}
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle=`hsl(${p.hue},100%,65%)`; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
    });
    return requestAnimationFrame(frame);
  }
  return frame();
};

// ── HELPERS ───────────────────────────
function $(id){ return document.getElementById(id); }
function showToast(msg){ const t=$('toast'); t.textContent=msg; t.classList.remove('hidden'); setTimeout(()=>t.classList.add('hidden'),2600); }
function fmt(n){ return n; }

function startAnim(canvas, type){
  if(!canvas||!animations[type]) return;
  canvas.width = canvas.offsetWidth||canvas.parentElement.offsetWidth;
  canvas.height= canvas.offsetHeight||canvas.parentElement.offsetHeight;
  const raf = animations[type](canvas);
  return raf;
}

function stopAnim(raf){ if(raf) cancelAnimationFrame(raf); }

// ── SPLASH ───────────────────────────
(()=>{
  const c=$('splash-canvas');
  c.width=innerWidth; c.height=innerHeight;
  const ctx=c.getContext('2d');
  const pts=Array.from({length:120},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-0.5)*1.5,vy:(Math.random()-0.5)*1.5,r:Math.random()*3+1,hue:Math.random()*60+300}));
  function splashFrame(){
    ctx.fillStyle='rgba(8,8,8,0.15)'; ctx.fillRect(0,0,innerWidth,innerHeight);
    pts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>innerWidth)p.vx*=-1; if(p.y<0||p.y>innerHeight)p.vy*=-1; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`hsla(${p.hue},100%,65%,0.7)`; ctx.fill(); });
    requestAnimationFrame(splashFrame);
  }
  splashFrame();
  setTimeout(()=>{
    $('splash-screen').style.animation='fadeOut 0.6s ease forwards';
    setTimeout(()=>{ $('splash-screen').classList.add('hidden'); showAuth(); },600);
  },2400);
})();

// ── AUTH ──────────────────────────────
function showAuth(){
  $('auth-screen').classList.remove('hidden');
  const c=$('auth-canvas');
  c.width=innerWidth; c.height=innerHeight;
  const ctx=c.getContext('2d');
  const blobs=Array.from({length:6},(_,i)=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-0.5)*0.8,vy:(Math.random()-0.5)*0.8,r:80+Math.random()*120,hue:i*60}));
  function authFrame(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    blobs.forEach(b=>{ b.x+=b.vx; b.y+=b.vy; if(b.x<-b.r||b.x>innerWidth+b.r)b.vx*=-1; if(b.y<-b.r||b.y>innerHeight+b.r)b.vy*=-1; const g=ctx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r); g.addColorStop(0,`hsla(${b.hue},100%,55%,0.4)`); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,innerWidth,innerHeight); b.hue+=0.2; });
    requestAnimationFrame(authFrame);
  }
  authFrame();
}

function switchAuthTab(tab){
  ['login','signup'].forEach(t=>{ $('tab-'+t).classList.toggle('active',t===tab); $('form-'+t).classList.toggle('active',t===tab); });
}

function togglePass(id,btn){ const el=$(id); el.type=el.type==='password'?'text':'password'; btn.innerHTML=el.type==='password'?'<i class="fas fa-eye"></i>':'<i class="fas fa-eye-slash"></i>'; }

function checkUsername(el){ const ok=el.value.length>2&&/^[a-z0-9_]+$/i.test(el.value); el.style.borderColor=ok?'#00d97e':''; }

function checkStrength(el){
  const v=el.value; let s=0;
  if(v.length>=8)s++; if(/[A-Z]/.test(v))s++; if(/[0-9]/.test(v))s++; if(/[^A-Za-z0-9]/.test(v))s++;
  const colors=['','#ff4444','#ff8800','#FFD60A','#00d97e'];
  const labels=['','Weak','Fair','Good','Strong'];
  for(let i=1;i<=4;i++) $('b'+i).style.background=i<=s?colors[s]:'rgba(255,255,255,0.08)';
  $('str-label').textContent=labels[s]||''; $('str-label').style.color=colors[s]||'';
}

function handleLogin(){
  const user=$('login-user').value.trim();
  if(!user){ showToast('⚠️ Enter your username or email'); return; }
  state.user={ name:'You', handle:'yourvybe', emoji:'🫵' };
  enterApp();
}

function handleSignup(){
  const name=$('signup-name').value.trim(), un=$('signup-username').value.trim(), em=$('signup-email').value.trim();
  if(!name||!un||!em){ showToast('⚠️ Please fill all fields'); return; }
  state.user={ name, handle:un, emoji:'🫵' };
  enterApp();
}

function quickLogin(){ state.user={ name:'You', handle:'yourvybe', emoji:'🫵' }; enterApp(); }

function enterApp(){
  $('auth-screen').classList.add('hidden');
  $('main-app').classList.remove('hidden');
  renderFeed();
  renderDiscover();
  renderInbox();
  renderProfile();
  renderCreate();
}

// ── FEED ──────────────────────────────
function renderFeed(){
  const wrap=$('feed-wrap');
  wrap.innerHTML='';
  Object.values(state.animFrames).forEach(cancelAnimationFrame);
  state.animFrames={};

  POSTS.forEach(post=>{
    const user=USERS.find(u=>u.id===post.userId);
    const liked=state.likedPosts.has(post.id);
    const following=state.followedUsers.has(user.id);
    const card=document.createElement('div');
    card.className='post-card'; card.dataset.id=post.id;
    card.innerHTML=`
      <canvas class="post-canvas" id="canvas-${post.id}"></canvas>
      <div class="post-overlay"></div>
      <div class="views-badge"><i class="fas fa-eye"></i> ${post.views}</div>

      <div class="post-sidebar">
        <div class="sidebar-item creator-avatar-wrap">
          <div class="creator-avatar">${user.emoji}</div>
          <div class="follow-badge ${following?'following':''}" data-uid="${user.id}" onclick="toggleFollow(${user.id},this)">
            ${following?'✓':'+'}
          </div>
        </div>
        <div class="sidebar-item">
          <button class="sidebar-btn ${liked?'liked':''}" id="like-btn-${post.id}" onclick="toggleLike(${post.id},this)">
            <i class="fas fa-heart"></i>
          </button>
          <span class="sidebar-count" id="like-count-${post.id}">${post.likes}</span>
        </div>
        <div class="sidebar-item">
          <button class="sidebar-btn" onclick="openComments(${post.id})"><i class="fas fa-comment-dots"></i></button>
          <span class="sidebar-count">${post.comments}</span>
        </div>
        <div class="sidebar-item">
          <button class="sidebar-btn" onclick="openShare(${post.id})"><i class="fas fa-share"></i></button>
          <span class="sidebar-count">${post.shares}</span>
        </div>
        <div class="sidebar-item">
          <div class="music-disc">🎵</div>
        </div>
      </div>

      <div class="post-info">
        <div class="creator-row">
          <span class="creator-name">@${user.handle}</span>
          ${user.verified?'<i class="fas fa-circle-check verified-icon"></i>':''}
        </div>
        <p class="post-caption">${formatCaption(post.caption)}</p>
        <div class="post-music">
          <i class="fas fa-music music-note"></i>
          <div class="music-scroll"><span>${post.music} &nbsp;&nbsp;&nbsp; ${post.music}</span></div>
        </div>
      </div>`;

    card.addEventListener('dblclick',(e)=>{ triggerLike(post.id,card.querySelector(`#like-btn-${post.id}`),e); });
    wrap.appendChild(card);
  });

  // Start animations for visible posts using IntersectionObserver
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      const id=parseInt(e.target.dataset.id);
      const post=POSTS.find(p=>p.id===id);
      const canvas=e.target.querySelector('.post-canvas');
      if(e.isIntersecting){
        if(!state.animFrames[id]) state.animFrames[id]=startAnim(canvas,post.anim);
      } else {
        stopAnim(state.animFrames[id]); delete state.animFrames[id];
      }
    });
  },{threshold:0.5});

  wrap.querySelectorAll('.post-card').forEach(c=>io.observe(c));
}

function formatCaption(txt){
  return txt.replace(/#\w+/g,'<span class="tag">$&</span>');
}

function toggleLike(id,btn,e){
  const liked=state.likedPosts.has(id);
  if(liked){ state.likedPosts.delete(id); btn.classList.remove('liked'); }
  else { state.likedPosts.add(id); btn.classList.add('liked'); }
}

function triggerLike(id,btn,e){
  if(!state.likedPosts.has(id)){
    state.likedPosts.add(id); btn.classList.add('liked');
    const burst=$('like-burst');
    burst.style.left=e.clientX+'px'; burst.style.top=e.clientY+'px';
    burst.classList.remove('hidden');
    setTimeout(()=>burst.classList.add('hidden'),750);
  }
}

function toggleFollow(uid,el){
  const following=state.followedUsers.has(uid);
  if(following){ state.followedUsers.delete(uid); el.textContent='+'; el.classList.remove('following'); showToast('Unfollowed'); }
  else { state.followedUsers.add(uid); el.textContent='✓'; el.classList.add('following'); showToast('✅ Following!'); }
}

function switchFeed(type){
  document.querySelectorAll('.h-tab').forEach(t=>t.classList.remove('active'));
  event.target.classList.add('active');
  state.currentFeed=type;
  if(type==='live') openLiveBrowse();
  else renderFeed();
}

// ══════════════════════════════════════
// LIVE SIMULATION ENGINE
// ══════════════════════════════════════

const LIVE_STREAMS = [
  { id:1, userId:1, anim:'fire',      title:'Midnight studio session 🔥 making beats LIVE',   viewers:84200,  gifts:1204 },
  { id:2, userId:3, anim:'confetti',  title:'WE HIT 5M!! Celebrating with you all 🎉🎉',       viewers:241300, gifts:8910 },
  { id:3, userId:5, anim:'matrix',    title:'Coding a game from scratch — watch me fail 💀',   viewers:17600,  gifts:342  },
  { id:4, userId:7, anim:'neon',      title:'Late night city drives + lo-fi music 🌃🎵',       viewers:63100,  gifts:2210 },
  { id:5, userId:2, anim:'ocean',     title:'Ocean sounds meditation — relax with me 🌊',      viewers:29800,  gifts:780  },
  { id:6, userId:6, anim:'aurora',    title:'Night sky watching — northern lights tonight 🪐',  viewers:44500,  gifts:1560 },
];

const LIVE_CHAT_MSGS = [
  ['🌟 star_kid','omg I love this so much!!!'],
  ['🔥 novagang','🔥🔥🔥🔥🔥'],
  ['💜 purple_rain','this is EVERYTHING'],
  ['⚡ zara_fam','sending you all the energy'],
  ['🎵 music_lover','the vibe is unmatched tonight'],
  ['🌊 kai_fan','this is too good to be real'],
  ['👑 royalty_xyz','you are literally insane at this'],
  ['✨ cosmic_gal','I could watch this forever'],
  ['🎭 theater_kid','the TALENT oh my god'],
  ['💫 stardust99','I drove 2 hours for this live 😭'],
  ['🌙 nightowl','4am and I have zero regrets'],
  ['🤯 mindblown','HOW IS THIS FREE'],
  ['🐝 bee_vibes','the whole timeline is on fire rn'],
  ['🏆 champ_mode','LETS GOOOOO'],
  ['💎 diamondz','dropped a gift — worth every penny 💎'],
  ['🚀 launch_pad','this changed my life fr'],
];

const GIFT_TYPES = ['💎','🌹','🎭','👑','🦁','🔱','⚡','🎆'];

let liveState = {
  streamId: null,
  viewers: 0,
  viewerInterval: null,
  chatInterval: null,
  reactionInterval: null,
  liveAnimRaf: null,
  isFollowing: false,
};

// ── LIVE BROWSE ──────────────────────
function openLiveBrowse(){
  renderLiveBrowseGrid();
  $('page-live').classList.remove('hidden');
}

function closeLiveBrowse(){
  $('page-live').classList.add('hidden');
}

function renderLiveBrowseGrid(){
  const body=$('live-browse-body');
  body.innerHTML=LIVE_STREAMS.map(s=>{
    const u=USERS.find(u=>u.id===s.userId);
    const viewers=formatViewers(s.viewers);
    return `
      <div class="live-card" onclick="openLiveStream(${s.id})">
        <canvas id="live-thumb-${s.id}"></canvas>
        <div class="live-card-overlay"></div>
        <div class="live-card-info">
          <div class="live-card-creator">
            <div class="live-card-av">${u.emoji}</div>
            <span class="live-card-name">${u.name}</span>
            <span class="live-card-badge">LIVE</span>
          </div>
          <div class="live-card-viewers"><i class="fas fa-eye" style="font-size:9px"></i> ${viewers}</div>
          <div class="live-card-title">${s.title}</div>
        </div>
      </div>`;
  }).join('');

  // Start thumbnail animations
  setTimeout(()=>{
    LIVE_STREAMS.forEach(s=>{
      const c=$(`live-thumb-${s.id}`);
      if(c){ c.width=c.offsetWidth; c.height=c.offsetHeight; animations[s.anim]?.(c); }
    });
  },80);

  // Pulse viewer total
  let total=LIVE_STREAMS.reduce((acc,s)=>acc+s.viewers,0);
  $('live-total-viewers').textContent=formatViewers(total)+' watching';
}

// ── LIVE STREAM VIEWER ───────────────
function openLiveStream(streamId){
  const stream=LIVE_STREAMS.find(s=>s.id===streamId);
  const user=USERS.find(u=>u.id===stream.userId);
  liveState.streamId=streamId;
  liveState.viewers=stream.viewers;
  liveState.isFollowing=state.followedUsers.has(user.id);

  // Set creator info
  $('live-creator-av').textContent=user.emoji;
  $('live-creator-name').textContent=user.name;
  $('live-viewer-count').textContent=formatViewers(liveState.viewers)+' viewers';
  const fb=$('live-follow-btn');
  fb.textContent=liveState.isFollowing?'Following':'Follow';
  fb.classList.toggle('following',liveState.isFollowing);

  // Clear old chat
  $('live-chat').innerHTML='';

  // Start canvas animation
  const canvas=$('live-canvas');
  canvas.width=innerWidth; canvas.height=innerHeight;
  if(liveState.liveAnimRaf) cancelAnimationFrame(liveState.liveAnimRaf);
  liveState.liveAnimRaf=animations[stream.anim]?.(canvas);

  // Show
  $('live-fullscreen').classList.remove('hidden');

  // Begin simulation
  startLiveSimulation(stream, user);
}

function closeLiveStream(){
  $('live-fullscreen').classList.add('hidden');
  clearInterval(liveState.viewerInterval);
  clearInterval(liveState.chatInterval);
  clearInterval(liveState.reactionInterval);
  if(liveState.liveAnimRaf) cancelAnimationFrame(liveState.liveAnimRaf);
  liveState.liveAnimRaf=null;
}

function startLiveSimulation(stream, user){
  clearInterval(liveState.viewerInterval);
  clearInterval(liveState.chatInterval);
  clearInterval(liveState.reactionInterval);

  // Viewer count fluctuation
  liveState.viewerInterval=setInterval(()=>{
    const delta=Math.floor((Math.random()-0.38)*800);
    liveState.viewers=Math.max(1000,liveState.viewers+delta);
    $('live-viewer-count').textContent=formatViewers(liveState.viewers)+' viewers';
  },2800);

  // Auto chat messages
  let msgIdx=0;
  liveState.chatInterval=setInterval(()=>{
    const pool=LIVE_CHAT_MSGS;
    const m=pool[Math.floor(Math.random()*pool.length)];
    const isGift=Math.random()<0.08;
    appendLiveChatMsg(m[0], isGift?'sent a gift '+GIFT_TYPES[Math.floor(Math.random()*GIFT_TYPES.length)]:m[1], isGift);
    msgIdx++;
  },1400);

  // Auto floating reactions
  liveState.reactionInterval=setInterval(()=>{
    const emojis=['❤️','🔥','✨','😍','🙌','💯','👑','🔱','🤩','💜'];
    spawnFloatReaction(emojis[Math.floor(Math.random()*emojis.length)]);
  },900);

  // Seed some initial messages
  const seeds=[
    ['🚀 launch_pad','stream just started LFG!!'],
    ['💎 diamondz','I\'ve been waiting all day for this'],
    ['🌙 nightowl','the energy is insane already'],
  ];
  seeds.forEach((m,i)=>setTimeout(()=>appendLiveChatMsg(m[0],m[1],false),i*600+200));
}

function appendLiveChatMsg(user, text, isGift=false){
  const chat=$('live-chat');
  const div=document.createElement('div');
  div.className='live-chat-msg'+(isGift?' live-gift-msg':'');
  div.innerHTML=`
    <div class="live-chat-av">${user.slice(0,2)}</div>
    <span class="live-chat-user">${user}</span>
    <span class="live-chat-text">${text}</span>`;
  chat.appendChild(div);
  // Keep max 10 messages visible
  const msgs=chat.querySelectorAll('.live-chat-msg');
  if(msgs.length>10) msgs[0].remove();
  chat.scrollTop=chat.scrollHeight;
}

function sendLiveChat(){
  const inp=$('live-chat-input');
  const txt=inp.value.trim();
  if(!txt) return;
  appendLiveChatMsg('🫵 '+( state.user?.handle||'you'), txt, false);
  inp.value='';
}

function sendReaction(emoji){
  spawnFloatReaction(emoji);
  // Burst 3 more
  setTimeout(()=>spawnFloatReaction(emoji),200);
  setTimeout(()=>spawnFloatReaction(emoji),450);
}

function spawnFloatReaction(emoji){
  const layer=$('live-reactions-layer');
  const el=document.createElement('div');
  el.className='float-reaction';
  el.textContent=emoji;
  const tilt=(Math.random()-0.5)*30;
  el.style.cssText=`left:${10+Math.random()*70}%;--tilt:${tilt}deg;`;
  layer.appendChild(el);
  setTimeout(()=>el.remove(),3100);
}

function sendGift(){
  const gift=GIFT_TYPES[Math.floor(Math.random()*GIFT_TYPES.length)];
  const layer=$('live-gift-anim');
  const blast=$('gift-blast');
  blast.textContent=gift;
  layer.classList.remove('hidden');
  blast.style.animation='none';
  void blast.offsetWidth; // reflow
  blast.style.animation='giftPop 1.5s cubic-bezier(0.4,0,0.2,1) forwards';
  appendLiveChatMsg('🫵 '+(state.user?.handle||'you'), 'sent a gift '+gift, true);
  liveState.viewers+=Math.floor(Math.random()*500+200);
  $('live-viewer-count').textContent=formatViewers(liveState.viewers)+' viewers';
  setTimeout(()=>layer.classList.add('hidden'),1600);
  showToast('🎁 Gift sent! +'+Math.floor(Math.random()*200+50)+' coins');
}

function toggleLiveFollow(){
  const stream=LIVE_STREAMS.find(s=>s.id===liveState.streamId);
  const user=USERS.find(u=>u.id===stream.userId);
  liveState.isFollowing=!liveState.isFollowing;
  const btn=$('live-follow-btn');
  btn.textContent=liveState.isFollowing?'Following':'Follow';
  btn.classList.toggle('following',liveState.isFollowing);
  if(liveState.isFollowing){ state.followedUsers.add(user.id); showToast('✅ Following '+user.name+'!'); }
  else { state.followedUsers.delete(user.id); showToast('Unfollowed'); }
}

function formatViewers(n){
  if(n>=1000000) return (n/1000000).toFixed(1)+'M';
  if(n>=1000) return (n/1000).toFixed(1)+'K';
  return n.toString();
}

// ── PAGES ─────────────────────────────
function goPage(page){
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  $('nav-'+page)?.classList.add('active');
  if(page==='home'){ closePage(); return; }
  document.querySelectorAll('.page-overlay').forEach(o=>o.classList.add('hidden'));
  $('page-'+page)?.classList.remove('hidden');
  state.currentPage=page;
}

function closePage(){
  document.querySelectorAll('.page-overlay').forEach(o=>o.classList.add('hidden'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  $('nav-home').classList.add('active');
  state.currentPage='home';
}

// ── DISCOVER ──────────────────────────
function renderDiscover(){
  const body=$('discover-body');
  body.innerHTML=`
    <div class="disc-section">
      <div class="disc-section-title"><span class="ti">🔥</span> Trending Hashtags</div>
      <div class="hashtag-grid">${HASHTAGS.map(h=>`
        <div class="hashtag-card" onclick="showToast('Exploring ${h.tag}')">
          <span class="hashtag-emoji">${h.emoji}</span>
          <div class="hashtag-name">${h.tag}</div>
          <div class="hashtag-views">${h.views} views</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="disc-section">
      <div class="disc-section-title"><span class="ti">⭐</span> Creators to Follow</div>
      <div class="creators-scroll">${USERS.map(u=>`
        <div class="creator-disc-card" onclick="showToast('Visiting @${u.handle}')">
          <div class="creator-disc-avatar">${u.emoji}</div>
          <div class="creator-disc-name">@${u.handle}</div>
          <div class="creator-disc-fans">${u.followers}</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="disc-section">
      <div class="disc-section-title"><span class="ti">🎵</span> Trending Sounds</div>
      <div class="trending-list">${TRENDING_SOUNDS.map((s,i)=>`
        <div class="trending-item" onclick="showToast('🎵 Playing: ${s.name}')">
          <div class="trending-rank">#${i+1}</div>
          <div class="trending-info">
            <div class="trending-name">${s.name}</div>
            <div class="trending-plays">${s.artist} · ${s.plays} plays</div>
          </div>
          <div class="trending-icon"><i class="fas fa-play-circle"></i></div>
        </div>`).join('')}
      </div>
    </div>`;
}

function discoverSearch(q){
  if(!q){ renderDiscover(); return; }
  const body=$('discover-body');
  const results=[...USERS,...HASHTAGS].filter(item=>{
    const str=JSON.stringify(item).toLowerCase();
    return str.includes(q.toLowerCase());
  });
  body.innerHTML=results.length
    ? `<div class="search-results">${results.map(r=>`
        <div class="search-result-item">
          <div class="search-result-icon">${r.emoji||r.tag?.slice(0,2)||'🔍'}</div>
          <div class="search-result-text">
            <div class="search-result-name">${r.name||r.tag||''}</div>
            <div class="search-result-sub">${r.followers||r.views||''}</div>
          </div>
        </div>`).join('')}</div>`
    : '<p style="text-align:center;color:var(--txt3);padding:40px;">No results found</p>';
}

// ── CREATE ────────────────────────────
function renderCreate(){
  $('create-body').innerHTML=`
    <div class="create-upload-zone" onclick="showToast('📹 Camera roll opening…')">
      <div class="upload-icon"><i class="fas fa-video"></i></div>
      <div class="upload-title">Upload a video</div>
      <div class="upload-sub">Tap to pick from your gallery<br>or drag & drop here</div>
    </div>
    <div class="create-options">
      <button class="create-opt-btn" onclick="showToast('🎥 Recording…')"><i class="fas fa-circle-dot"></i>Record</button>
      <button class="create-opt-btn" onclick="showToast('✨ Opening effects…')"><i class="fas fa-sparkles"></i>Effects</button>
      <button class="create-opt-btn" onclick="showToast('🎵 Pick a sound…')"><i class="fas fa-music"></i>Sounds</button>
      <button class="create-opt-btn" onclick="showToast('🎨 Filters…')"><i class="fas fa-palette"></i>Filters</button>
      <button class="create-opt-btn" onclick="showToast('📝 Add text…')"><i class="fas fa-font"></i>Text</button>
      <button class="create-opt-btn" onclick="showToast('🤝 Duet…')"><i class="fas fa-users"></i>Duet</button>
    </div>
    <div class="create-caption-area">
      <textarea placeholder="Write a caption… add #hashtags and @mentions"></textarea>
      <div class="caption-tags">
        ${['#fyp','#viral','#trending','#vybe','#foryou'].map(t=>`<span class="caption-tag" onclick="addTag(this,'${t}')">${t}</span>`).join('')}
      </div>
    </div>
    <button class="btn-post" onclick="showToast('🚀 Posted! Your VYBE is live.')">Post to VYBE</button>`;
}

function addTag(el,tag){ const ta=document.querySelector('.create-caption-area textarea'); ta.value+=(' '+tag); showToast(tag+' added'); }

// ── INBOX ─────────────────────────────
function renderInbox(){
  $('inbox-body').innerHTML=`
    <div class="inbox-tabs">
      <button class="inbox-tab active" onclick="inboxTab(this,'all')">All Activity</button>
      <button class="inbox-tab" onclick="inboxTab(this,'likes')">Likes</button>
      <button class="inbox-tab" onclick="inboxTab(this,'comments')">Comments</button>
      <button class="inbox-tab" onclick="inboxTab(this,'follows')">Followers</button>
    </div>
    ${NOTIFS.map(n=>`
      <div class="notif-item ${n.unread?'notif-unread':''}">
        <div class="notif-avatar">
          ${n.avatar}
          <div class="notif-type-icon" style="background:${n.typeColor}">${n.typeIcon}</div>
        </div>
        <div class="notif-body">
          <div class="notif-text">${n.text}</div>
          <div class="notif-time">${n.time} ago</div>
        </div>
        ${n.thumb?`<div class="notif-thumb">${POSTS.find(p=>p.anim===n.thumb)?.userId===1?'🌙':'🔥'}</div>`:''}
        ${n.unread?'<div class="unread-dot"></div>':''}
      </div>`).join('')}`;
}

function inboxTab(el,type){ document.querySelectorAll('.inbox-tab').forEach(t=>t.classList.remove('active')); el.classList.add('active'); showToast('Showing '+type); }

// ── PROFILE ───────────────────────────
function renderProfile(){
  const u=state.user||{name:'You',handle:'yourvybe',emoji:'🫵'};
  $('profile-hdr-name').textContent='@'+u.handle;
  const mini=POSTS.slice(0,9);
  $('profile-body').innerHTML=`
    <div class="profile-cover">
      <canvas id="profile-cover-canvas"></canvas>
      <div class="profile-avatar-big" style="position:absolute;bottom:-40px;left:16px">${u.emoji}</div>
      <button class="profile-edit-btn">Edit Profile</button>
    </div>
    <div class="profile-info">
      <div class="profile-display-name">${u.name}</div>
      <div class="profile-username">@${u.handle}</div>
      <div class="profile-bio">Living for the vybe ✨ | Creator | Join my world 🌍</div>
      <div class="profile-actions" style="display:flex;gap:10px;margin-bottom:16px">
        <button class="btn-primary" style="flex:1;padding:10px" onclick="toggleAIBot(true)"><i class="fas fa-robot"></i> Talk to AI</button>
        <button class="social-btn" style="width:50px" onclick="showToast('More options')"><i class="fas fa-ellipsis-h"></i></button>
      </div>
      <div class="profile-stats">
        <div class="stat-group" onclick="showToast('Following')"><span class="stat-num">142</span><span class="stat-label">Following</span></div>
        <div class="stat-group" onclick="showToast('Followers')"><span class="stat-num">8.4K</span><span class="stat-label">Followers</span></div>
        <div class="stat-group" onclick="showToast('Likes')"><span class="stat-num">54.2K</span><span class="stat-label">Likes</span></div>
      </div>
    </div>
    <div class="profile-tabs-bar">
      <button class="profile-tab-btn active" onclick="profileTab(this,'posts')"><i class="fas fa-th"></i></button>
      <button class="profile-tab-btn" onclick="profileTab(this,'liked')"><i class="fas fa-heart"></i></button>
      <button class="profile-tab-btn" onclick="profileTab(this,'private')"><i class="fas fa-lock"></i></button>
    </div>
    <div class="profile-grid" id="profile-grid">
      ${mini.map(p=>`
        <div class="profile-grid-item" onclick="showToast('Opening post…')">
          <canvas id="mini-canvas-${p.id}"></canvas>
          <div class="grid-play-count"><i class="fas fa-play"></i> ${p.views}</div>
        </div>`).join('')}
    </div>
    <div id="ai-bot-mount"></div>`;

  setTimeout(()=>{
    startAnim($('profile-cover-canvas'),'aurora');
    mini.forEach(p=>{ const c=$(`mini-canvas-${p.id}`); if(c) startAnim(c,p.anim); });

    // Re-inject bot container
    const mount = $('ai-bot-mount');
    if(mount){
      mount.innerHTML = `
        <div class="ai-bot-container hidden" id="ai-bot-container">
          <div class="bot-profile-mini">
            <div class="bot-avatar-wrap">
              <div class="bot-avatar"></div>
              <div class="bot-status-dot"></div>
            </div>
            <div class="bot-info">
              <div class="bot-name" id="botName">Nova AI</div>
              <div class="bot-status" id="botStatus">Online • Thinking...</div>
            </div>
            <button class="close-bot-btn" onclick="toggleAIBot(false)"><i class="fas fa-times"></i></button>
          </div>
          <div id="ai-chat-body" class="ai-chat-body"></div>
          <div class="ai-input-row">
            <input class="thread-input" id="thread-input" placeholder="Message…" oninput="handleTyping()" onkeydown="if(event.key==='Enter')sendThreadMsg()" />
            <button onclick="sendBotMsg()"><i class="fas fa-paper-plane"></i></button>
          </div>
        </div>`;
    }
  },100);
}

function profileTab(el,tab){ document.querySelectorAll('.profile-tab-btn').forEach(b=>b.classList.remove('active')); el.classList.add('active'); showToast('Viewing '+tab); }
function openSettings(){ 
  const existing=$('profile-settings-menu');
  if(existing){ existing.remove(); return; }
  const menu=document.createElement('div');
  menu.id='profile-settings-menu';
  menu.className='profile-settings-menu';
  menu.innerHTML=`
    <button class="profile-menu-item" onclick="goPage('edit-profile')"><i class="fas fa-user-edit"></i> Edit Profile</button>
    <button class="profile-menu-item" onclick="goPage('settings')"><i class="fas fa-cog"></i> Settings</button>
    <button class="profile-menu-item" onclick="showToast('💾 Saving...')"><i class="fas fa-download"></i> Download Data</button>
    <div class="profile-menu-divider"></div>
    <button class="profile-menu-item danger" onclick="openLogout()"><i class="fas fa-sign-out-alt"></i> Logout</button>`;
  document.body.appendChild(menu);
  setTimeout(()=>menu.style.opacity='1',10);
  document.addEventListener('click',(e)=>{ if(!e.target.closest('.profile-settings-menu')&&!e.target.closest('[onclick*=openSettings]')) menu.remove(); },{once:true});
}

// ── COMMENTS ──────────────────────────
function openComments(postId){
  state.activePostId=postId;
  const list=$('comments-list');
  const comments=COMMENTS[postId]||[];
  $('comments-title').textContent=`${POSTS.find(p=>p.id===postId)?.comments||0} Comments`;
  list.innerHTML=comments.map(c=>`
    <div class="comment-row">
      <div class="comment-av">${c.u.split(' ')[0]}</div>
      <div class="comment-body">
        <div class="comment-username">${c.u}</div>
        <div class="comment-text">${c.t}</div>
        <div class="comment-meta">
          <span class="comment-time">${c.time} ago</span>
          <button class="comment-like-btn" onclick="this.classList.toggle('liked');this.querySelector('span').textContent=parseInt(this.querySelector('span').textContent)+(this.classList.contains('liked')?1:-1)">
            <i class="fas fa-heart"></i><span>${c.likes}</span>
          </button>
        </div>
      </div>
    </div>`).join('');
  $('comments-backdrop').classList.remove('hidden');
  $('comments-panel').classList.remove('hidden');
}

function closeComments(){ $('comments-backdrop').classList.add('hidden'); $('comments-panel').classList.add('hidden'); }

function sendThreadMsg(){
  const inp=$('thread-input'), txt=inp.value.trim();
  if(!txt) return;

  // Real-time interception
  if(txt.toLowerCase().includes('@bot')){
    if(socket) socket.emit('message', { text: txt });
  }

  const list=$('thread-messages');
  const div=document.createElement('div');
  div.className='msg-row self';
  div.innerHTML=`
    <div class="msg-bubble">${txt}</div>
    <div class="msg-meta">just now</div>
  `;
  list.appendChild(div);
  inp.value='';
  list.scrollTop=list.scrollHeight;
}

function postComment(){
  const inp=$('comment-input'), txt=inp.value.trim();
  if(!txt) return;
  const list=$('comments-list');
  const row=document.createElement('div'); row.className='comment-row';
  row.innerHTML=`
    <div class="comment-av">${state.user?.emoji||'🫵'}</div>
    <div class="comment-body">
      <div class="comment-username">@${state.user?.handle||'you'}</div>
      <div class="comment-text">${txt}</div>
      <div class="comment-meta"><span class="comment-time">just now</span></div>
    </div>`;
  list.prepend(row); inp.value=''; list.scrollTop=0; showToast('💬 Comment posted!');
}

function postComment(){
  const inp=$('comment-input'), txt=inp.value.trim();
  if(!txt) return;
  const list=$('comments-list');
  const row=document.createElement('div'); row.className='comment-row';
  row.innerHTML=`
    <div class="comment-av">${state.user?.emoji||'🫵'}</div>
    <div class="comment-body">
      <div class="comment-username">@${state.user?.handle||'you'}</div>
      <div class="comment-text">${txt}</div>
      <div class="comment-meta"><span class="comment-time">just now</span></div>
    </div>`;
  list.prepend(row); inp.value=''; list.scrollTop=0; showToast('💬 Comment posted!');
}

// ── SHARE ─────────────────────────────
function openShare(postId){
  state.activePostId=postId;
  $('share-grid').innerHTML=SHARE_APPS.map(a=>`
    <div class="share-app-btn" onclick="showToast('Shared to ${a.name}!')">
      <div class="share-app-icon" style="background:${a.bg}">${a.icon}</div>
      <div class="share-app-name">${a.name}</div>
    </div>`).join('');
  $('share-backdrop').classList.remove('hidden');
  $('share-sheet').classList.remove('hidden');
}

function closeShare(){ $('share-backdrop').classList.add('hidden'); $('share-sheet').classList.add('hidden'); }
function copyLink(){ navigator.clipboard?.writeText('https://vybe.app/p/'+state.activePostId).catch(()=>{}); showToast('🔗 Link copied!'); closeShare(); }

// ── SEARCH ───────────────────────────
function openSearch(){ $('search-overlay').classList.remove('hidden'); setTimeout(()=>$('main-search-input').focus(),100); }
function closeSearch(){ $('search-overlay').classList.add('hidden'); }

function mainSearch(q){
  const res=$('search-results');
  if(!q){ res.innerHTML=`<p style="text-align:center;color:var(--txt3);padding:40px 16px">Search for creators, hashtags, sounds…</p>`; return; }
  const hits=USERS.filter(u=>u.name.toLowerCase().includes(q.toLowerCase())||u.handle.toLowerCase().includes(q.toLowerCase()));
  res.innerHTML=hits.length
    ? hits.map(u=>`<div class="search-result-item"><div class="search-result-icon">${u.emoji}</div><div class="search-result-text"><div class="search-result-name">${u.name}</div><div class="search-result-sub">@${u.handle} · ${u.followers} followers</div></div></div>`).join('')
    : '<p style="text-align:center;color:var(--txt3);padding:40px">No results found</p>';
}

// ── EDIT PROFILE ────────────────────────
function updateProfilePic(input){
  const file=input.files[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=(e)=>{
    $('profile-pic-img').src=e.target.result;
    showToast('📷 Photo updated!');
  };
  reader.readAsDataURL(file);
}

function updateCharCount(id,length,max){
  const el=$(id);
  if(!el) return;
  el.textContent=Math.min(length,max);
  const parent=el.closest('.form-field');
  if(length>max*0.9) parent?.classList.add('warning');
  else parent?.classList.remove('warning');
}

function checkUsernameAvailability(username){
  const status=$('username-status');
  if(!username){ status.textContent=''; return; }
  status.classList.remove('available','unavailable');
  status.classList.add('checking');
  status.textContent='Checking availability...';
  
  setTimeout(()=>{
    const taken=['nova','luna','kai','rex','mia','zara','ash','ivy'];
    const isAvailable=!taken.includes(username.toLowerCase());
    status.classList.remove('checking');
    if(isAvailable){
      status.classList.add('available');
      status.textContent='✅ Username available';
    } else {
      status.classList.add('unavailable');
      status.textContent='❌ Username already taken';
    }
  },1200);
}

function togglePublicProfile(){
  const chk=$('public-profile');
  chk.checked?showToast('🔓 Profile is now public'):showToast('🔒 Profile is now private');
}

function toggleOnlineStatus(){
  const chk=$('show-online');
  chk.checked?showToast('🟢 Online status visible'):showToast('⚪ Online status hidden');
}

function toggleMessages(){
  const chk=$('allow-messages');
  chk.checked?showToast('💬 Anyone can message you'):showToast('🔒 Only followers can message');
}

function saveProfile(){
  const displayName=$('edit-display-name')?.value.trim();
  const username=$('edit-username')?.value.trim();
  const bio=$('edit-bio')?.value.trim();
  
  if(!displayName||!username){
    showToast('⚠️ Display name and username are required');
    return;
  }
  
  const status=$('username-status');
  if(status.classList.contains('unavailable')){
    showToast('⚠️ Please choose an available username');
    return;
  }
  
  // Update state
  if(state.user){
    state.user.name=displayName;
    state.user.handle=username;
  }
  
  // Update UI
  $('profile-hdr-name').textContent='@'+username;
  
  showToast('✅ Profile saved successfully!');
  setTimeout(()=>closePage(),800);
}

// ── NEW PAGE FUNCTIONS ──────────────────
function filterTrending(el,filter){
  document.querySelectorAll('.mini-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  showToast(`Showing ${filter} trending content`);
}

function filterShop(el,category){
  document.querySelectorAll('.shop-cat-btn').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
  showToast(`Viewing ${category} products`);
}

// ── PROFILE EXPANSIONS ──────────────────
function updateCoverPhoto(input){
  const file=input.files[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=(e)=>{
    const container=$('cover-photo-container');
    if(!container) return;
    container.innerHTML=`<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;">`;
    showToast('🖼️ Cover photo updated!');
  };
  reader.readAsDataURL(file);
}

function addBioTag(){
  const inp=$('edit-bio-tag');
  const list=$('bio-tags-list');
  if(!inp||!list) return;
  
  const tag=inp.value.trim();
  if(!tag) return;
  
  const tagEl=document.createElement('div');
  tagEl.className='bio-tag';
  tagEl.innerHTML=`${tag}<i class="fas fa-times" onclick="removeBioTag(this)"></i>`;
  list.appendChild(tagEl);
  inp.value='';
  showToast(`✅ Tag "${tag}" added`);
}

function removeBioTag(el){
  const tag=el.closest('.bio-tag');
  if(tag) tag.remove();
  showToast('🗑️ Tag removed');
}

function toggleActivityStatus(){
  const chk=$('show-activity');
  if(!chk) return;
  chk.checked?showToast('👁️ Activity status visible'):showToast('👻 Activity status hidden');
}

function toggleNotifications(){
  const chk=$('allow-notifications');
  if(!chk) return;
  chk.checked?showToast('🔔 Notifications enabled'):showToast('🔕 Notifications disabled');
}

function toggleSearchVisible(){
  const chk=$('search-visible');
  if(!chk) return;
  chk.checked?showToast('🔍 Profile visible in search'):showToast('👤 Profile hidden from search');
}

function toggleDownload(){
  const chk=$('download-data');
  if(!chk) return;
  if(chk.checked){
    showToast('📥 Downloading account data...');
    setTimeout(()=>showToast('✅ Download started'),1500);
  } else {
    chk.checked=true;
  }
}

// ── LOGOUT FUNCTIONALITY ────────────────
function openLogout(){
  const u=state.user||{name:'User',handle:'username',emoji:'🫵'};
  $('logout-user-avatar').textContent=u.emoji;
  $('logout-user-name').textContent=u.name;
  $('logout-user-handle').textContent='@'+u.handle;
  goPage('logout');
}

function confirmLogout(){
  const clearData=$('clear-data').checked;
  if(clearData){
    localStorage.clear();
    sessionStorage.clear();
    showToast('📥 Data cleared');
  }
  state.user=null;
  state.likedPosts.clear();
  state.followedUsers.clear();
  showToast('👋 Logged out successfully');
  setTimeout(()=>{
    closePage();
    renderProfile();
  },1200);
}

// ── INIT splash fade css ──────────────
const style=document.createElement('style');
style.textContent=`@keyframes fadeOut{to{opacity:0;pointer-events:none;}}`;
document.head.appendChild(style);
// ── AI BOT LOGIC ──────────────────────
function toggleAIBot(show){
  const container = $('ai-bot-container');
  if(show){
    container.classList.remove('hidden');
    if($('ai-chat-body').innerHTML === ''){
      appendBotMsg('bot', 'Hello! I am Nova AI, your virtual assistant. How can I vibe with you today?');
    }
  } else {
    container.classList.add('hidden');
  }
}

async function sendBotMsg(){
  const inp = $('ai-input');
  const chat = $('ai-chat-body');
  const msg = inp.value.trim();
  if(!msg) return;

  appendBotMsg('user', msg);
  inp.value = '';
  
  $('botStatus').textContent = 'Thinking...';
  
  try {
    const res = await fetch('http://localhost:3000/bot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'user_' + (state.user?.handle || 'guest'),
        message: msg,
        profile: { name: "Nova AI", personality: "fun, intelligent, slightly humorous assistant" }
      })
    });
    const data = await res.json();
    appendBotMsg('bot', data.reply);
  } catch(e) {
    console.error(e);
    appendBotMsg('bot', 'Sorry, I am having trouble connecting to my brain right now! 🧠🔌');
  } finally {
    $('botStatus').textContent = 'Online';
  }
}

function appendBotMsg(type, text){
  const chat = $('ai-chat-body');
  const div = document.createElement('div');
  div.className = `ai-msg ${type}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

// ── SOCKET.IO & REAL-TIME ─────────────
let socket;
function initSocket() {
  try {
    socket = io("http://localhost:3000");
    const myName = "@" + (state.user?.handle || "guest_" + Math.floor(Math.random() * 1000));
    socket.emit("join", myName);

    socket.on("users-update", (users) => {
      const panel = $("online-users-panel");
      if (!panel) return;
      panel.innerHTML = users.map(u => `
        <div class="online-user-item">
          <div class="online-user-av">${getEmojiForUser(u.name)}</div>
          <div class="online-user-name">${u.name}</div>
        </div>`).join('');
    });

    socket.on("typing", (data) => {
      const indicator = $("typing-indicator");
      if (indicator) {
        indicator.classList.add("visible");
        $("typing-text").textContent = `${data.user} is typing...`;
      }
    });

    socket.on("stop-typing", () => {
      $("typing-indicator")?.classList.remove("visible");
    });

    socket.on("bot-msg", (data) => {
      appendSystemMsg(`🤖 Bot: ${data.text}`);
    });

    socket.on("system-msg", (data) => {
      appendSystemMsg(`⚠️ ${data.text}`);
    });

  } catch (e) { console.error("Socket error:", e); }
}

function getEmojiForUser(name) {
  const emojis = ['🌟','🔥','🌈','⚡','💎','🌑','🌕','🪐'];
  return emojis[Math.abs(hashString(name)) % emojis.length];
}
function hashString(str) { let hash = 0; for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash); return hash; }

// Typing detection logic
let typing = false;
let typingTimeout;
function handleTyping() {
  if (!socket) return;
  if (!typing) {
    typing = true;
    socket.emit("typing", { user: state.user?.handle || "someone" });
  }
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => {
    typing = false;
    socket.emit("stop-typing");
  }, 1200);
}

function appendSystemMsg(text) {
  const list = $("thread-body");
  if (!list) return;
  const div = document.createElement("div");
  div.className = "msg-row system-msg";
  div.style.cssText = "text-align:center; padding:10px; font-size:12px; color:var(--txt3);";
  div.textContent = text;
  list.appendChild(div);
  list.scrollTop = list.scrollHeight;
}

// ── INIT ──────────────────────────────
window.addEventListener('load', () => {
  // ... existing init ...
  initSocket();
});
