// app.js FINAL - chat dipasang duluan, aman dari error materi
(function(){
var grid=document.getElementById('grid');
var view=document.getElementById('view');
var home=document.getElementById('home');
var searchInput=document.getElementById('search');
var chatBox=document.getElementById('chatBox');
var chatInput=document.getElementById('chatInput');
var sendBtn=document.getElementById('sendBtn');
var fotoInput=document.getElementById('fotoInput');
var DATA_OK=(typeof DATA!=='undefined' && DATA);

function clean(s){return String(s||'').replace(/•\s*Komplit/g,'').replace(/—\s*Komplit/g,'').replace(/Komplit/g,'');}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

function addMsg(html,who){
  var d=document.createElement('div');
  d.className='msg '+who;
  d.innerHTML=html;
  chatBox.appendChild(d);
  chatBox.scrollTop=chatBox.scrollHeight;
  return d;
}
function showThinking(teks){
  return addMsg('<img class="think-logo" src="shakira.jpg" onerror="this.src=\'https://cdn-icons-png.flaticon.com/512/4140/4140048.png\'"> <span class="thinking"><i></i><i></i><i></i></span> '+(teks||'Shakira lagi mikir...'),'ai');
}

function shakiraJawab(qRaw){
  var q=qRaw.toLowerCase().trim();
  if(/^(halo|hai|hi|hello|hei)\b/.test(q)) return 'Halo bestie! 💖 Aku Shakira! Mau belajar apa hari ini? Coba tanya: <b>apa itu fotosintesis</b> atau <b>2x+4=10</b>';
  if(q.indexOf('siapa')>-1 && q.indexOf('kamu')>-1) return 'Aku <b>Shakira AI</b>, asisten belajar kamu di BUPENA Kelas XI 💖';
  if(q.indexOf('makasih')>-1||q.indexOf('terima kasih')>-1) return 'Sama-sama bestie! Semangat belajarnya ya 💪✨';

  var m=q.replace(/\s+/g,'').match(/^(-?\d*)x([+-]\d+)?=(-?\d+)$/);
  if(m){
    var a=(m[1]===''||m[1]==='+')?1:(m[1]==='-'?-1:parseInt(m[1]));
    var b=m[2]?parseInt(m[2]):0;
    var c=parseInt(m[3]);
    var x=(c-b)/a;
    return 'Gampang bestie! ✨<br>'+a+'x '+(b>=0?'+ ':'- ')+Math.abs(b)+' = '+c+'<br>'+a+'x = '+(c-b)+'<br>Jadi <b>x = '+x+'</b>';
  }

  var hitung=q.replace(/[^0-9+\-*/(). ]/g,'').trim();
  if(/^[\d\s+\-*/().]+$/.test(q) && /[+\-*/]/.test(q)){
    try{var hasil=Function('return ('+hitung+')')();return 'Hasilnya <b>'+hasil+'</b> ✨';}catch(e){}
  }

  if(DATA_OK){
    var kata=q.replace(/apa itu|jelaskan|pengertian|rumus|tolong|\?/g,'').trim();
    if(kata.length>=3){
      var found=[];
      Object.keys(DATA).forEach(function(k){
        var d=DATA[k];
        if(d && d.isi && d.isi.toLowerCase().indexOf(kata)>-1){
          found.push('Di <b>'+esc(d.t)+'</b> ada bahas "<b>'+esc(kata)+'</b>" 💡<br><button onclick="openMapel(\''+k+'\');toggleChat()" style="margin-top:6px;background:#ff2e88;color:#fff;border:none;padding:7px 12px;border-radius:999px;font-weight:700">Buka Materinya →</button>');
        }
      });
      if(found.length) return found.slice(0,3).join('<br><br>');
    }
  }
  return 'Aku belum nemu itu di materi BUPENA bestie 🥺<br>Coba tanya pakai kata kunci, contoh: <b>fotosintesis</b>, <b>hukum newton</b>, <b>trigonometri</b>, atau soal hitungan <b>3x+6=15</b>';
}

function sendChat(){
  var q=chatInput.value.trim();
  if(!q) return;
  addMsg(esc(q),'user');
  chatInput.value='';
  var think=showThinking();
  setTimeout(function(){
    think.remove();
    addMsg(shakiraJawab(q),'ai');
  },1000);
}
sendBtn.addEventListener('click',sendChat);
chatInput.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();sendChat();}});

if(fotoInput){
  fotoInput.addEventListener('change',function(){
    if(!fotoInput.files[0])return;
    addMsg('📷 Foto terkirim!','user');
    var think=showThinking('Shakira lagi lihat fotonya...');
    setTimeout(function(){think.remove();addMsg('Fotonya udah aku lihat 💖 Tulis soalnya di chat ya, nanti aku bantu step by step!','ai');},1000);
  });
}

function cardHTML(key,d){
  var icon=d.t.split(' ')[0];
  var judul=d.t.replace(icon,'').trim();
  return '<div class="card"><div class="ico">'+icon+'</div><h3>'+esc(judul)+'</h3><p>'+esc(clean(d.c))+'</p><button onclick="openMapel(\''+key+'\')" style="background:'+(d.w||'#ff7a00')+'">BUKA →</button></div>';
}
function render(list){
  if(!grid)return;
  grid.innerHTML='';
  Object.keys(list).forEach(function(k){if(k.indexOf('rumus')!==0)grid.innerHTML+=cardHTML(k,list[k]);});
  ['rumusfisika','rumusmatematika','rumuskimia'].forEach(function(k){if(list[k])grid.innerHTML+=cardHTML(k,list[k]);});
}
window.openMapel=function(key){
  if(!DATA_OK||!DATA[key])return;
  var d=DATA[key];
  home.style.display='none';view.style.display='block';
  view.innerHTML='<button onclick="backHome()" style="background:#eee;border:none;padding:8px 14px;border-radius:8px;cursor:pointer">← Kembali</button><h2 style="margin:12px 0 6px">'+esc(d.t)+'</h2><p style="color:#666;font-size:13px">'+esc(clean(d.c))+'</p><div>'+clean(d.isi)+'</div>';
  window.scrollTo(0,0);
};
window.backHome=function(){view.style.display='none';home.style.display='block';if(DATA_OK)render(DATA);};

if(searchInput){
  searchInput.addEventListener('input',function(e){
    if(!DATA_OK)return;
    var q=e.target.value.toLowerCase();
    if(!q){render(DATA);return;}
    var f={};
    Object.keys(DATA).forEach(function(k){if(DATA[k].t.toLowerCase().indexOf(q)>-1||DATA[k].isi.toLowerCase().indexOf(q)>-1)f[k]=DATA[k];});
    render(f);
  });
}
if(DATA_OK)render(DATA);
else if(grid)grid.innerHTML='<p style="grid-column:1/-1;text-align:center;color:#e53935">materi.js belum kebaca, tapi Shakira AI tetap bisa chat 💖</p>';
})();
