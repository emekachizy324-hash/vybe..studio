/* ═══════════════════════════════════════
   VYBE — features.js  (multi-platform)
═══════════════════════════════════════ */

// ══ DATA ════════════════════════════════

const STORIES = [
  { userId:0,  emoji:'🫵', name:'Your Story', slides:[{anim:'sunset',caption:'Add to your story +'}], isMine:true,  seen:false, streak:0  },
  { userId:1,  emoji:'🌙', name:'lunastarr',  slides:[{anim:'fire',caption:'Studio vibes 🔥'},{anim:'aurora',caption:'Late night magic ✨'},{anim:'sunset',caption:'Golden hour 🌅'}], isMine:false, seen:false, streak:47 },
  { userId:3,  emoji:'🔥', name:'novablaze',  slides:[{anim:'confetti',caption:'WE HIT 5M 🎉🎉🎉'},{anim:'galaxy',caption:'To infinity and beyond 🚀'}], isMine:false, seen:false, streak:12 },
  { userId:4,  emoji:'⚡', name:'zarapulse',  slides:[{anim:'lightning',caption:'Charged up ⚡'},{anim:'neon',caption:'City at midnight 🌃'}], isMine:false, seen:true,  streak:33 },
  { userId:2,  emoji:'🌊', name:'kaiocean',   slides:[{anim:'ocean',caption:'Peace mode activated 🌊'}], isMine:false, seen:true, streak:8  },
  { userId:5,  emoji:'👻', name:'rexphantom', slides:[{anim:'matrix',caption:'We are in the simulation 💀'},{anim:'plasma',caption:'This is not real'}], isMine:false, seen:false, streak:22 },
  { userId:6,  emoji:'🪐', name:'miacosmos',  slides:[{anim:'galaxy',caption:'3am sky gazing 🌌'}], isMine:false, seen:true, streak:5  },
  { userId:7,  emoji:'🌩', name:'ashthunder', slides:[{anim:'lightning',caption:'Thunder only happens when it\'s raining 🌩'}], isMine:false, seen:false, streak:91 },
];

const CONVERSATIONS = [
  { id:1, name:'Luna Starr',    av:'🌙', online:true,  unread:2,  streak:47, lastMsg:'omg did you see my story?? 🔥',     time:'2m',  isGroup:false, messages:[
    {text:'hey!! missed you!!',         sent:false, time:'Yesterday 8:00 PM', read:true},
    {text:'missed you too omg 😭',       sent:true,  time:'Yesterday 8:02 PM', read:true},
    {text:'did you see the new track',   sent:false, time:'Yesterday 8:10 PM', read:true},
    {text:'yesss it went CRAZY',         sent:true,  time:'Yesterday 8:11 PM', read:true},
    {voice:true, duration:'0:14',        sent:false, time:'Yesterday 9:00 PM', read:true},
    {text:'omg did you see my story?? 🔥', sent:false, time:'2m ago', read:false},
  ]},
  { id:2, name:'Nova Blaze 🔥', av:'🔥', online:true,  unread:0,  streak:12, lastMsg:'seen',                                 time:'5m',  isGroup:false, messages:[
    {text:'bro the energy at 5M was insane',  sent:false, time:'Today 1:00 PM', read:true},
    {text:'I literally cried ngl',            sent:true,  time:'Today 1:01 PM', read:true},
    {text:'same 😭😭',                          sent:false, time:'Today 1:01 PM', read:true},
    {voice:true, duration:'0:32',             sent:true,  time:'Today 1:05 PM', read:true},
    {text:'You: [seen]',                      sent:false, time:'5m ago', read:true, isSystem:true},
  ]},
  { id:3, name:'VYBE Creators 🔥', av:'🎭', online:false, unread:5, streak:0, lastMsg:'ashthunder: dropping new content tmrw 👀', time:'12m', isGroup:true, members:128, messages:[
    {text:'welcome to the creators hub!',         sent:false, sender:'miacosmos',  time:'Yesterday', read:true},
    {text:'excited to be here!! 🙌',              sent:false, sender:'zarapulse',  time:'Yesterday', read:true},
    {text:'same!! this community is 🔥',           sent:true,  time:'Yesterday',   read:true},
    {text:'new collab dropping soon 👀',           sent:false, sender:'lunastarr', time:'1h ago',    read:true},
    {text:'dropping new content tmrw 👀',          sent:false, sender:'ashthunder',time:'12m ago',   read:false},
  ]},
  { id:4, name:'Zara Pulse ⚡',  av:'⚡', online:false, unread:1, streak:33, lastMsg:'you free this weekend?',               time:'1h',  isGroup:false, messages:[
    {text:'hey! loved your last post',            sent:false, time:'Monday', read:true},
    {text:'thank you so much!! 💜',               sent:true,  time:'Monday', read:true},
    {text:'collab??',                             sent:false, time:'Tuesday', read:true},
    {text:'1000% yes omg',                        sent:true,  time:'Tuesday', read:true},
    {text:'you free this weekend?',               sent:false, time:'1h ago', read:false},
  ]},
  { id:5, name:'Kai Ocean 🌊',   av:'🌊', online:true,  unread:0,  streak:8,  lastMsg:'peace ✌️',                          time:'3h',  isGroup:false, messages:[
    {text:'watching the waves rn',    sent:false, time:'Today 10:00 AM', read:true},
    {text:'living my best life',      sent:false, time:'Today 10:01 AM', read:true},
    {text:'come join me 🌊',           sent:false, time:'Today 10:02 AM', read:true},
    {text:'peace ✌️',                  sent:true,  time:'Today 10:05 AM', read:true},
  ]},
  { id:6, name:'night owls 🌙',   av:'🌙', online:false, unread:3, streak:0, lastMsg:'rexphantom: who else is up at 4am???', time:'4h', isGroup:true, members:2841, messages:[
    {text:'4am crew rise up',                     sent:false, sender:'rexphantom', time:'4h ago', read:false},
    {text:'present 🙋',                            sent:false, sender:'zarapulse', time:'4h ago', read:false},
    {text:'who else is up at 4am???',             sent:false, sender:'rexphantom', time:'4h ago', read:false},
  ]},
  { id:10, name:'🤖 VYBE AI / WhatsApp', av:'🤖', online:true, unread:1, streak:99, lastMsg:'How can I vibe with you today?', time:'now', isGroup:false, messages:[
    {text:'Welcome! I am your unified AI assistant. Try typing @bot or just chatting with me here!', sent:false, time:'now', read:true}
  ]},
];

