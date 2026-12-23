var icons={
ekonomi:"📊",
indonesia:"📚",
english:"🇬🇧",
fisika:"⚛️",
kimia:"🧪",
matematika:"🔢",
pancasila:"🇮🇩",
biologi:"🧬",
arab:"🕌",
pai:"☪️",
pjok:"⚽",
bk:"💬",
sejarah:"🏛️",
pkwu:"💡",
seni:"🎨",
geografi:"🌍",
sosiologi:"👥",
informatika:"💻",
rumusfisika:"📐",
rumusmatematika:"🧮",
rumuskimia:"⚗️"
};
var grid=document.getElementById('grid');
Object.keys(DATA).forEach(function(k){
var d=DATA[k];
var el=document.createElement('div');
el.className='card';
el.innerHTML='<div><div class=ic>'
+icons[k]+'</div><b>'
+d.t.replace(/^[^\s]+\s/,'')
+'</b><br><small>'+d.c
+'</small></div><button style="background:'
+d.w+'">BUKA →</button>';
el.onclick=function(){
document.getElementById('dTitle').textContent=d.t;
document.getElementById('dBody').innerHTML=d.isi;
document.getElementById('detail').classList.add('show');
window.scrollTo(0,0);
};
grid.appendChild(el);
});
document.getElementById('btnBack').onclick=function(){
document.getElementById('detail').classList.remove('show');
};
document.getElementById('shakiraBtn').onclick=function(){
document.getElementById('ai').classList.add('open');
};
document.getElementById('closeAI').onclick=function(){
document.getElementById('ai').classList.remove('open');
};
document.getElementById('ai').onclick=function(e){
if(e.target.id==='ai')this.classList.remove('open');
};
function getKeys(){
var raw=localStorage.getItem('gemini_keys')
||localStorage.getItem('gemini_key')
||"";
return raw.split(/[\n,]+/)
.map(function(x){return x.trim();})
.filter(function(x){return x.length>10;});
}
function getKeysText(){
return getKeys().join("\n");
}
document.getElementById('saveGeminiBtn').onclick=function(){
var v=document.getElementById('geminiKey').value.trim();
var arr=v.split(/[\n,]+/)
.map(function(x){return x.trim();})
.filter(function(x){return x.length>10;});
if(arr.length===0){
alert('Key-nya belum diisi');
return;
}
localStorage.setItem('gemini_keys',arr.join("\n"));
document.getElementById('keyInfo').textContent=
'Tersimpan '+arr.length+' Key!';
alert('Berhasil tersimpan '+arr.length+' Key!');
};
document.getElementById('showGeminiBtn').onclick=function(){
var inp=document.getElementById('geminiKey');
inp.type=(inp.type==='password'?'text':'password');
};
document.getElementById('clearGeminiBtn').onclick=function(){
localStorage.removeItem('gemini_keys');
localStorage.removeItem('gemini_key');
document.getElementById('geminiKey').value='';
document.getElementById('keyInfo').textContent=
'Semua Key dihapus.';
};
document.getElementById('hideGeminiBtn').onclick=function(){
document.getElementById('keybox').classList.remove('show');
};
function fmt(n){
if(!isFinite(n))return n;
if(Math.abs(n-Math.round(n))<0.000001)
return Math.round(n);
return Math.round(n*100)/100;
}
function calcMath(q){
var raw=q.trim();
var s=raw.toLowerCase()
.replace(/berapa|hitung|hasil|tolong|jawab/g,'')
.replace(/x/g,'*')
.replace(/×/g,'*')
.replace(/÷/g,'/')
.replace(/:/g,'/')
.replace(/,/g,'.')
.replace(/\s+/g,'')
.replace(/=$/,'');
if(s.includes('=')){
var parts=s.split('=');
var m=parts[0].match(
/^([\-]?\d*\.?\d*)\*?([a-z])(([\+\-]\d*\.?\d*)?)$/);
if(m&&parts[1]!==''&&!isNaN(parseFloat(parts[1]))){
var a=parseFloat(
m[1]===''||m[1]==='-'?(m[1]==='-'?-1:1):m[1]);
var b=parseFloat(m[3]||0);
var c=parseFloat(parts[1]);
var v=(c-b)/a;
return "Oke bestie 😆\n\n"+raw
+"\n\nJawabannya: "+m[2]+" = "+fmt(v)+" ✅";
}
}
if(/^[0-9\.\+\-\*\/\(\)\%\^]+$/.test(s)
&&/[\+\-\*\/\%]/.test(s)
&&s.length>=3&&s.length<30){
try{
var hasil=Function(
'"use strict";return ('
+s.replace(/%/g,'/100')
.replace(/\^/g,'**')+')')();
if(!isFinite(hasil))return null;
return "Siap bestie 😎\n\n"+raw
+" = "+fmt(hasil)+" ✅";
}catch(e){return null;}
}
return null;
}
function offline(q){
var s=q.toLowerCase();
if(s.includes('halo')
||s.includes('hai')
||s.includes('hello'))
return "Halo juga bestieee! 💖 Mau nanya pelajaran apa hari ini?";
if(s.includes('siapa kamu'))
return "Kenalin bestie, aku Shakira AI 💖 Aku Asisten Digital kamu.";
if(s.includes('mimisan'))
return "Duduk tegak, condong ke depan. Pencet cuping hidung 10-15 menit. Napas lewat mulut. Kompres dingin.";
if(s.includes('inflasi'))
return "Inflasi = kenaikan harga umum & terus menerus. Ringan <10%, Sedang 10-30%, Berat 30-100%, Hiper >100%.";
return null;
}
function isErrorText(t){
if(!t)return true;
var x=t.trim().toLowerCase();
if(x.startsWith('{')
&&(x.includes('"status"')
||x.includes('"error"')))return true;
if(x.includes('free limit')
||x.includes('pollinations')
||x.includes('not_found'))return true;
if(x.length<10)return true;
return false;
}
async function askMetaAI(val){
var prompt="Kamu Shakira AI, Asisten Digital yang akrab kayak teman dekat. Jawab bahasa Indonesia santai, lucu dikit. Pertanyaan: "+val;
try{
var res=await fetch(
"https://text.pollinations.ai/"
+encodeURIComponent(prompt));
var txt=await res.text();
if(!isErrorText(txt))return txt;
}catch(e){}
return "Coba lagi ya bestie";
}
async function askGemini(val){
var keys=getKeys();
if(keys.length===0)throw new Error('no_key');
var models=["gemini-2.5-flash","gemini-2.0-flash"];
for(var ki=0;ki<keys.length;ki++){
for(var i=0;i<models.length;i++){
try{
var res=await fetch(
"https://generativelanguage.googleapis.com/v1beta/models/"
+models[i]+":generateContent",
{method:"POST",
headers:{"Content-Type":"application/json",
"x-goog-api-key":keys[ki]},
body:JSON.stringify({contents:[{parts:
[{text:"Kamu Shakira AI, jawab bahasa Indonesia santai, lucu dikit. Pertanyaan: "+val}]}]})});
var data=await res.json();
if(data.error)throw new Error(data.error.message);
var out=data.candidates[0].content.parts[0].text;
if(!isErrorText(out))return out;
}catch(e){}
}
}
throw new Error('gemini_error');
}
async function send(){
var inp=document.getElementById('q');
var val=inp.value.trim();
if(!val)return;
var chat=document.getElementById('chat');
if(val==='gantikey123'){
inp.value='';
document.getElementById('geminiKey').value=getKeysText();
document.getElementById('keyInfo').textContent=
getKeys().length?
'Udah tersimpan '+getKeys().length+' Key.'
:'Belum ada Key.';
document.getElementById('keybox').classList.add('show');
chat.innerHTML+='<div class="msg">Oke, mode admin dibuka ya. Jangan dishare! 🔐</div>';
chat.scrollTop=chat.scrollHeight;
return;
}
if(val==='tutupkunci'){
inp.value='';
document.getElementById('keybox').classList.remove('show');
chat.innerHTML+='<div class="msg">Siap, kotak key udah ditutup lagi, aman! 🔒</div>';
chat.scrollTop=chat.scrollHeight;
return;
}
chat.innerHTML+='<div class="msg me">'+val+'</div>';
inp.value='';
var id='L'+Date.now();
chat.innerHTML+='<div class="msg" id="'+id+'"><div class="typing"><span class="pen">✍️</span><span class="dot"></span><span class="dot d2"></span><span class="dot d3"></span></div></div>';
chat.scrollTop=chat.scrollHeight;
var hitung=calcMath(val);
if(hitung){
document.getElementById(id).innerHTML=
hitung.replace(/\n/g,'<br>');
chat.scrollTop=chat.scrollHeight;
return;
}
var cepat=offline(val);
if(cepat){
document.getElementById(id).innerHTML=
cepat.replace(/\n/g,'<br>');
chat.scrollTop=chat.scrollHeight;
return;
}
try{
var jawaban="";
if(getKeys().length>0){
try{jawaban=await askGemini(val);}
catch(e){jawaban=await askMetaAI(val);}
}else{jawaban=await askMetaAI(val);}
if(isErrorText(jawaban))throw new Error('bad');
document.getElementById(id).innerHTML=
jawaban.replace(/\n/g,'<br>');
}catch(e){
document.getElementById(id).innerHTML=
'Aduh bestie, Shakira lagi istirahat sebentar 😭 Coba lagi 10 detik lagi ya!';
}
chat.scrollTop=chat.scrollHeight;
}
document.getElementById('sendBtn').onclick=send;
document.getElementById('q').onkeypress=function(e){
if(e.key==='Enter')send();
};
document.querySelectorAll('.chip').forEach(function(c){
c.onclick=function(){
document.getElementById('q').value=
c.getAttribute('data-q');
send();
};
});