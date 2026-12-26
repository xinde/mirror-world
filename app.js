import {cat,dog,cabin,hedge,landscape} from './art.js';
import {stages} from './levels.js';
import {equal,move,solve,parseLevel} from './engine.js';

const $ = selector => document.querySelector(selector);
const icons = {
  help:'M8 8a4 4 0 1 1 6 3.5c-2 1-2 1.5-2 3M12 19v.1',
  on:'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 6q6 6 0 12',
  off:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
  undo:'M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 12h-2',
  reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7',
  hint:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',
  select:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  more:'M6 9l6 6 6-6',
  close:'M6 6l12 12M18 6 6 18',
  arrow:'M12 20V4M4 12l8-8 8 8'
};
const icon = (name,angle = 0) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==='arrow'?3:2}" stroke-linecap="round" stroke-linejoin="round"><path transform="rotate(${angle} 12 12)" d="${icons[name]}"/></svg>`;
for (const id of ['help','undo','reset','hint','close']) $('#'+id).insertAdjacentHTML('afterbegin',icon(id));
const labels = ['上','左','右','下'];
const dialog = $('dialog');
const key = 'xinde.mirror-world.v1';
let level,index,history,state,minimum;
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
let best = Array.isArray(saved.best)? saved.best : [];
let muted = !!saved.muted;
let audio;
function save() {
  try { localStorage.setItem(key, JSON.stringify({index,history,best,muted})); } catch {}
}
function chirp(hz) {
  if (muted || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state==='suspended') audio.resume().catch(()=>{});
    const osc = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime;
    osc.connect(gain).connect(audio.destination);
    osc.frequency.setValueAtTime(hz,t);
    osc.frequency.exponentialRampToValueAtTime(hz*1.35,t+.086);
    gain.gain.setValueAtTime(.052,t);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.15);
    osc.start(); osc.stop(t+.16);
  } catch {}
}
function soundIcon() {
  $('#sound').innerHTML = icon(muted?'off':'on');
  $('#sound').setAttribute('aria-pressed',String(!muted));
}
$('#sound').onclick = () => {muted=!muted; soundIcon(); chirp(520); save();};
soundIcon();

const pads = labels.map((name,i) => {
  const button = document.createElement('button');
  button.innerHTML = icon('arrow',[0,-90,90,180][i]);
  button.setAttribute('aria-label','向'+name);
  button.onclick = () => step(i);
  $('#pad').append(button);
  return button;
});

const worlds = [$('#day'),$('#night')];
const levels = stages.map(parseLevel);
const optimum = levels.map(level => solve(level).length);
const count = n => String(n).padStart(2,'0');
const stars = i => best[i] ? '★'.repeat(best[i]===optimum[i]?3:best[i]<=optimum[i]+4?2:1) : '';