const TWEETS = [
  { id:'t1', userId:1, text:'if you\'re not scared of your own potential you\'re not thinking big enough 🔥 #growth #mindset', time:'2h', likes:'12.4K', retweets:'3.2K', replies:'892', bookmarks:'4.1K' },
  { id:'t2', userId:3, text:'POV: you just hit 5 million followers and you still feel like the same person making content in their bedroom at midnight\n\nstay humble. stay hungry. 🙏', time:'5h', likes:'48.7K', retweets:'11.2K', replies:'2.3K', bookmarks:'8.9K' },
  { id:'t3', userId:5, text:'breaking: scientists confirm that the universe is, in fact, a simulation. @rexphantom was right all along 👻💀', time:'1h', likes:'34.1K', retweets:'22.8K', replies:'5.6K', bookmarks:'3.2K' },
  { id:'t4', userId:7, text:'the way some songs just hit different at 3am in the rain 🌩 no further notes', time:'3h', likes:'29.3K', retweets:'8.1K', replies:'1.2K', bookmarks:'6.5K' },
];

const POLLS = [
  { id:'p1', userId:1, question:'What type of content do you want MORE of from me? 🎯', options:[{text:'Behind the scenes 🎥',pct:41},{text:'Music production 🎵',pct:33},{text:'Daily vlogs 📱',pct:14},{text:'Collabs ✨',pct:12}], votes:'84.2K', ends:'12h left', time:'4h' },
  { id:'p2', userId:3, question:'How do you feel about social media right now? (be honest)', options:[{text:'Love it 💜',pct:28},{text:'It\'s complicated 😅',pct:44},{text:'Need a break 😮‍💨',pct:20},{text:'Already deleted 💀',pct:8}], votes:'211.3K', ends:'2d left', time:'1d' },
];

const GROUPS = [
  { id:1, name:'VYBE Creators Hub',  emoji:'🎭', members:'128K', bg:'var(--grad)',   tags:['#creators','#collabs','#tips'],   joined:false },
  { id:2, name:'Night Owls 🌙',      emoji:'🌙', members:'2.8M', bg:'linear-gradient(135deg,#0a0a2a,#1a0a4a)', tags:['#latenight','#vibes','#aesthetic'], joined:true  },
  { id:3, name:'Music Producers',    emoji:'🎵', members:'456K', bg:'var(--grad2)',  tags:['#music','#beats','#studio'],     joined:false },
  { id:4, name:'Space Explorers 🚀', emoji:'🚀', members:'1.2M', bg:'linear-gradient(135deg,#020020,#120060)', tags:['#space','#science','#deep'],    joined:true  },
  { id:5, name:'City Aesthetics 🌃', emoji:'🌃', members:'892K', bg:'linear-gradient(135deg,#0a0010,#200030)', tags:['#city','#night','#photography'], joined:false },
];

const EVENTS = [
  { id:1, emoji:'🎵', title:'VYBE Music Festival 2026', date:'SAT, APR 18', location:'📍 Los Angeles, CA', attending:8420,  anim:'fire',    going:false, avatars:['🌙','🔥','⚡','🌊'] },
  { id:2, emoji:'🚀', title:'Creator Summit 2026',      date:'FRI, MAY 2',  location:'📍 New York, NY',     attending:3200,  anim:'galaxy',  going:true,  avatars:['👻','🪐','🌩','💚'] },
  { id:3, emoji:'🌃', title:'Night City Rooftop Party', date:'SAT, APR 12', location:'📍 Miami, FL',         attending:650,   anim:'neon',    going:false, avatars:['🌙','🔥','⚡'] },
  { id:4, emoji:'🎭', title:'VYBE Collab Showcase',     date:'WED, APR 23', location:'🌐 Virtual / Online', attending:24100, anim:'aurora',  going:false, avatars:['🌊','💚','🪐','⚡','🔥'] },
];

