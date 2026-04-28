/* ═══════════════════════════════════════
   VYBE — sidebar.js
   Left sidebar + new features
═══════════════════════════════════════ */

// ── Inject sidebar CSS ────────────────
(()=>{
  const link=document.createElement('link');
  link.rel='stylesheet'; link.href='sidebar-styles.css';
  document.head.appendChild(link);
})();

// ── Override goPage for sidebar ───────
window.goPage = function(page){
  document.querySelectorAll('.sb-btn').forEach(b=>b.classList.remove('active'));
  const navEl=document.getElementById('nav-'+page);
  if(navEl) navEl.classList.add('active');
  if(page==='home'){ closePage(); return; }
  document.querySelectorAll('.page-overlay').forEach(o=>o.classList.add('hidden'));
  const overlay=document.getElementById('page-'+page);
  if(overlay) overlay.classList.remove('hidden');
  state.currentPage=page;
  if(page==='messages')   renderMessages();
  if(page==='discover')   renderDiscoverEnhanced();
  if(page==='groups')         renderGroups();
  if(page==='events')         renderEvents();
  if(page==='vybe-studio')    renderMarketplace && renderMarketplace();
  if(page==='market')         renderMarketplace && renderMarketplace(); // backward compat
  if(page==='inbox')          renderInbox();
  if(page==='bookmarks')  renderBookmarks();
  if(page==='wallet')     renderWallet();
  if(page==='settings')   renderSettings();
  if(page==='stats')      renderCreatorStats();
};

