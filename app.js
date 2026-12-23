// app.js - VERSI A (Warna-warni + Bisa diklik)
var grid=document.getElementById('grid');
var view=document.getElementById('view');
var home=document.getElementById('home');
var searchInput=document.getElementById('search');

function cardHTML(key,d){
return '<div class="card" style="border-top:5px solid '+d.w+'">'
+'<div style="font-size:28px">'+d.t.split(' ')[0]+'</div>'
+'<h3>'+d.t+'</h3><p>'+d.c+'</p>'
+'<button onclick="openMapel(\''+key+'\')" style="background:'+d.w+';color:#fff;border:none;padding:10px 16px;border-radius:10px;font-weight:700;width:100%;cursor:pointer">BUKA →</button>'
+'</div>';
}

function render(list){
grid.innerHTML='';
Object.keys(list).forEach(function(k){
if(k.indexOf('rumus')===0) return;
grid.innerHTML+=cardHTML(k,list[k]);
});
['rumusfisika','rumusmatematika','rumuskimia'].forEach(function(k){
if(list[k]) grid.innerHTML+=cardHTML(k,list[k]);
});
}

function openMapel(key){
var d=DATA[key];
home.style.display='none';
view.style.display='block';
view.innerHTML='<button onclick="backHome()" style="background:#eee;border:none;padding:8px 14px;border-radius:8px;cursor:pointer">← Kembali</button><h2 style="margin:12px 0 6px">'+d.t+'</h2><p style="color:#666;font-size:13px">'+d.c+'</p><div>'+d.isi+'</div>';
window.scrollTo(0,0);
}

function backHome(){
view.style.display='none';
home.style.display='block';
render(DATA);
}

if(searchInput){
searchInput.addEventListener('input',function(e){
var q=e.target.value.toLowerCase();
if(!q){render(DATA);return;}
var f={};
Object.keys(DATA).forEach(function(k){
if(DATA[k].t.toLowerCase().indexOf(q)!==-1 || DATA[k].isi.toLowerCase().indexOf(q)!==-1) f[k]=DATA[k];
});
render(f);
});
}

var chatBox=document.getElementById('chatBox');
var chatInput=document.getElementById('chatInput');
var sendBtn=document.getElementById('sendBtn');

function addMsg(text,who){
if(!chatBox) return;
var div=document.createElement('div');
div.className='msg '+who;
div.innerHTML=text;
chatBox.appendChild(div);
chatBox.scrollTop=chatBox.scrollHeight;
}

function shakiraJawab(q){
q=q.toLowerCase().trim();
if(q.indexOf('halo')!==-1 || q==='hai' || q.indexOf('hi')!==-1) return "Halo bestie! 💖 Aku Shakira! Mau belajar apa hari ini?";
if(q.indexOf('x')!==-1 && q.indexOf('=')!==-1){
try{
var m=q.match(/(\d*)x\s*\+\s*(\d+)\s*=\s*(\d+)/);
if(m){
var a=m[1]==='' ? 1 : parseInt(m[1]);
var b=parseInt(m[2]), c=parseInt(m[3]);
var x=(c-b)/a;
return "Gampang! "+a+"x + "+b+" = "+c+"<br>"+a+"x = "+(c-b)+"<br>Jadi x = <b>"+x+"</b> ✨";
}
}catch(e){}
}
var found=[];
Object.keys(DATA).forEach(function(k){
if(DATA[k].isi.toLowerCase().indexOf(q)!==-1) found.push("<b>"+DATA[k].t+"</b> — ada bahas '"+q+"'! Coba buka mapelnya ya 💡");
});
if(found.length) return found.slice(0,3).join('<br><br>');
if(q.indexOf('makasih')!==-1 || q.indexOf('terima')!==-1) return "Sama-sama bestie! Semangat ya! 💪✨";
if(q.indexOf('siapa')!==-1 && q.indexOf('kamu')!==-1) return "Aku Shakira, asisten belajar kamu! 💖";
return "Coba tanya yang lebih spesifik ya! Misal: 'apa itu fotosintesis', 'rumus gaya', atau klik mapel di atas 💖";
}

function sendChat(){
if(!chatInput) return;
var q=chatInput.value.trim();
if(!q) return;
addMsg(q,'user');
chatInput.value='';
setTimeout(function(){addMsg(shakiraJawab(q),'ai');},400);
}

if(sendBtn) sendBtn.onclick=sendChat;
if(chatInput) chatInput.addEventListener('keydown',function(e){if(e.key==='Enter') sendChat();});

var fotoInput=document.getElementById('fotoInput');
if(fotoInput){
fotoInput.addEventListener('change',function(e){
var file=e.target.files[0];
if(!file) return;
addMsg('📷 Foto terkirim! Lagi aku liat ya...','user');
setTimeout(function(){addMsg('Fotonya udah aku liat! 💖 Ceritain ini soal apa? Tulis soalnya di chat ya, biar aku bantu step by step!','ai');},800);
});
}

render(DATA);