const MARKET_ITEMS = [
  { id:1, title:'Limited Edition VYBE Hoodie', price:'$89',  emoji:'👕', seller:'lunastarr',  anim:'fire',      cat:'Fashion',     saved:false },
  { id:2, title:'Pro Beat Pack — 50 Tracks',   price:'$29',  emoji:'🎵', seller:'novablaze',  anim:'confetti',  cat:'Music',       saved:false },
  { id:3, title:'Aesthetic Desk Setup Kit',     price:'$245', emoji:'💻', seller:'zarapulse',  anim:'neon',      cat:'Tech',        saved:true  },
  { id:4, title:'Galaxy Poster Print (A3)',     price:'$15',  emoji:'🌌', seller:'miacosmos',  anim:'galaxy',    cat:'Art',         saved:false },
  { id:5, title:'Night Sky Photography Course', price:'$49',  emoji:'📸', seller:'ashthunder', anim:'aurora',    cat:'Education',   saved:false },
  { id:6, title:'Vintage Vinyl Collection x10', price:'$120', emoji:'💿', seller:'kaiocean',   anim:'ocean',     cat:'Music',       saved:false },
];

// ══ STORIES ═════════════════════════════

let storyState = { userIdx:0, slideIdx:0, timer:null, raf:null };

function renderStoriesBar(){
  const bar = document.getElementById('stories-bar');
  bar.innerHTML = STORIES.map((s,i)=>`
    <div class="story-item" onclick="openStory(${i})">
      <div class="story-ring ${s.seen?'seen':''} ${s.isMine?'my-story':''}">
        <div class="story-inner ${s.isMine?'story-add-ring':''}">
          ${s.isMine ? '<i class="fas fa-plus" style="color:var(--pink);font-size:20px"></i>' : s.emoji}
        </div>
        ${s.isMine?'':(!s.seen?`<div class="story-online-dot" style="background:${s.streak>30?'gold':'var(--green)'}"></div>`:'')}
      </div>
      <span class="story-name">${s.isMine?'Your Story':s.name.replace(/\w+/,(w)=>w)}</span>
    </div>`).join('');
}

function openStory(userIdx){
  if(STORIES[userIdx].isMine){ showToast('📸 Add to your story'); return; }
  storyState.userIdx=userIdx; storyState.slideIdx=0;
  const sv=document.getElementById('story-viewer');
  sv.classList.remove('hidden');
  renderStorySlide();
  startStoryTimer();
}

function renderStorySlide(){
  const story=STORIES[storyState.userIdx];
  const slide=story.slides[storyState.slideIdx];
  document.getElementById('story-av').textContent=story.emoji;
  document.getElementById('story-uname').textContent='@'+story.name;
  document.getElementById('story-time').textContent=story.isMine?'now':`${Math.floor(Math.random()*8)+1}h ago`;
  document.getElementById('story-caption').textContent=slide.caption;
  // Render progress bars
  const bars=story.slides.map((s,i)=>`
    <div class="story-prog-bar"><div class="story-prog-fill" id="spf-${i}" style="width:${i<storyState.slideIdx?'100%':i===storyState.slideIdx?'0%':'0%'}"></div></div>`).join('');
  document.getElementById('story-progress-bars').innerHTML=bars;
  // Canvas
  const c=document.getElementById('story-canvas');
  c.width=innerWidth; c.height=innerHeight;
  if(storyState.raf) cancelAnimationFrame(storyState.raf);
  storyState.raf=animations[slide.anim]?.(c);
  // Mark seen
  STORIES[storyState.userIdx].seen=true;
}

function startStoryTimer(){
  clearInterval(storyState.timer);
  const fill=document.getElementById(`spf-${storyState.slideIdx}`);
  let pct=0;
  storyState.timer=setInterval(()=>{
    pct+=0.5; if(fill) fill.style.width=pct+'%';
    if(pct>=100){ nextStorySlide(); }
  },30);
}

function nextStorySlide(){
  clearInterval(storyState.timer);
  const story=STORIES[storyState.userIdx];
  if(storyState.slideIdx<story.slides.length-1){
    storyState.slideIdx++; renderStorySlide(); startStoryTimer();
  } else {
    // next user
    if(storyState.userIdx<STORIES.length-1){
      storyState.userIdx++; storyState.slideIdx=0; renderStorySlide(); startStoryTimer();
    } else closeStory();
  }
}

