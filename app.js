// app.js FINAL BUPENA + SHAKIRA AI CARA 1
const GEMINI_KEYS=[
"AQ.KEY_1_KAMU",
"AQ.KEY_2_KAMU",
"AQ.KEY_3_KAMU",
"AQ.KEY_4_KAMU"
];
(function(){
var grid=document.getElementById('grid'),view=document.getElementById('view'),home=document.getElementById('home'),searchInput=document.getElementById('search'),chatBox=document.getElementById('chatBox'),chatInput=document.getElementById('chatInput'),sendBtn=document.getElementById('sendBtn'),fotoInput=document.getElementById('fotoInput');
var DATA_OK=(typeof DATA!=='undefined'&&DATA),fotoBase64=null,fotoType='image/jpeg';
function clean(s){return String(s||'').replace(/•\s*Komplit/g,'').replace(/—\s*Komplit/g,'').replace(/Komplit/g,'');}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function addMsg(html,who){var d=document.createElement('div');d.className='msg '+who;d.innerHTML=html;chatBox.appendChild(d);chatBox.scrollTop=chatBox.scrollHeight;return d;}
function showThinking(){return addMsg('<img class="think-logo" src="shakira.jpg" onerror="this.src=\'https://cdn-icons-png.flaticon.com/512/4140/4140048.png\'"> <span class="thinking"><i></i><i></i><i></i></span> Shakira lagi mikir...','ai');}
async function tanyaGemini(q){
var keys=GEMINI_KEYS.filter(function(k){return k&&k.indexOf('KEY_')===-1;});
if(!keys.length)return 'Key AQ. belum diganti di app.js bestie 🥺';
var parts=[{text:q||'Jelaskan foto soal ini step by step'}];
if(fotoBase64)parts.push({inlineData:{mimeType:fotoType,data:[STRIPPED]
var err='';
for(var i=0;i<keys.length;i++){
try{
var r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/g