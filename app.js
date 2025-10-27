// Data lists
const quotes_list = [
  "Even the moon rests sometimes, so it can shine again.",
  "You don't have to do anything right now. Just breathe.",
  "Hold my heart — I'll hold yours through this.",
  "A little rest is a very brave thing to choose.",
  "You matter. I hope you remember that — always.",
  "Small breaths. One at a time. I'm with you."
];

const hug_messages = [
  "If I were there, I'd wrap you up like a warm blanket and never let go.",
  "You're allowed to rest, my love. The world can wait.",
  "Here’s one digital kiss 💋 (real ones will follow soon).",
  "You’re my favorite person to care for, even from miles away.",
  "If warmth had a name, it’d be you.",
  "I wish I could press 'pause' on your tiredness. For now — this hug.",
  "If I could, I’d pull the stars a little closer—just so they could watch over you tonight.",
  "Consider this message a soft place to land. You don’t have to be strong right now.",
  "Imagine my arms around you, and every heartbeat whispering: you’re safe.",
  "If comfort had a shape, it’d be this moment—just you, wrapped in calm.",
  "I’d tuck you in with every word if I could. Rest easy, my favorite human.",
  "Pretend this text is a gentle forehead kiss. No rush, no noise—just peace.",
  "Right now, you deserve to melt into softness. Let the world wait outside.",
  "If I could send warmth through the screen, you’d be glowing already.",
  "You don’t have to do anything but exist. That’s more than enough for me.",
  "I’m sending invisible arms, strong enough to hold all your tiredness.",
  "If hugs had wings, one would be landing on you right now.",
  "The world spins slower when I think of you—maybe that’s what calm feels like.",
  "Here’s a virtual blanket woven from care, patience, and love.",
  "Close your eyes. That weight you feel? Let me carry a little of it for you.",
  "You’re wrapped in more love than you realize—mine just happens to travel by text."
];

// Separate kiss messages (distinct from hug messages)
const kiss_messages = [
  "A soft kiss for my princess — one more for good measure 💋",
  "Close your eyes — gentle forehead kiss incoming.",
  "I’m sending you a trail of kisses till one lands on your smile.",
  "Kisses first, explanations later. You deserve sweetness.",
  "If kisses were stars, I’d fill your night sky.",
  "If I could, I'd leave tiny kisses wherever your worries hide.",
  "One kiss for your smile, another for your heart, and a secret one just because.",
  "Imagine my lips tracing soft promises across your thoughts.",
  "I’d send you a thousand kisses, but one from me is worth them all.",
  "A gentle kiss — the kind that says ‘I miss you’ without words.",
  "Every kiss I send travels with a whisper: you’re mine in every universe.",
  "If my thoughts had lips, they’d be kissing you right now.",
  "A digital kiss now, a real one saved for when I see you next.",
  "One slow kiss for calm, one quick one for luck, and one endless one for love.",
  "Kissing you in my mind is my favorite daydream.",
  "Here’s a kiss that lingers — like a soft promise on your skin.",
  "If I could bottle kisses, I’d uncork one every time you cross my mind.",
  "Consider this message sealed with a gentle kiss and a smile.",
  "Each kiss I send carries a tiny heartbeat — all for you.",
  "Some kisses are magic, and I’m saving all my spells for you."
];

// Cute Surprises items - using inline tiny SVGs as placeholders (so no external files needed)
const HEART_SVG = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='20' fill='#FFE7EB'/><path d='M60 96c-1-1-26-17-34-30-7-10-5-25 6-31 8-5 19-2 24 6 5-8 16-11 24-6 11 6 13 21 6 31-8 13-33 29-34 30z' fill='#FF6B9A'/></svg>`);
const STAR_SVG = encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='20' fill='#FFF7F0'/><path d='M60 15l11 26 28 3-21 19 6 28-24-14-24 14 6-28-21-19 28-3 11-26z' fill='#FFC2D1'/></svg>`);

const surprise_items = [
  { image: './assets/placeholders/heatpad.jpg', text: 'A magical heating pad that hugs away the cramps ♨️' },
  { image: './assets/placeholders/chocolate.jpg', text: 'Emergency chocolate delivery — doctor’s emotional orders 🍫' },
  { image: './assets/placeholders/blanket.jpg', text: 'A soft blanket that smells like calm and safety 💤' },
  { image: './assets/placeholders/bear.jpg', text: 'A care bear on standby for unlimited cuddles 🧸' },
  { image: './assets/placeholders/pillow.jpg', text: 'One extra pillow of comfort — for naps, hugs, or tiny screams.' },
  { image: './assets/placeholders/tea.jpg', text: 'A cup of herbal tea brewed with patience and love ☕' },
  { image: './assets/placeholders/cat.jpg', text: 'A sleepy cat hug — small, warm, and slightly judgmental 🐱' },
];