function prevStorySlide(){
  clearInterval(storyState.timer);
  if(storyState.slideIdx>0){ storyState.slideIdx--; }
  else if(storyState.userIdx>0){ storyState.userIdx--; storyState.slideIdx=STORIES[storyState.userIdx].slides.length-1; }
  renderStorySlide(); startStoryTimer();
}

function closeStory(){
  document.getElementById('story-viewer').classList.add('hidden');
  clearInterval(storyState.timer);
  if(storyState.raf) cancelAnimationFrame(storyState.raf);
}

// ══ MIXED FEED ══════════════════════════

const MIXED_TWEET_IDX  = [1, 4]; // inject after these post indices (0-based)
const MIXED_POLL_IDX   = [2, 7]; // inject poll after these
const MIXED_TWEET_DATA = [...TWEETS];
const MIXED_POLL_DATA  = [...POLLS];
let tweetInsertCount=0, pollInsertCount=0;

function renderMixedItems(){
  // Insert tweet cards between video posts
  const feedWrap=document.getElementById('feed-wrap');
  const cards=[...feedWrap.children];
  MIXED_TWEET_IDX.forEach((afterIdx,i)=>{
    const tweet=TWEETS[i%TWEETS.length];
    const user=USERS.find(u=>u.id===tweet.userId);
    const el=createTweetEl(tweet,user);
    const ref=cards[afterIdx+1]||null;
    feedWrap.insertBefore(el,ref);
  });
  MIXED_POLL_IDX.forEach((afterIdx,i)=>{
    const poll=POLLS[i%POLLS.length];
    const user=USERS.find(u=>u.id===poll.userId);
    const el=createPollEl(poll,user);
    const refIdx=afterIdx+MIXED_TWEET_IDX.filter(x=>x<=afterIdx).length+1;
    const ref=feedWrap.children[refIdx]||null;
    feedWrap.insertBefore(el,ref);
  });
}

function createTweetEl(tweet,user){
  const div=document.createElement('div');
  div.className='tweet-card';
  div.innerHTML=`
    <div class="tweet-av">${user.emoji}</div>
    <div class="tweet-body">
      <div class="tweet-header">
        <span class="tweet-name">${user.name}</span>
        ${user.verified?'<i class="fas fa-circle-check" style="color:var(--cyan);font-size:12px"></i>':''}
        <span class="tweet-handle">@${user.handle}</span>
        <span class="tweet-dot">·</span>
        <span class="tweet-time">${tweet.time}</span>
      </div>
      <div class="tweet-text">${tweet.text.replace(/#\w+/g,'<span class="tweet-tag">$&</span>').replace(/\n/g,'<br>')}</div>
      <div class="tweet-actions">
        <button class="tweet-action-btn" onclick="tweetAct(this,'reply')"><i class="fas fa-comment"></i> ${tweet.replies}</button>
        <button class="tweet-action-btn" onclick="tweetAct(this,'rt')"><i class="fas fa-retweet"></i> ${tweet.retweets}</button>
        <button class="tweet-action-btn" onclick="tweetAct(this,'like')"><i class="fas fa-heart"></i> ${tweet.likes}</button>
        <button class="tweet-action-btn" onclick="tweetAct(this,'bk')"><i class="fas fa-bookmark"></i> ${tweet.bookmarks}</button>
        <button class="tweet-action-btn" onclick="showToast('🔗 Copied!')"><i class="fas fa-share"></i></button>
      </div>
    </div>`;
  return div;
}

function tweetAct(btn,type){
  if(type==='like'){ btn.classList.toggle('liked'); }
  if(type==='rt'){   btn.classList.toggle('retweeted'); showToast(btn.classList.contains('retweeted')?'🔄 Reposted!':'Unreposted'); }
  if(type==='reply'){ showToast('💬 Reply…'); }
  if(type==='bk'){   btn.classList.toggle('liked'); showToast('🔖 Bookmarked!'); }
}

function createPollEl(poll,user){
  const div=document.createElement('div');
  div.className='poll-card';
  const maxPct=Math.max(...poll.options.map(o=>o.pct));
  div.innerHTML=`
    <div class="poll-header">
      <div class="poll-av">${user.emoji}</div>
      <div class="poll-meta"><div class="poll-name">@${user.handle}</div><div class="poll-time">${poll.time}</div></div>
    </div>
    <div class="poll-question">${poll.question}</div>
    <div class="poll-options" id="poll-${poll.id}-opts">
      ${poll.options.map((o,i)=>`
        <div class="poll-option ${o.pct===maxPct?'winner':''}" onclick="votePoll('${poll.id}',${i})">
          <div class="poll-option-fill" style="width:0%"></div>
          <div class="poll-option-text"><span>${o.text}</span><span class="poll-pct" style="opacity:0">${o.pct}%</span></div>
        </div>`).join('')}
    </div>
    <div class="poll-footer"><span>🗳 ${poll.votes} votes</span><span>⏰ ${poll.ends}</span></div>`;
  return div;
}