window.closePage = function(){
  document.querySelectorAll('.page-overlay').forEach(o=>o.classList.add('hidden'));
  document.querySelectorAll('.sb-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('nav-home')?.classList.add('active');
  state.currentPage='home';
};

// ── COMPOSE ───────────────────────────
window.openCompose = function(){
  document.getElementById('compose-backdrop').classList.remove('hidden');
  document.getElementById('compose-modal').classList.remove('hidden');
  setTimeout(()=>document.getElementById('compose-text').focus(),100);
};
window.closeCompose = function(){
  document.getElementById('compose-backdrop').classList.add('hidden');
  document.getElementById('compose-modal').classList.add('hidden');
};
window.submitCompose = function(){
  const txt=document.getElementById('compose-text').value.trim();
  if(!txt){ showToast('⚠️ Write something first'); return; }
  showToast('🚀 Posted to VYBE!'); closeCompose();
  document.getElementById('compose-text').value='';
};
document.getElementById('compose-text')?.addEventListener('input',function(){
  const max=280, remaining=max-this.value.length;
  document.getElementById('compose-char-count').textContent=remaining;
  document.getElementById('compose-char-fill').style.width=((max-remaining)/max*100)+'%';
  document.getElementById('compose-char-count').style.color=remaining<20?'#ff4444':remaining<50?'var(--gold)':'var(--txt3)';
});

// ── MUSIC PLAYER ─────────────────────
let musicPlaying=true;
const SONGS=[
  {title:'Midnight Dreams',artist:'Luna Starr'},
  {title:'Electric Feel',  artist:'Zara Pulse'},
  {title:'Neon Jungle',    artist:'Ash Thunder'},
  {title:'Aurora Rising',  artist:'Mia Cosmos'},
  {title:'Digital Ghost',  artist:'Rex Phantom'},
  {title:'Wave Theory',    artist:'Kai Ocean'},
];
let songIdx=0;
function updateMusicUI(){
  document.getElementById('sb-music-title').textContent=SONGS[songIdx].title;
  document.getElementById('sb-music-artist').textContent=SONGS[songIdx].artist;
}
window.toggleMusicPlayer=function(){
  musicPlaying=!musicPlaying;
  const disc=document.getElementById('sb-music-disc');
  const btn=document.getElementById('sb-music-toggle');
  disc.style.animationPlayState=musicPlaying?'running':'paused';
  btn.innerHTML=musicPlaying?'<i class="fas fa-pause"></i>':'<i class="fas fa-play"></i>';
};
// Auto rotate songs every 30s
setInterval(()=>{ if(musicPlaying){ songIdx=(songIdx+1)%SONGS.length; updateMusicUI(); } },30000);
setTimeout(updateMusicUI,500);

// ── TRENDING PANEL ────────────────────
function renderTrendingPanel(){
  const panel=document.getElementById('trending-panel-inner');
  if(!panel) return;
  const trending=[
    {tag:'#VYBE',         posts:'2.1M posts'},
    {tag:'#fyp',          posts:'482B views'},
    {tag:'#NightOwls',    posts:'89K posts'},
    {tag:'#CreatorLife',  posts:'44M posts'},
    {tag:'#MusicTok',     posts:'31M posts'},
    {tag:'#AestheticVibes',posts:'28M posts'},
  ];
  const suggested=USERS.slice(0,4);
  panel.innerHTML=`
    <div style="padding:16px 0 8px">
      <div style="font-size:20px;font-weight:900;letter-spacing:2px;background:linear-gradient(135deg,var(--pink),var(--cyan));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">VYBE</div>
    </div>
    <div class="trending-panel-section">
      <div class="tp-title">🔥 Trending for you</div>
      ${trending.map(t=>`
        <div class="tp-trending-item" onclick="showToast('Exploring ${t.tag}')">
          <div><div class="tp-tag">${t.tag}</div><div class="tp-posts">${t.posts}</div></div>
          <i class="fas fa-chevron-right" style="color:var(--txt3);font-size:11px"></i>
        </div>`).join('')}
    </div>
    <div class="trending-panel-section">
      <div class="tp-title">⭐ Who to follow</div>
      ${suggested.map(u=>`
        <div class="tp-creator-row">
          <div class="tp-cr-av">${u.emoji}</div>
          <div class="tp-cr-info">
            <div class="tp-cr-name">${u.name}${u.verified?' <i class="fas fa-circle-check" style="color:var(--cyan);font-size:11px"></i>':''}</div>
            <div class="tp-cr-handle">@${u.handle} · ${u.followers}</div>
          </div>
          <button class="tp-follow-btn" onclick="this.classList.toggle('following');this.textContent=this.classList.contains('following')?'✓ Following':'Follow'">Follow</button>
        </div>`).join('')}
    </div>
    <div style="font-size:11px;color:var(--txt3);line-height:1.8;padding:8px 0">
      <a href="#" style="color:var(--txt3);text-decoration:none">Terms</a> · 
      <a href="#" style="color:var(--txt3);text-decoration:none">Privacy</a> · 
      <a href="#" style="color:var(--txt3);text-decoration:none">Cookies</a> · 
      <span>© 2026 VYBE Inc.</span>
    </div>`;
}

// ── BOOKMARKS ─────────────────────────
const BOOKMARKS=[
  {postId:1,  savedTime:'2h ago'},
  {postId:3,  savedTime:'5h ago'},
  {postId:5,  savedTime:'Yesterday'},
  {postId:7,  savedTime:'2 days ago'},
  {postId:10, savedTime:'3 days ago'},
];
function renderBookmarks(){
  const body=document.getElementById('bookmarks-body');
  body.innerHTML=`
    <div class="bookmark-tabs">
      <button class="bookmark-tab active">Videos</button>
      <button class="bookmark-tab" onclick="showToast('Tweets bookmarks')">Tweets</button>
      <button class="bookmark-tab" onclick="showToast('Photos bookmarks')">Photos</button>
    </div>
    ${BOOKMARKS.map(b=>{
      const post=POSTS.find(p=>p.id===b.postId);
      const user=USERS.find(u=>u.id===post.userId);
      return `
        <div class="bookmark-card">
          <div class="bookmark-thumb">
            <canvas id="bm-c-${post.id}"></canvas>
          </div>
          <div class="bookmark-info">
            <div class="bookmark-creator"><span>${user.emoji}</span> @${user.handle}${user.verified?' <i class="fas fa-circle-check" style="color:var(--cyan);font-size:10px"></i>':''}</div>
            <div class="bookmark-caption">${post.caption.slice(0,60)}…</div>
            <div class="bookmark-meta">
              <span><i class="fas fa-heart" style="color:var(--pink)"></i> ${post.likes}</span>
              <span><i class="fas fa-eye"></i> ${post.views}</span>
              <span>${b.savedTime}</span>
            </div>
          </div>
          <button class="bookmark-remove-btn" onclick="this.closest('.bookmark-card').remove();showToast('Bookmark removed')"><i class="fas fa-times"></i></button>
        </div>`;
    }).join('')}`;
  setTimeout(()=>{
    BOOKMARKS.forEach(b=>{
      const post=POSTS.find(p=>p.id===b.postId);
      const c=document.getElementById(`bm-c-${post.id}`);
      if(c){ c.width=64; c.height=80; animations[post.anim]?.(c); }
    });
  },80);
}

// ── WALLET ────────────────────────────
const WALLET_TRANSACTIONS=[
  {icon:'🎁', name:'Gift from lunastarr',      time:'2h ago',  amount:'+250',  type:'pos'},
  {icon:'💳', name:'Top up via card',           time:'Yesterday',amount:'+1000', type:'pos'},
  {icon:'🎭', name:'Gift sent to novablaze',    time:'2 days ago',amount:'-180',type:'neg'},
  {icon:'⭐', name:'Creator bonus — Mar 2026',  time:'Mar 31',  amount:'+500',  type:'pos'},
  {icon:'🛍', name:'Market purchase',           time:'Mar 28',  amount:'-89',   type:'neg'},
  {icon:'🎁', name:'Gift from ashthunder',      time:'Mar 25',  amount:'+120',  type:'pos'},
  {icon:'💳', name:'Top up via Apple Pay',      time:'Mar 20',  amount:'+500',  type:'pos'},
];
function renderWallet(){
  const body=document.getElementById('wallet-body');
  body.innerHTML=`
    <div class="wallet-balance-card">
      <div class="wallet-balance-label">💰 VYBE Coins</div>
      <div class="wallet-balance-amount">2,101</div>
      <div class="wallet-balance-usd">≈ $21.01 USD</div>
    </div>
    <div class="wallet-quick-btns">
      <button class="wallet-quick-btn" onclick="showToast('💳 Top up')"><i class="fas fa-plus-circle"></i>Top Up</button>
      <button class="wallet-quick-btn" onclick="showToast('➡️ Send coins')"><i class="fas fa-paper-plane"></i>Send</button>
      <button class="wallet-quick-btn" onclick="showToast('💎 Buy gifts')"><i class="fas fa-gift"></i>Gifts</button>
    </div>
    <div class="wallet-section-title">Recent Transactions</div>
    <div class="wallet-tx-list">
      ${WALLET_TRANSACTIONS.map(tx=>`
        <div class="wallet-tx-item">
          <div class="wallet-tx-icon" style="background:${tx.type==='pos'?'rgba(0,217,126,0.15)':'rgba(255,45,120,0.15)'}">${tx.icon}</div>
          <div class="wallet-tx-info"><div class="wallet-tx-name">${tx.name}</div><div class="wallet-tx-time">${tx.time}</div></div>
          <div class="wallet-tx-amount ${tx.type}">${tx.amount} 🪙</div>
        </div>`).join('')}
    </div>`;
}

// ── SETTINGS ─────────────────────────
const THEMES = [
  {name:'Dark',   bg:'#080808', accent:'#FF2D78'},
  {name:'AMOLED', bg:'#000000', accent:'#FF2D78'},
  {name:'Onyx',   bg:'#0d0d0d', accent:'#00D4FF'},
  {name:'Dusk',   bg:'#0a0614', accent:'#7B2FBE'},
  {name:'Forest', bg:'#060d0a', accent:'#00d97e'},
  {name:'Ocean',  bg:'#020b18', accent:'#00D4FF'},
];
function renderSettings(){
  const body=document.getElementById('settings-body');
  body.innerHTML=`
    <div class="settings-section-title">Appearance</div>
    <div class="settings-item" onclick="goPage('stats')">
      <div class="settings-item-icon" style="background:rgba(255,45,120,0.15)"><i class="fas fa-chart-line" style="color:var(--pink)"></i></div>
      <div class="settings-item-info"><div class="settings-item-name">Creator Dashboard</div><div class="settings-item-sub">View your analytics and stats</div></div>
      <i class="fas fa-chevron-right settings-item-right"></i>
    </div>
    <div class="theme-grid">
      ${THEMES.map((t,i)=>`
        <div class="theme-option ${i===0?'active':''}" onclick="applyTheme('${t.bg}','${t.accent}',this)" style="background:${t.bg};color:white;border-color:${i===0?'var(--pink)':'rgba(255,255,255,0.15)'}">
          <div style="width:20px;height:20px;border-radius:50%;background:${t.accent};margin:0 auto 6px"></div>
          ${t.name}
        </div>`).join('')}
    </div>

    <div class="settings-section-title">Privacy & Safety</div>
    ${[
      {icon:'🔒',color:'rgba(123,47,190,0.2)',name:'Private Account',sub:'Only approved followers see your content',checked:false},
      {icon:'👁',color:'rgba(0,212,255,0.15)',name:'Activity Status',sub:'Show when you were last active',checked:true},
      {icon:'🔔',color:'rgba(255,214,10,0.15)',name:'Push Notifications',sub:'Get notified about new activity',checked:true},
    ].map(s=>`
      <div class="settings-item">
        <div class="settings-item-icon" style="background:${s.color}">${s.icon}</div>
        <div class="settings-item-info"><div class="settings-item-name">${s.name}</div><div class="settings-item-sub">${s.sub}</div></div>
        <label class="settings-toggle"><input type="checkbox" ${s.checked?'checked':''} /><div class="settings-toggle-slider"></div></label>
      </div>`).join('')}

    <div class="settings-section-title">Account</div>
    ${[
      {icon:'✏️',color:'rgba(0,212,255,0.15)',name:'Edit Profile',sub:'Update your name, bio, avatar'},
      {icon:'🔑',color:'rgba(255,45,120,0.15)',name:'Change Password',sub:'Update your login credentials'},
      {icon:'📱',color:'rgba(0,217,126,0.15)',name:'Connected Apps',sub:'Manage linked accounts'},
      {icon:'📊',color:'rgba(123,47,190,0.15)',name:'Data & Analytics',sub:'Download your data'},
      {icon:'🗑',color:'rgba(255,100,100,0.15)',name:'Delete Account',sub:'Permanently remove your account'},
    ].map(s=>`
      <div class="settings-item" onclick="showToast('Opening: ${s.name}')">
        <div class="settings-item-icon" style="background:${s.color}">${s.icon}</div>
        <div class="settings-item-info"><div class="settings-item-name">${s.name}</div><div class="settings-item-sub">${s.sub}</div></div>
        <i class="fas fa-chevron-right settings-item-right"></i>
      </div>`).join('')}

    <button style="width:100%;margin-top:16px;padding:14px;border:1.5px solid rgba(255,100,100,0.3);border-radius:var(--r);background:transparent;color:#ff6b6b;font-size:14px;font-weight:700;cursor:pointer;font-family:'Inter',sans-serif" onclick="showToast('👋 Logged out')">
      <i class="fas fa-sign-out-alt"></i> Log Out
    </button>`;
}

function applyTheme(bg, accent, el){
  document.documentElement.style.setProperty('--bg', bg);
  document.documentElement.style.setProperty('--pink', accent);
  document.querySelectorAll('.theme-option').forEach(o=>{ o.classList.remove('active'); o.style.borderColor='rgba(255,255,255,0.15)'; });
  el.classList.add('active'); el.style.borderColor=accent;
  showToast('✨ Theme applied!');
}

// ── CREATOR STATS ─────────────────────
function renderCreatorStats(){
  const body=document.getElementById('stats-body');
  const days=['M','T','W','T','F','S','S'];
  const views=[42,67,38,91,58,74,120];
  const maxV=Math.max(...views);
  body.innerHTML=`
    <div class="stats-kpi-row">
      ${[
        {label:'Total Views',    value:'4.2M',  change:'+12.4%', up:true},
        {label:'Followers',      value:'8.4K',  change:'+342',   up:true},
        {label:'Engagement',     value:'8.7%',  change:'+1.2%',  up:true},
        {label:'Revenue',        value:'$124',  change:'+$23',   up:true},
      ].map(k=>`
        <div class="stats-kpi">
          <div class="stats-kpi-value">${k.value}</div>
          <div class="stats-kpi-label">${k.label}</div>
          <div class="stats-kpi-change ${k.up?'up':'down'}">${k.change} this week</div>
        </div>`).join('')}
    </div>

    <div class="stats-chart-card">
      <div class="stats-chart-title">📈 Views — Last 7 days</div>
      <div class="stats-bar-chart">
        ${days.map((d,i)=>`
          <div class="stats-bar-col">
            <div class="stats-bar" style="height:${(views[i]/maxV)*70}px"></div>
            <div class="stats-bar-label">${d}</div>
          </div>`).join('')}
      </div>
    </div>

    <div class="stats-chart-card">
      <div class="stats-chart-title">🏆 Top Performing Posts</div>
      <div class="stats-post-performance">
        ${POSTS.slice(0,4).map(p=>{
          const u=USERS.find(u=>u.id===p.userId);
          return `
            <div class="perf-item">
              <div class="perf-thumb">${u.emoji}</div>
              <div class="perf-info">
                <div class="perf-title">${p.caption.slice(0,40)}…</div>
                <div class="perf-stats">
                  <span class="perf-stat"><i class="fas fa-eye"></i>${p.views}</span>
                  <span class="perf-stat"><i class="fas fa-heart"></i>${p.likes}</span>
                  <span class="perf-stat"><i class="fas fa-comment"></i>${p.comments}</span>
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>

    <button style="width:100%;padding:14px;border:none;border-radius:var(--r);background:var(--grad);color:white;font-size:14px;font-weight:800;cursor:pointer;font-family:'Inter',sans-serif" onclick="showToast('📊 Full analytics coming soon')">
      <i class="fas fa-chart-line"></i> View Full Analytics
    </button>`;
}

// ── ENHANCE enterApp ──────────────────
const _sb_origEnterApp = window.enterApp;
window.enterApp = function(){
  if(_sb_origEnterApp) _sb_origEnterApp();
  setTimeout(()=>{
    renderTrendingPanel();
    document.getElementById('nav-home')?.classList.add('active');
  }, 200);
};

// ── Init nav active state ─────────────
document.getElementById('nav-home')?.classList.add('active');