function start(i, past=[]) {
  dialog.close();
  index=i; level=levels[index]; state=level.start; history=[];
  minimum=optimum[index];
  document.documentElement.classList.toggle('tall',level.height>level.width);
  for (const d of past) {
    if (!Number.isInteger(d) || !labels[d] || equal(state,level.goals)) break;
    const next=move(level,state,d);
    if (!equal(next,state)) {history.push(d);state=next;}
  }
  $('#select').innerHTML=icon('select')+'第 '+count(index+1)+' 关'+icon('more');
  $('#optimum').textContent=count(minimum);
  worlds.forEach((world,side)=>{
    const tiles = [...level.maps[side]].map((c,k)=>`<div class="tile ${(c==='.'||c==='@')&&(k*13+side*5)%7<2?'tuft':''}">${c==='#'?hedge(side):c==='H'?cabin(side):''}</div>`).join('');
    world.innerHTML=`<div class="land">${landscape(side)}</div><div class="field"><div class="grid" style="--cols:${level.width}">${tiles}<div class="animal">${side?dog:cat}</div></div></div>`;
  });
  paint();
  if (equal(state,level.goals)) victory();
}
function paint(message) {
  $('#steps').textContent=count(history.length);
  $('#undo').disabled=!history.length;
  const arrived = state.map((pos,side)=>{
    const hero = worlds[side].querySelector('.animal');
    hero.style.transform=`translate(${pos%level.width*100}%,${Math.floor(pos/level.width)*100}%)`;
    const home = pos===level.goals[side];
    hero.classList.toggle('home',home);
    return home;
  });
  pads.forEach(p=>p.classList.remove('suggest'));
  $('#tip').textContent=message || (arrived.every(Boolean)?'都到家了！点击提示查看成绩':arrived.some(Boolean)?'到家后还会移动，要同时抵达':history.length?'利用树丛和边界，让一方停下':'滑动棋盘，左右相反，上下同向');
  save();
}
function step(d) {
  if(dialog.open) return;
  if(equal(state,level.goals)) { victory();return; }
  pads[d].classList.add('lit');
  setTimeout(()=>pads[d].classList.remove('lit'),110);
  const next=move(level,state,d);
  if(equal(next,state)){chirp(155);paint('这边过不去，试试别的方向');return;}
  history.push(d);state=next;
  const won=equal(state,level.goals);
  chirp(won?760:380);
  if(won) best[index]=Math.min(best[index]||Infinity,history.length);
  paint();
  if(won) victory();
}
function modal(title,body,action,callback) {
  $('#heading').textContent=title;
  $('#details').innerHTML=body + (action?'<button class="primary">'+action+'</button>':'');
  if(action) $('.primary').onclick=callback;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function victory(){
  const perfect=history.length===minimum;
  const next=index+1;
  modal(perfect?'完美回家！':'一起到家了！',`<div class="duet">${cat}${dog}</div><div class="stars">${'★'.repeat(perfect?3:history.length<=minimum+4?2:1)}</div><p>第 ${count(next)} 关 · 用了 ${history.length} 步<br>最少 ${minimum} 步　个人最佳 ${best[index]} 步</p>`,next<levels.length?'下一关 →':'查看全部关卡',()=>next<levels.length?start(next):select());
  if(!perfect){
    const again=document.createElement('button');
    again.className='tool';again.style='margin:15px auto 0;font-size:15px';again.textContent='再试一次';again.onclick=()=>start(index);
    $('#details').append(again);
  }
}
function select(){
  modal('选择关卡',`<p>已完成 ${best.filter(Boolean).length} / ${levels.length}　最少步数得三星</p><div class="levels">${levels.map((_,i)=>`<button ${i===index?'aria-current="true"':''}>${count(i+1)}<small>${stars(i)}</small></button>`).join('')}</div>`);
  [...$('.levels').children].forEach((button,i)=>button.onclick=()=>start(i));
  $('.levels [aria-current]').scrollIntoView({block:'nearest'});
}
$('#select').onclick=select;
$('#help').onclick=()=>modal('一起回家',`<div class="duet">${cat}${dog}</div><div class="rules"><p>滑动棋盘或点方向键，让小猫和小狗<strong>同时站在各自的小屋上</strong>。</p><p>上下同向，左右相反。向左滑时，小猫向左，小狗向右。</p><p>碰到树丛或边界的一方会停下。到家后也会继续移动，利用障碍调整位置吧。</p><p>键盘可用方向键、WASD 移动，Z 撤销，R 重来。</p></div>`,'知道了',()=>dialog.close());
$('#close').onclick=()=>dialog.close();
$('#undo').onclick=()=>{
  if(!history.length)return;
  history.pop();
  state=history.reduce((s,d)=>move(level,s,d),level.start);
  paint();chirp(245);
};
$('#reset').onclick=()=>start(index);
$('#hint').onclick=()=>{
  const path=solve(level,state);
  if (!path) return paint('这里无法通关，试试撤销');
  if (!path.length) return victory();
  paint('向'+labels[path[0]]+'滑动，最快还需 '+path.length+' 步');
  pads[path[0]].classList.add('suggest');
};
document.addEventListener('keydown',e=>{
  if(dialog.open||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();
  const d=['arrowup','arrowleft','arrowright','arrowdown','w','a','d','s'].indexOf(k);
  if (d>=0){e.preventDefault();if(!e.repeat)step(d%4);}
  if (k==='z') $('#undo').click();
  if (k==='r') $('#reset').click();
});
let finger;
const board=$('#worlds');
board.onpointerdown=e=>{
  if (!e.isPrimary || e.button!==0)return;
  finger=e;board.setPointerCapture(e.pointerId);
};
board.onpointercancel=()=>finger=null;
board.onpointerup=e=>{
  if(!finger||e.pointerId!==finger.pointerId)return;
  const x=e.clientX-finger.clientX,y=e.clientY-finger.clientY;
  finger=null;
  if(Math.max(Math.abs(x),Math.abs(y))<15)return;
  step(Math.abs(x)>Math.abs(y)?(x>0?2:1):(y>0?3:0));
};
start(Number.isInteger(saved.index)&&levels[saved.index]?saved.index:0, Array.isArray(saved.history)?saved.history:[]);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn);