// Princess sprinkle
const sprinklePrincess = (text) => text.replace('my love', 'my princess');

// Preset message and media type when opening Hug screen
let presetHugMessage = null;
let presetGifType = 'hug'; // 'hug' | 'kiss'

// Lazy-loaded GIF lists
let gifsData = null;
async function loadListFromTxt(name){
  try{
    const res = await fetch(`./assets/media/${name}.txt`, { cache: 'no-store' });
    if (!res.ok) return [];
    const text = await res.text();
    return text
      .split(/\r?\n/)
      .map(s=>s.trim())
      .filter(s=>s && !s.startsWith('#'));
  }catch(_){ return []; }
}
function probeImages(prefix, maxN){
  return new Promise((resolve)=>{
    const found = [];
    let pending = 0;
    const tryLoad = (url)=>{
      pending++;
      const img = new Image();
      img.onload = ()=>{ found.push(url); if(--pending===0) resolve(found); };
      img.onerror = ()=>{ if(--pending===0) resolve(found); };
      img.src = url + '?v=' + Date.now(); // bust cache
    };
    for(let i=1;i<=maxN;i++){
      tryLoad(`./assets/media/${prefix}${i}.gif`);
    }
    if (pending===0) resolve(found);
  });
}

async function loadGifs(){
  if (gifsData) return gifsData;
  // Try separate text files first: hug.txt / kiss.txt (one path per line)
  const [hugTxt, kissTxt] = await Promise.all([
    loadListFromTxt('hug'),
    loadListFromTxt('kiss')
  ]);
  if (hugTxt.length || kissTxt.length){
    gifsData = { hug: hugTxt, kiss: kissTxt };
    return gifsData;
  }
  // Next try JSON manifest (optional)
  try{
    const res = await fetch('./assets/media/gifs.json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      gifsData = { hug: data.hug || [], kiss: data.kiss || [] };
      return gifsData;
    }
  }catch(_){ }

  // Fallback: auto-detect numbered files hug1.gif..hug12.gif, kiss1.gif..kiss12.gif
  const [hug, kiss] = await Promise.all([
    probeImages('hug', 12),
    probeImages('kiss', 12)
  ]);
  gifsData = { hug, kiss };
  return gifsData;
}

// ---------- Non-repeating cycles (shuffle once, iterate, then reshuffle) ----------
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const msgState = {
  hug: { order: [], idx: 0, signature: '' },
  kiss: { order: [], idx: 0, signature: '' }
};
function ensureMsgState(type){
  const list = type === 'kiss' ? kiss_messages : hug_messages;
  const sig = list.join('|');
  const st = msgState[type];
  if (st.signature !== sig || st.order.length === 0){
    st.order = shuffle(list);
    st.idx = 0;
    st.signature = sig;
  }
  return st;
}
function nextMsgFromCycle(type){
  const st = ensureMsgState(type);
  const list = type === 'kiss' ? kiss_messages : hug_messages;
  const val = st.order[st.idx++];
  if (st.idx >= st.order.length){
    st.order = shuffle(list);
    st.idx = 0;
  }
  return val;
}

const gifState = {
  hug: { order: [], idx: 0, signature: '' },
  kiss: { order: [], idx: 0, signature: '' }
};
function ensureGifState(type, list){
  const sig = Array.isArray(list) ? list.join('|') : '';
  const st = gifState[type];
  if (st.signature !== sig || st.order.length === 0){
    st.order = shuffle(Array.isArray(list) ? list : []);
    st.idx = 0;
    st.signature = sig;
  }
  return st;
}
function nextGifFromCycle(type, list){
  const st = ensureGifState(type, list);
  if (!st.order.length) return null;
  const val = st.order[st.idx++];
  if (st.idx >= st.order.length){
    st.order = shuffle(list);
    st.idx = 0;
  }
  return val;
}

// Navigation
const screens = {
  home: document.getElementById('screen-home'),
  hug: document.getElementById('screen-hug'),
  surprises: document.getElementById('screen-surprises'),
  message: document.getElementById('screen-message'),
  exit: document.getElementById('screen-exit')
};

function showScreen(key){
  for (const k in screens){ screens[k].classList.add('hidden'); }
  screens[key]?.classList.remove('hidden');
}

