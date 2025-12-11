// script.js (updated)
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function show(id){ document.querySelectorAll('.stage').forEach(s=>s.classList.add('hidden')); $(id).classList.remove('hidden'); }

// Stage flow
show('#stage-loading');

// loading bar animation (unpredictable)
const bar = document.querySelector('.bar');
const barRef = document.querySelector('.bar-reflection');
let p = 0;
const loadInterval = setInterval(()=>{
  p += Math.random()*8 + 4; // unpredictable
  if(p>100) p=100;
  bar.style.width = p + '%';
  barRef.style.width = Math.min(100,p+8) + '%';
  if(p>=100){
    clearInterval(loadInterval);
    setTimeout(()=>{
      show('#stage-bee-1');
      setTimeout(()=>{const b=document.getElementById('btn-buddy');b.textContent='Click Here Buddy';b.classList.add('show');}, 2300);
    }, 500);
  }
}, 120);

// First bee button click -> boom -> intro typing
document.getElementById('btn-buddy').addEventListener('click', ()=>{
  const boom = document.getElementById('boom');
  boom.style.left = '45%'; boom.style.top='40%';
  boom.classList.add('explode');
  setTimeout(()=>{ show('#stage-intro'); playTyping('#intro-text', "Hello! Welcome To My Info Page", {stay:5000, after: deleteCharsThenNext}); }, 600);
});

function deleteCharsThenNext(){
  const el = document.getElementById('intro-text');
  let txt = el.textContent;
  const del = setInterval(()=>{
    txt = txt.slice(0,-1);
    el.textContent = txt;
    if(txt.length===0){ clearInterval(del); setTimeout(()=>{ show('#stage-bee-2'); const b=document.getElementById('btn-click-here'); b.classList.add('show'); },400); }
  }, 120);
}

// second bee button -> new unique entry
document.getElementById('btn-click-here').addEventListener('click', ()=>{
  document.body.animate([{filter:'blur(6px) rotate(0deg)'},{filter:'blur(0px) rotate(380deg)'}],{duration:800,easing:'cubic-bezier(.2,.9,.2,1)'});
  setTimeout(()=>{ show('#stage-about'); },850);
});

// about text content
const aboutText = {
  en: `Hi I'm Azmain, This website was made by me and a help of Chatgpt. Today i am gonna explain myself. I don't know where should i start but at first am gonna talk about my favourite colours if i say my favourite colour is Blue & Green. My favourite games are Call Of Duty Mobile, Roblox, Minecraft & Clash Of Clans. I like to eat Pizza. I like to develop websites, bots, apps and like to coding in everything. My favourite coding language is Python`,
  bn: `  ,     ChatGPT               ,             : Call Of Duty Mobile, Roblox, Minecraft  Clash Of Clans      , ,              Python`
};

// language selection: start typing, then start 20s timer AFTER typing completes
$$('.lang').forEach(btn=>btn.addEventListener('click', e=>{
  const lang = e.currentTarget.dataset.lang;
  document.getElementById('about-text').textContent = '';
  // ensure timer-row hidden until typing ends
  $('#timer-row').classList.add('hidden');
  playTyping('#about-text', aboutText[lang], {stay:0, after: ()=>{ startCountdown(); }});
}));

let countdownTimer=null;
function startCountdown(){
  // show timer and count 20s AFTER typing ended
  const countdown = $('#countdown');
  const prog = $('#timer-progress');
  $('#timer-row').classList.remove('hidden');
  let t=20; countdown.textContent = t; prog.style.width = '100%';
  const step = 100/20;
  // ensure any previous timer cleared
  if(countdownTimer) clearInterval(countdownTimer);
  countdownTimer = setInterval(()=>{
    t--; if(t<0){ clearInterval(countdownTimer); show('#stage-games'); return; }
    countdown.textContent = t; prog.style.width = (t*step) + '%';
  },1000);
}

// games yes/no
$('#yes-games').addEventListener('click', ()=>{
  const out = $('#games-output');
  out.innerHTML = `Here all are the details:

Roblox: mythicazmain
Minecraft: Azmain444
Call Of Duty Mobile: AZMAIN444 ( currently offline)

Social Accounts:
Telegram: @azmain444
Instagram: ironshade_444
Facebook: Azmain Ahmed
Threads: jesryzerox
Medium.com: Azmain Ahmed
Discord: azmain444
Whatsapp: (Secret)`;
  out.classList.remove('hidden');
  setTimeout(()=>{ show('#stage-final'); }, 2200);
});

$('#no-games').addEventListener('click', ()=>{
  $('#feedback-form').classList.remove('hidden');
});

$('#submit-rate').addEventListener('click', ()=>{
  const name = $('#visitor-name').value || 'friend';
  const rate = $('#visitor-rate').value || '0';
  $('#thanks').classList.remove('hidden');
  $('#thanks').textContent = `Aww!! Thanks A Lot For Rating!!`;
  setTimeout(()=> show('#stage-final'), 1400);
});

// final reveal
$('#final-reveal').addEventListener('click', ()=>{
  const t = $('#final-text');
  t.classList.remove('hidden');
  t.animate([{opacity:0, transform:'translateY(40px) rotate(-25deg) scale(.8)'},{opacity:1, transform:'translateY(0) rotate(0) scale(1)'}],{duration:700,easing:'cubic-bezier(.2,.9,.2,1)'});
});

// typing helper
function playTyping(selector, text, opts={stay:1500, after:()=>{}}){
  const el = document.querySelector(selector);
  el.textContent = '';
  let i=0;
  const speed = 35; // typing speed per character
  const t = setInterval(()=>{
    if(i<text.length){
      el.textContent += text[i] || '';
      i++;
    } else {
      clearInterval(t);
      // when typing finished, immediately call after (no extra wait) unless opts.stay provided
      const wait = opts.stay || 0;
      setTimeout(()=>{ opts.after(); }, wait);
    }
  }, speed);
}

// small accessibility: Enter triggers main buttons
window.addEventListener('keydown', e=>{
  if(e.key==='Enter'){
    const visible = document.querySelector('.stage:not(.hidden)');
    if(visible && visible.id==='stage-bee-1') document.getElementById('btn-buddy').click();
    if(visible && visible.id==='stage-bee-2') document.getElementById('btn-click-here').click();
  }
});