function votePoll(pollId,optIdx){
  const opts=document.querySelectorAll(`#poll-${pollId}-opts .poll-option`);
  opts.forEach((el,i)=>{
    const poll=POLLS.find(p=>p.id===pollId);
    const pct=poll.options[i].pct;
    el.classList.add('voted');
    el.querySelector('.poll-option-fill').style.width=pct+'%';
    el.querySelector('.poll-pct').style.opacity='1';
  });
  showToast('🗳 Vote cast!');
}

// ══ MESSAGES ════════════════════════════

let activeConvId=null;
let typingTimeout=null;

function renderMessages(){
  renderConversationList(CONVERSATIONS);
}

function renderConversationList(convs){
  const list=document.getElementById('conversations-list');
  list.innerHTML=convs.map(c=>`
    <div class="conv-item" onclick="openThread(${c.id})">
      <div class="conv-av-wrap">
        <div class="conv-av ${c.isGroup?'group-av':''}">${c.av}</div>
        ${c.online?'<div class="conv-online"></div>':''}
        ${c.streak>0?`<div class="conv-streak">${c.streak>30?'🔥':'⚡'}</div>`:''}
      </div>
      <div class="conv-body">
        <div class="conv-name-row">
          <span class="conv-name">${c.name}${c.isGroup?` <span style="font-size:10px;color:var(--txt3)">${c.members.toLocaleString()} members</span>`:''}</span>
          <span class="conv-time">${c.time}</span>
        </div>
        <div class="conv-preview">${c.lastMsg}</div>
      </div>
      ${c.unread>0?`<div class="conv-unread-count">${c.unread}</div>`:''}
    </div>`).join('');
}

function filterConversations(q){
  const filtered=q?CONVERSATIONS.filter(c=>c.name.toLowerCase().includes(q.toLowerCase())):CONVERSATIONS;
  renderConversationList(filtered);
}

function msgTab(el,type){
  document.querySelectorAll('.msg-tab').forEach(t=>t.classList.remove('active')); el.classList.add('active');
  const filtered=type==='unread'?CONVERSATIONS.filter(c=>c.unread>0):type==='groups'?CONVERSATIONS.filter(c=>c.isGroup):CONVERSATIONS;
  renderConversationList(filtered);
}

function openThread(convId){
  activeConvId=convId;
  const conv=CONVERSATIONS.find(c=>c.id===convId);
  const isDesktop = window.innerWidth > 768;

  // Sync Mobile UI
  document.getElementById('thread-av').textContent=conv.av;
  document.getElementById('thread-name').textContent=conv.name;
  document.getElementById('thread-status').textContent=conv.online?'🟢 Online now':(conv.isGroup?`${conv.members?.toLocaleString()} members`:'Last seen recently');

  // Sync Desktop UI
  const dAv = document.getElementById('d-thread-av');
  const dName = document.getElementById('d-thread-name');
  const dStatus = document.getElementById('d-thread-status');
  if(dAv) dAv.textContent = conv.av;
  if(dName) dName.textContent = conv.name;
  if(dStatus) dStatus.textContent = conv.online?'🟢 Online now':(conv.isGroup?`${conv.members?.toLocaleString()} members`:'Last seen recently');

  // Desktop View Management
  const placeholder = document.getElementById('msg-chat-placeholder');
  const target = document.getElementById('desktop-thread-target');
  if(placeholder) placeholder.classList.add('hidden');
  if(target) target.classList.remove('hidden');

  renderThreadMessages(conv);
  
  if(!isDesktop) {
    document.getElementById('page-thread').classList.remove('hidden');
  }

  // Simulate typing after 2s
  setTimeout(()=>{
    if(!conv.isGroup) startTypingIndicator(conv);
  },2000);

  // Mark unread as read
  conv.unread=0;
  const badge = document.getElementById('msg-badge');
  if(badge) badge.textContent=CONVERSATIONS.reduce((a,c)=>a+c.unread,0)||'';
}

function closeThread(){
  document.getElementById('page-thread').classList.add('hidden');
  clearTimeout(typingTimeout);
  const tm=document.getElementById('thread-messages');
  const typing=tm.querySelector('.typing-bubble');
  if(typing) typing.remove();
}

function renderMarketplace(){
  const body=document.getElementById('vybe-studio-body');
  if(!body) return;
  body.innerHTML=`
    <div class="market-header">
      <h3>Vybe Studio</h3>
      <p>Studio tools + monetization for creators.</p>
    </div>
    <div class="studio-grid">
      <div class="studio-card">
        <h4>Creator Studio</h4>
        <ul>
          <li>Post scheduler</li>
          <li>Analytics dashboard</li>
          <li>Trend alerts</li>
          <li>Collab manager</li>
        </ul>
      </div>
      <div class="studio-card">
        <h4>Monetization</h4>
        <ul>
          <li>Tips & gifts from followers</li>
          <li>Paid Stories</li>
          <li>Subscriber-only content</li>
          <li>Sponsorship marketplace</li>
        </ul>
      </div>
      <div class="studio-card">
        <h4>Asset Library</h4>
        <ul>
          <li>Royalty-free music</li>
          <li>Custom branding kits</li>
          <li>Profile merchandise templates</li>
          <li>Video effects pack</li>
        </ul>
      </div>
      <div class="studio-card">
        <h4>Performance Boost</h4>
        <ul>
          <li>Best publishing times</li>
          <li>Engagement predictions</li>
          <li>Ad revenue estimator</li>
          <li>Audience insights</li>
        </ul>
      </div>
    </div>
    <button class="btn btn-primary" onclick="showToast('Vybe Studio features are ready!')">Get Started</button>
  `;
}