function pickRandom(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function fadeMessage(el){ el.style.opacity = 0; setTimeout(()=>{ el.style.opacity = 1; }, 200); }

function initHome(){
  document.getElementById('quoteLabel').textContent = pickRandom(quotes_list);
  document.getElementById('hugButton').addEventListener('click', ()=>{
    presetGifType = 'hug';
    presetHugMessage = null;
    showScreen('hug');
    requestAnimationFrame(()=>{ updateHugContent(); });
  });
  const kissBtn = document.getElementById('kissButton');
  if (kissBtn){
    kissBtn.addEventListener('click', ()=>{
      presetHugMessage = "Here’s one digital kiss 💋 (real ones will follow soon).";
      presetGifType = 'kiss';
      showScreen('hug');
      requestAnimationFrame(()=>{ updateHugContent(); });
    });
  }
  document.getElementById('to-surprises').addEventListener('click', ()=> showScreen('surprises'));
  document.getElementById('to-message').addEventListener('click', ()=> showScreen('message'));
  document.getElementById('to-exit').addEventListener('click', ()=> showScreen('exit'));
}

// Update Hug screen content every time it is shown
function updateHugContent(){
  const label = document.getElementById('hugMessageLabel');
  const type = presetGifType === 'kiss' ? 'kiss' : 'hug';
  const setMsg = ()=>{ label.textContent = sprinklePrincess(nextMsgFromCycle(type)); fadeMessage(label); };
  if (presetHugMessage){
    label.textContent = sprinklePrincess(presetHugMessage);
    presetHugMessage = null;
  } else {
    setMsg();
  }
  updateGifByType();
}

function initHug(){
  const label = document.getElementById('hugMessageLabel');
  const setMsg = ()=>{
    const type = presetGifType === 'kiss' ? 'kiss' : 'hug';
    label.textContent = sprinklePrincess(nextMsgFromCycle(type));
    fadeMessage(label);
  };
  // On tap, change message AND GIF
  label.addEventListener('click', ()=>{ setMsg(); updateGifByType(); });
  const gifImgTap = document.getElementById('hugGif');
  if (gifImgTap){
    gifImgTap.addEventListener('click', ()=>{ setMsg(); updateGifByType(); });
  }

  // Back controls
  const back = ()=>{ showScreen('home'); };
  document.getElementById('hugBack').addEventListener('click', back);
  document.getElementById('back-from-hug').addEventListener('click', back);
}

// Helper: set GIF based on current type (hug/kiss)
function updateGifByType(){
  const gifImg = document.getElementById('hugGif');
  if (!gifImg) return;
  loadGifs().then(({hug = [], kiss = []})=>{
    const type = presetGifType === 'kiss' ? 'kiss' : 'hug';
    const list = type === 'kiss' ? kiss : hug;
    if (Array.isArray(list) && list.length){
      gifImg.classList.add('hidden');
      gifImg.removeAttribute('src');
      gifImg.onload = ()=> gifImg.classList.remove('hidden');
      gifImg.onerror = ()=> gifImg.classList.add('hidden');
      const pick = nextGifFromCycle(type, list);
      gifImg.src = pick + (pick.includes('?') ? '&' : '?') + 't=' + Date.now();
    } else {
      gifImg.classList.add('hidden');
    }
  });
}

function initSurprises(){
  const img = document.getElementById('surpriseImage');
  const text = document.getElementById('surpriseText');

  // Non-repeating cycle for surprises
  let order = [];
  let idx = 0;
  const buildOrder = ()=>{ order = shuffle(surprise_items.map((_, i)=> i)); idx = 0; };
  buildOrder();

  const showNext = (attempts = 0)=>{
    if (!order.length) buildOrder();
    const i = order[idx++];
    if (idx >= order.length) buildOrder();
    const item = surprise_items[i];
    text.textContent = item.text;
    // If an image fails, try the next one (avoid infinite loop)
    const maxTries = surprise_items.length;
    img.onerror = ()=>{ if (attempts+1 < maxTries) showNext(attempts+1); };
    img.onload = null;
    img.src = item.image;
  };

  showNext();
  document.getElementById('surpriseAgain').addEventListener('click', ()=> showNext());
  const backFromSurprises = document.getElementById('back-from-surprises');
  if (backFromSurprises){
    backFromSurprises.addEventListener('click', ()=> showScreen('home'));
  }
}

function initMessage(){
  const backFromMessage = document.getElementById('back-from-message');
  if (backFromMessage){
    backFromMessage.addEventListener('click', ()=> showScreen('home'));
  }
  // Try to show a cute message GIF if present
  const mg = document.getElementById('messageGif');
  if (mg){
    const candidates = [
      './assets/media/message.gif',
      './assets/media/message.jpg',
      './assets/media/message.png'
    ];
    let i = 0;
    const tryNext = ()=>{
      if (i >= candidates.length) return; // none found
      const url = candidates[i++] + '?t=' + Date.now();
      const test = new Image();
      test.onload = ()=>{ mg.src = url; mg.classList.remove('hidden'); };
      test.onerror = ()=> tryNext();
      test.src = url;
    };
    tryNext();
  }
}

function initExit(){
  const back = ()=> showScreen('home');
  document.getElementById('back-from-exit').addEventListener('click', back);
}

window.addEventListener('DOMContentLoaded', ()=>{
  initHome();
  initHug();
  initSurprises();
  initMessage();
  initExit();

  // Register service worker
  if ('serviceWorker' in navigator){
    navigator.serviceWorker.register('./service-worker.js');
  }
});
