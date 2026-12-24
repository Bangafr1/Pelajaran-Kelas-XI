(function(){
const s=document.createElement("style");
s.textContent=`#sBtn{position:fixed;right:16px;bottom:16px;z-index:99999;background:#7c3aed;color:#fff;border:0;border-radius:999px;padding:13px 18px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.25)}#sPanel{position:fixed;right:16px;bottom:76px;z-index:99999;width:min(92vw,380px);height:min(70vh,560px);background:#fff;border-radius:18px;box-shadow:0 16px 40px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font-family:system-ui}#sHead{background:#7c3aed;color:#fff;padding:14px;font-weight:800;user-select:none}#sHead small{display:block;font-weight:400}#sMsgs{flex:1;overflow-y:auto;padding:12px;background:#f7f5ff}.m{max-width:85%;padding:10px 12px;border-radius:14px;margin:8px 0;white-space:pre-wrap;font-size:14px;line-height:1.45}.me{background:#7c3aed;color:#fff;margin-left:auto}.ai{background:#fff;border:1px solid #e5e0ff}#sForm{display:flex;gap:8px;padding:10px}#sInput{flex:1;border:1px solid #ddd;border-radius:999px;padding:11px 14px}#sSend{background:#7c3aed;color:#fff;border:0;border-radius:999px;padding:0 18px;font-weight:700}#kBox{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:none;align-items:center;justify-content:center;padding:16px}#kCard{background:#fff;border-radius:18px;padding:18px;width:min(92vw,420px);font-family:system-ui}#kArea{width:100%;height:150px;box-sizing:border-box;border:1px solid #ddd;border-radius:12px;padding:10px}.b{width:100%;margin-top:10px;background:#7c3aed;color:#fff;border:0;border-radius:999px;padding:12px;font-weight:700}.b2{background:#eee;color:#333}`;
document.head.appendChild(s);
document.body.insertAdjacentHTML("beforeend",`
<button id="sBtn">💜 Shakira AI</button>
<div id="sPanel">
<div id="sHead">SHAKIRA AI ✨<small>Asisten BUPENA Kelas XI • tap 3x buat setting key</small></div>
<div id="sMsgs"></div>
<form id="sForm"><input id="sInput" placeholder="Tanya Shakira..." autocomplete="off"><button id="sSend">Kirim</button></form>
</div>
<div id="kBox"><div id="kCard">
<h3>🔑 Gemini API Key</h3>
<p>Tempel key AQ. kamu, <b>1 baris 1 key</b></p>
<textarea id="kArea" placeholder="AQ.key1&#10;AQ.key2&#10;AQ.key3&#10;AQ.key4"></textarea>
<button class="b" id="kSave">Simpan Key</button>
<button class="b b2" id="kClose">Tutup</button>
</div></div>`);
const panel=sPanel,msgs=sMsgs,input=sInput;
function add(t,me){const d=document.createElement("div");d.className="m "+(me?"me":"ai");d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
sBtn.onclick=()=>{panel.style.display=panel.style.display==="flex"?"none":"flex";if(!msgs.children.length)add("Hai bestie! 💜 Aku Shakira AI, mau tanya pelajaran apa hari ini?");input.focus()};
let taps=0,timer;
sHead.onclick=()=>{taps++;clearTimeout(timer);timer=setTimeout(()=>taps=0,900);if(taps>=3){taps=0;kArea.value=JSON.parse(localStorage.getItem("shakira_keys")||"[]").join("\n");kBox.style.display="flex"}};
kSave.onclick=()=>{const keys=kArea.value.split(/[\n,]+/).map(k=>k.trim()).filter(Boolean);localStorage.setItem("shakira_keys",JSON.stringify(keys));kBox.style.display="none";add("Key kesimpen bestie ✅ Ada "+keys.length+" key. Sekarang tanya aku ya!")};
kClose.onclick=()=>kBox.style.display="none";
async function ask(message){
const keys=JSON.parse(localStorage.getItem("shakira_keys")||"[]");
if(!keys.length)return"Key belum dimasukin bestie 🥺 Tap SHAKIRA AI di atas 3x cepet ya.";
let err="";
for(const key of keys){
try{
const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify({systemInstruction:{parts:[{text:"Kamu adalah Shakira AI, asisten belajar BUPENA SMA/MA Kelas XI Kurikulum Merdeka. Jawab ramah, santai, bahasa Indonesia, panggil user bestie, emoji secukupnya. Kalau soal hitungan jelaskan step by step. Jawab singkat tapi jelas."}]},contents:[{parts:[{text:message}]}]})});
const d=await r.json();
const reply=d?.candidates?.[0]?.content?.parts?.[0]?.text;
if(reply)return reply;
err=d?.error?.message||"key limit/error";
}catch(e){err=e.message}
}
return"Semua key Shakira lagi limit bestie 🥺 "+err;
}
sForm.onsubmit=async e=>{e.preventDefault();const t=input.value.trim();if(!t)return;input.value="";add(t,true);const l=add("Shakira lagi mikir... 💭");l.textContent=await ask(t);msgs.scrollTop=msgs.scrollHeight};
})();