function renderSettings(){
  const body=document.getElementById('settings-body');
  if(!body) return;
  body.innerHTML=`
    <div class="settings-header">
      <h3>Settings</h3>
      <p>Control your Vybe experience.</p>
    </div>
    <div class="settings-section">
      <h4>Account</h4>
      <button class="btn" onclick="showToast('Edit profile')">Edit Profile</button>
      <button class="btn" onclick="showToast('Change password')">Change Password</button>
      <button class="btn" onclick="showToast('Privacy controls')">Privacy Controls</button>
    </div>
    <div class="settings-section">
      <h4>Notifications</h4>
      <button class="btn" onclick="showToast('Notification preferences')">Notification Preferences</button>
      <button class="btn" onclick="showToast('Manage alerts')">Manage Alerts</button>
      <button class="btn" onclick="showToast('Do Not Disturb mode')">Do Not Disturb</button>
    </div>
    <div class="settings-section">
      <h4>Security</h4>
      <button class="btn" onclick="showToast('Two-factor auth')">Two-Factor Authentication</button>
      <button class="btn" onclick="showToast('Connected apps')">Connected Apps</button>
      <button class="btn" onclick="showToast('Session manager')">Session Manager</button>
    </div>
    <div class="settings-section">
      <h4>App</h4>
      <button class="btn" onclick="showToast('Theme settings')">Theme & Appearance</button>
      <button class="btn" onclick="showToast('Data usage')">Data Usage</button>
      <button class="btn" onclick="showToast('Language')">Language</button>
      <button class="btn" onclick="showToast('Help center')">Help Center</button>
    </div>
  `;
}


function renderThreadMessages(conv){
  const lists = [document.getElementById('thread-messages'), document.getElementById('d-thread-messages')];
  
  lists.forEach(tm => {
    if(!tm) return;
    let lastDate='';
    tm.innerHTML=conv.messages.map(m=>{
      let html='';
      if(m.isSystem) return `<div class="date-divider" style="color:var(--txt3);opacity:0.5">${m.text}</div>`;
      const dateStr=m.time.split(' ')[0]||m.time;
      if(dateStr!==lastDate){ html+=`<div class="date-divider">${m.time.includes('ago')?'Today':dateStr}</div>`; lastDate=dateStr; }
      if(m.voice){
        const bars=Array.from({length:12},(_,i)=>`<div class="voice-bar" style="animation-delay:${i*0.06}s;height:${4+Math.random()*16}px"></div>`).join('');
        html+=`<div class="msg-bubble ${m.sent?'sent':'recv'} voice"><i class="fas fa-${m.sent?'microphone':'play'}"></i><div class="voice-waveform">${bars}</div><span>${m.duration}</span></div>`;
      } else {
        html+=`<div class="msg-bubble ${m.sent?'sent':'recv'}">${m.text}<div class="msg-meta ${m.sent?'':'recv-meta'}">${m.sent?`${m.time} ${m.read?'✓✓':'✓'}`:`${m.time}`}</div></div>`;
      }
      if(m.sender) html=`<div style="font-size:10px;color:var(--cyan);padding:0 4px 2px;font-weight:700">@${m.sender}</div>`+html;
      return html;
    }).join('');
    tm.scrollTop=tm.scrollHeight;
  });
}

function startTypingIndicator(conv){
  const lists = [document.getElementById('thread-messages'), document.getElementById('d-thread-messages')];
  const bubbles = [];

  lists.forEach(tm => {
    if(!tm) return;
    const bubble=document.createElement('div');
    bubble.className='typing-bubble';
    bubble.innerHTML='<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    tm.appendChild(bubble);
    tm.scrollTop=tm.scrollHeight;
    bubbles.push(bubble);
  });

  typingTimeout=setTimeout(()=>{
    bubbles.forEach(b => b.remove());
    const responses=[
      'did you see my latest post? 👀',
      'thinking of going live tonight! join me?',
      'we NEED to collab omg',
      '🔥🔥🔥',
      'the vibes are immaculate rn ngl',
    ];
    const resp=responses[Math.floor(Math.random()*responses.length)];
    conv.messages.push({text:resp,sent:false,time:'just now',read:false});
    const newBubble=document.createElement('div');
    newBubble.className='msg-bubble recv';
    newBubble.innerHTML=resp+`<div class="msg-meta recv-meta">just now</div>`;
    newBubble.style.animation='msgPop 0.3s var(--ease)';
    tm.appendChild(newBubble);
    tm.scrollTop=tm.scrollHeight;
  },2400);
}

