// app.js - FULL + Kata Kunci Merah
const grid = document.getElementById('grid');
const view = document.getElementById('view');
const home = document.getElementById('home');
const searchInput = document.getElementById('search');
let current = null;

function cardHTML(key, d){
  return `<div class="card" style="border-top:5px solid ${d.w}">
    <div style="font-size:28px">${d.t.split(' ')[0]}</div>
    <h3>${d.t}</h3>
    <p>${d.c}</p>
    <button onclick="openMapel('${key}')">BUKA →</button>
  </div>`;
}
function render(list){
  grid.innerHTML = '';
  Object.keys(list).forEach(k=>{
    if(k.startsWith('rumus')) return;
    grid.innerHTML += cardHTML(k, list[k]);
  });
  ['rumusfisika','rumusmatematika','rumuskimia'].forEach(k=>{
    if(list[k]) grid.innerHTML += cardHTML(k, list[k]);
  });
}
function openMapel(key){
  current = key;
  const d = DATA[key];
  home.style.display = 'none';
  view.style.display = 'block';
  view.innerHTML = `<button onclick="backHome()">← Kembali</button><h2>${d.t}</h2><p>${d.c}</p><div>${d.isi}</div>`;
  window.scrollTo(0,0);
}
function backHome(){
  view.style.display = 'none';
  home.style.display = 'block';
  render(DATA);
}
if(searchInput){
  searchInput.addEventListener('input', e=>{
    const q = e.target.value.toLowerCase();
    if(!q){ render(DATA); return; }
    let filtered = {};
    Object.keys(DATA).forEach(k=>{
      if(DATA[k].t.toLowerCase().includes(q) || DATA[k].isi.toLowerCase().includes(q)) filtered[k]=DATA[k];
    });
    render(filtered);
  });
}
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
function addMsg(text, who){
  if(!chatBox) return;
  const div = document.createElement('div');
  div.className = 'msg '+who;
  div.innerHTML = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}
function shakiraJawab(q){
  q = q.toLowerCase().trim();
  if(q.includes('halo') || q==='hai' || q.includes('hi')) return "Halo bestie! 💖 Aku Shakira! Mau belajar apa hari ini?";
  if(q.includes('x') && q.includes('=')){
    try{
      let m = q.match(/(\d*)x\s*\+\s*(\d+)\s*=\s*(\d+)/);
      if(m){
        let a = m[1]==='' ? 1 : parseInt(m[1]);
        let b = parseInt(m[2]), c = parseInt(m[3]);
        let x = (c-b)/a;
        return `Gampang bestie! ${a}x + ${b} = ${c}<br>${a}x = ${c} - ${b} = ${c-b}<br>Jadi x = <b>${x}</b> ✨`;
      }
    }catch(e){}
  }
  let found = [];
  Object.keys(DATA).forEach(k=>{
    if(DATA[k].isi.toLowerCase().includes(q)) found.push(`<b>${DATA[k].t}</b> — ada bahas "${q}"! Coba buka mapelnya ya 💡`);
  });
  if(found.length) return found.slice(0,3).join('<br><br>');
  if(q.includes('siapa') && q.includes('kamu')) return "Aku Shakira, asisten belajar kamu! 💖";
  if(q.includes('makasih') || q.includes('terima')) return "Sama-sama bestie! Semangat ya! 💪✨";
  return `Hmm, "${q}"... Coba tanya yang lebih spesifik ya! Misal: "apa itu fotosintesis", "rumus gaya", atau klik mapel di bawah 💖`;
}
function sendChat(){
  if(!chatInput) return;
  const q = chatInput.value.trim();
  if(!q) return;
  addMsg(q, 'user');
  chatInput.value = '';
  setTimeout(()=>{ addMsg(shakiraJawab(q), 'ai'); }, 400);
}
if(sendBtn) sendBtn.onclick = sendChat;
if(chatInput) chatInput.addEventListener('keydown', e=>{ if(e.key==='Enter') sendChat(); });
const fotoInput = document.getElementById('fotoInput');
if(fotoInput){
  fotoInput.addEventListener('change', e=>{
    const file = e.target.files[0];
    if(!file) return;
    addMsg('📷 Foto terkirim! Lagi aku liat ya...', 'user');
    setTimeout(()=>{ addMsg('Fotonya udah aku liat! 💖 Ceritain ini soal apa? Tulis soalnya di chat ya, biar aku bantu step by step!', 'ai'); }, 800);
  });
}
render(DATA);