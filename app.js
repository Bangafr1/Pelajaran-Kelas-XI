// app.js FINAL BUPENA + SHAKIRA AI
(function(){
var grid=document.getElementById('grid'),view=document.getElementById('view'),home=document.getElementById('home'),searchInput=document.getElementById('search'),chatBox=document.getElementById('chatBox'),chatInput=document.getElementById('chatInput'),sendBtn=document.getElementById('sendBtn'),fotoInput=document.getElementById('fotoInput');
var DATA_OK=(typeof DATA!=='undefined'&&DATA),fotoBase64=null,fotoType='image/jpeg';
function clean(s){return String(s||'').replace(/•\s*Komplit/g,'').replace(/—\s*Komplit/g,'').replace(/Komplit/g,'');}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function addMsg(html,who){var d=document.createElement('div');d.className='msg '+who;d.innerHTML=html;chatBox.appendChild(d);chatBox.scrollTop=chatBox.scrollHeight;return d;}
function showThinking(){return addMsg('<img class="think-logo" src="shakira.jpg" onerror="this.src=\'https://cdn-icons-png.flaticon.com/512/4140/4140048.png\'"> <span class="thinking"><i></i><i></i><i></i></span> Shakira lagi mikir...','ai');}
var taps=0,tapTimer;
function tapShakira(){taps++;clearTimeout(tapTimer);tapTimer=setTimeout(function(){taps=0;},900);if(taps>=3){taps=0;var lama=(JSON.parse(localStorage.getItem('shakira_keys')||'[]')).join('\n');var isi=prompt('🔑 Tempel Gemini API Key AQ. kamu\n1 baris 1 key, bisa 4 key:',lama);if(isi!==null){var keys=isi.split(/[\n,]+/).map(function(k){return k.trim();}).filter(Boolean);localStorage.setItem('shakira_keys',JSON.stringify(keys));alert('Key kesimpen ✅ Ada '+keys.length+' key');}}}
var b=document.querySelector('.shakira-banner h2');if(b)b.addEventListener('click',tapShakira);
var c=document.querySelector('.chat-head span');if(c)c.addEventListener('click',tapShakira);
async function tanyaGemini(q){
var keys=JSON.parse(localStorage.getItem('shakira_keys')||'[]');
if(!keys.length)return 'Key belum dimasukin bestie 🥺<br>Tap tulisan <b>SHAKIRA AI</b> 3x cepet, terus tempel key <b>AQ.</b> kamu ya.';
var parts=[{text:q||'Jelaskan foto soal ini step by step'}];
if(fotoBase64)parts.push({inlineData:{mimeType:fotoType,data:[STRIPPED]
var err='';
for(var i=0;i<keys.length;i++){
try{
var r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':keys[i]},body:JSON.stringify({systemInstruction:{parts:[{text:'Kamu adalah Shakira AI, asisten belajar BUPENA SMA/MA Kelas XI Kurikulum Merdeka. Jawab ramah, santai, bahasa Indonesia, panggil user bestie, emoji secukupnya. Kalau soal hitungan atau foto soal, jelaskan step by step. Jawab singkat tapi jelas.'}]},contents:[{parts:parts}]})});
var d=await r.json();
var reply=d&&d.candidates&&d.candidates[0]&&d.candidates[0].content&&d.candidates[0].content.parts&&d.candidates[0].content.parts[0]&&d.candidates[0].content.parts[0].text;
if(reply){fotoBase64=null;return esc(reply).replace(/\n/g,'<br>');}
err=(d&&d.error&&d.error.message)||'key limit/error';
}catch(e){err=e.message;}
}
return 'Semua key Shakira lagi limit bestie 🥺<br>'+esc(err);
}
async function sendChat(){var q=chatInput.value.trim();if(!q&&!fotoBase64)return;addMsg(esc(q||'📷 [foto soal]'),'user');chatInput.value='';var think=showThinking();var jawab=await tanyaGemini(q);think.remove();addMsg(jawab,'ai');}
sendBtn.addEventListener('click',sendChat);
chatInput.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();sendChat();}});
if(fotoInput)fotoInput.addEventListener('change',function(){var f=fotoInput.files[0];if(!f)return;fotoType=f.type||'image/jpeg';var r=new FileReader();r.onload=function(){fotoBase64=String(r.result).split(',')[1];addMsg('📷 Foto siap! Tulis pertanyaannya terus Kirim ya bestie 💖','ai');};r.readAsDataURL(f);});
function cardHTML(key,d){var icon=d.t.split(' ')[0];var judul=d.t.replace(icon,'').trim();return '<div class="card"><div class="ico">'+icon+'</div><h3>'+esc(judul)+'</h3><p>'+esc(clean(d.c))+'</p><button onclick="openMapel(\''+key+'\')" style="background:'+(d.w||'#ff7a00')+'">BUKA →</button></div>';}
function render(list){if(!grid)return;grid.innerHTML='';Object.keys(list).forEach(function(k){if(k.indexOf('rumus')!==0)grid.innerHTML+=cardHTML(k,list[k]);});['rumusfisika','rumusmatematika','rumuskimia'].forEach(function(k){if(list[k])grid.innerHTML+=cardHTML(k,list[k]);});}
window.openMapel=function(key){if(!DATA_OK||!DATA[key])return;var d=DATA[key];home.style.display='none';view.style.display='block';view.innerHTML='<button onclick="backHome()" style="background:#eee;border:none;padding:8px 14px;border-radius:8px;cursor:pointer">← Kembali</button><h2 style="margin:12px 0 6px">'+esc(d.t)+'</h2><p style="color:#666;font-size:13px">'+esc(clean(d.c))+'</p><div>'+clean(d.isi)+'</div>';window.scrollTo(0,0);};
window.backHome=function(){view.style.display='none';home.style.display='block';if(DATA_OK)render(DATA);};
if(searchInput)searchInput.addEventListener('input',function(e){if(!DATA_OK)return;var q=e.target.value.toLowerCase();if(!q){render(DATA);return;}var f={};Object.keys(DATA).forEach(function(k){if(DATA[k].t.toLowerCase().indexOf(q)>-1||DATA[k].isi.toLowerCase().indexOf(q)>-1)f[k]=DATA[k];});render(f);});
if(DATA_OK)render(DATA);else if(grid)grid.innerHTML='<p style="grid-column:1/-1;text-align:center;color:#e53935">materi.js belum kebaca, tapi Shakira AI tetap bisa chat 💖</p>';
})();