function sendThreadMsg(){
  const mInp=document.getElementById('thread-input');
  const dInp=document.getElementById('d-thread-input');
  const txt=(mInp?.value || dInp?.value || '').trim();
  if(!txt) return;

  const conv=CONVERSATIONS.find(c=>c.id===activeConvId);
  conv.messages.push({text:txt,sent:true,time:'just now',read:false});
  renderThreadMessages(conv);
  if(mInp) mInp.value='';
  if(dInp) dInp.value='';

  // Real-time interception & Socket sync
  if(socket) {
    socket.emit('message', { text: txt });
    if(txt.toLowerCase().includes('@bot')) {
      // Bot logic is handled server-side via Socket.io
    }
  }

  // Handle WhatsApp style AI endpoint directly if it's the AI conversation
  if(conv.id === 10) {
    fetch('http://localhost:3000/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: txt })
    }).then(r=>r.json()).then(data=>{
      conv.messages.push({text:data.reply, sent:false, time:'just now', read:false});
      renderThreadMessages(conv);
    }).catch(e=>console.error("AI Fetch Error:", e));
  } else {
    // Regular simulated reply for other threads
    setTimeout(()=>startTypingIndicator(conv),1500);
  }
}

// ══ GROUPS ══════════════════════════════

function renderGroups(){
  document.getElementById('groups-body').innerHTML=`
    <div class="group-featured">
      <h3>Your Communities 🔥</h3>
      <p>Connect, share, and grow with creators worldwide</p>
      <button class="group-featured-btn" onclick="showToast('🔍 Browse all communities')">Browse All</button>
    </div>
    ${GROUPS.map(g=>`
      <div class="group-card">
        <div class="group-icon" style="background:${g.bg}">${g.emoji}</div>
        <div class="group-info">
          <div class="group-name">${g.name}</div>
          <div class="group-members"><i class="fas fa-users" style="font-size:10px"></i> ${g.members} members</div>
          <div class="group-tags">${g.tags.map(t=>`<span class="group-tag">${t}</span>`).join('')}</div>
        </div>
        <button class="group-join-btn ${g.joined?'joined':'join'}" onclick="toggleGroup(${g.id},this)">
          ${g.joined?'✓ Joined':'Join'}
        </button>
      </div>`).join('')}`;
}

function toggleGroup(id,btn){
  const g=GROUPS.find(g=>g.id===id);
  g.joined=!g.joined;
  btn.textContent=g.joined?'✓ Joined':'Join';
  btn.className='group-join-btn '+(g.joined?'joined':'join');
  showToast(g.joined?`✅ Joined ${g.name}!`:'Left group');
}

// ══ EVENTS ══════════════════════════════

function renderEvents(){
  document.getElementById('events-body').innerHTML=EVENTS.map(e=>`
    <div class="event-card">
      <div class="event-banner">
        <canvas id="event-canvas-${e.id}"></canvas>
        <div class="event-banner-emoji">${e.emoji}</div>
      </div>
      <div class="event-info">
        <div class="event-date-badge"><i class="fas fa-calendar"></i> ${e.date}</div>
        <div class="event-title">${e.title}</div>
        <div class="event-location">${e.location}</div>
        <div class="event-footer">
          <div class="event-attending">
            <div class="event-avatars">${e.avatars.map(a=>`<div class="event-av">${a}</div>`).join('')}</div>
            +${(e.attending-e.avatars.length).toLocaleString()} going
          </div>
          <button class="event-rsvp-btn ${e.going?'rsvp':'going'}" onclick="toggleEvent(${e.id},this)">
            ${e.going?'✓ Going':'RSVP'}
          </button>
        </div>
      </div>
    </div>`).join('');

  setTimeout(()=>{
    EVENTS.forEach(e=>{
      const c=document.getElementById(`event-canvas-${e.id}`);
      if(c){ c.width=c.offsetWidth; c.height=c.offsetHeight; animations[e.anim]?.(c); }
    });
  },80);
}

function toggleEvent(id,btn){
  const e=EVENTS.find(e=>e.id===id);
  e.going=!e.going;
  btn.textContent=e.going?'✓ Going':'RSVP';
  btn.className='event-rsvp-btn '+(e.going?'rsvp':'going');
  showToast(e.going?`🎉 You're going to ${e.title}!`:'RSVP removed');
}

// ══ MARKETPLACE ═════════════════════════

function renderMarketplace(){
  const body=document.getElementById('market-body');
  const cats=['All','Fashion','Music','Tech','Art','Education'];
  body.innerHTML=`
    <div style="padding:12px 12px 0">
      <div class="market-cats">${cats.map((c,i)=>`<button class="market-cat ${i===0?'active':''}" onclick="filterMarket(this,'${c}')">${c}</button>`).join('')}</div>
    </div>
    <div class="market-grid" id="market-grid">
      ${MARKET_ITEMS.map(m=>`
        <div class="market-card" onclick="showToast('🛒 Viewing: ${m.title}')">
          <div class="market-img" style="position:relative">
            <canvas id="mktc-${m.id}"></canvas>
            <div class="market-img-emoji">${m.emoji}</div>
            <button class="market-save-btn ${m.saved?'saved':''}" onclick="event.stopPropagation();toggleSave(${m.id},this)"><i class="fas fa-heart"></i></button>
          </div>
          <div class="market-details">
            <div class="market-price">${m.price}</div>
            <div class="market-title">${m.title}</div>
            <div class="market-seller"><i class="fas fa-user" style="font-size:9px"></i> @${m.seller}</div>
          </div>
        </div>`).join('')}
    </div>`;

  setTimeout(()=>{
    MARKET_ITEMS.forEach(m=>{
      const c=document.getElementById(`mktc-${m.id}`);
      if(c){ c.width=c.offsetWidth||140; c.height=140; animations[m.anim]?.(c); }
    });
  },80);
}

function filterMarket(btn,cat){
  document.querySelectorAll('.market-cat').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const filtered=cat==='All'?MARKET_ITEMS:MARKET_ITEMS.filter(m=>m.cat===cat);
  document.getElementById('market-grid').innerHTML=filtered.map(m=>`
    <div class="market-card" onclick="showToast('🛒 Viewing: ${m.title}')">
      <div class="market-img"><div class="market-img-emoji">${m.emoji}</div>
      <button class="market-save-btn ${m.saved?'saved':''}" onclick="event.stopPropagation();toggleSave(${m.id},this)"><i class="fas fa-heart"></i></button></div>
      <div class="market-details"><div class="market-price">${m.price}</div><div class="market-title">${m.title}</div><div class="market-seller"><i class="fas fa-user" style="font-size:9px"></i> @${m.seller}</div></div>
    </div>`).join('');
}

function toggleSave(id,btn){
  const m=MARKET_ITEMS.find(m=>m.id===id);
  m.saved=!m.saved;
  btn.classList.toggle('saved',m.saved);
  showToast(m.saved?'❤️ Saved!':'Removed from saved');
}

// ══ ENHANCED DISCOVER ═══════════════════

function renderDiscoverEnhanced(){
  const body=document.getElementById('discover-body');
  body.innerHTML=`
    <div class="disc-section">
      <div class="quick-access-row">
        <button class="quick-access-btn" onclick="openSubPage('groups')"><i class="fas fa-users"></i>Groups</button>
        <button class="quick-access-btn" onclick="openSubPage('events')"><i class="fas fa-calendar-star"></i>Events</button>
        <button class="quick-access-btn" onclick="openSubPage('market')"><i class="fas fa-store"></i>Market</button>
        <button class="quick-access-btn" onclick="goPage('inbox')"><i class="fas fa-bell"></i>Alerts</button>
      </div>
    </div>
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
          <div class="trending-info"><div class="trending-name">${s.name}</div><div class="trending-plays">${s.artist} · ${s.plays} plays</div></div>
          <div class="trending-icon"><i class="fas fa-play-circle"></i></div>
        </div>`).join('')}
      </div>
    </div>`;
}

function openSubPage(page){
  if(page==='groups'){ renderGroups(); }
  if(page==='events'){ renderEvents(); }
  if(page==='market'){ renderMarketplace(); }
  document.querySelectorAll('.page-overlay').forEach(o=>o.classList.add('hidden'));
  document.getElementById('page-'+page).classList.remove('hidden');
}

// ══ OVERRIDE goPage ══════════════════════

const _origGoPage = goPage;
function goPage(page){
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const navEl = document.getElementById('nav-'+page);
  if(navEl) navEl.classList.add('active');
  if(page==='home'){ closePage(); return; }
  document.querySelectorAll('.page-overlay').forEach(o=>o.classList.add('hidden'));
  const overlay=document.getElementById('page-'+page);
  if(overlay) overlay.classList.remove('hidden');
  state.currentPage=page;
  // Render on open
  if(page==='messages') renderMessages();
  if(page==='discover') renderDiscoverEnhanced();
  if(page==='groups')   renderGroups();
  if(page==='events')   renderEvents();
  if(page==='market')   renderMarketplace();
  if(page==='inbox')    renderInbox();
}

// ══ BOOT ══════════════════════════════════

// Patch enterApp to also render stories + mixed feed
const _origEnterApp = enterApp;
function enterApp(){
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('main-app').classList.remove('hidden');
  renderStoriesBar();
  renderFeed();
  // Inject tweets+polls after feed renders
  setTimeout(()=>renderMixedItems(), 100);
  renderDiscoverEnhanced();
  renderInbox();
  renderProfile();
  renderCreate();
  renderMessages();
  renderGroups();
  renderEvents();
  renderMarketplace();
}
