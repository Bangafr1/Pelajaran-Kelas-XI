‎<!DOCTYPE html>
‎<html lang="id">
‎<head>
‎<meta charset="UTF-8">
‎<meta name="viewport" content="width=device-width, initial-scale=1.0">
‎<title>BUPENA Kelas XI</title>
‎<style>
‎*{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',Arial,sans-serif}
‎body{background:#f1f2f6;color:#222;padding-bottom:20px}
‎header{background:linear-gradient(180deg,#ff7a00,#ff5e00);color:#fff;text-align:center;padding:18px 14px 20px;border-radius:0 0 18px 18px}
‎header h1{font-size:28px;letter-spacing:4px}
‎header p{font-size:12px;opacity:.95;line-height:1.5}
‎.shakira-banner{display:flex;align-items:center;gap:12px;background:#ffe0ec;border:2px solid #ffb3c8;border-radius:16px;padding:10px 12px;margin:12px 10px 0;cursor:pointer;overflow:hidden}
‎.foto-wrap{position:relative;width:58px;height:58px;flex-shrink:0}
‎.foto-wrap img{width:58px;height:58px;border-radius:50%;object-fit:cover;border:3px solid #ff2e88;background:#fff;position:relative;z-index:2}
‎.love{position:absolute;font-size:14px;animation:fly 2.2s infinite;z-index:1;opacity:0}
‎.love:nth-child(2){left:-4px;top:-6px;animation-delay:.2s}
‎.love:nth-child(3){right:-4px;top:6px;animation-delay:.6s}
‎.love:nth-child(4){left:8px;bottom:-6px;animation-delay:1s}
‎@keyframes fly{0%{transform:translateY(8px) scale(.6);opacity:0}30%{opacity:1}100%{transform:translateY(-18px) scale(1.2);opacity:0}}
‎.shakira-banner .txt{flex:1;text-align:left;overflow:hidden}
‎.shakira-banner h2{color:#e60023;font-size:20px}
‎.marquee{overflow:hidden;white-space:nowrap}
‎.marquee span{display:inline-block;color:#c084fc;font-weight:900;font-size:16px;animation:jalan 10s linear infinite}
‎@keyframes jalan{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
‎.globe-btn{flex-shrink:0;display:flex;align-items:center;justify-content:center}
‎.globe{font-size:34px;line-height:1;display:inline-block;animation:putar 3s linear infinite}
‎@keyframes putar{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
‎.search{max-width:720px;margin:12px 10px 0;background:#fff;border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:8px;box-shadow:0 2px 8px rgba(0,0,0,.08)}
‎.search input{flex:1;border:none;outline:none;font-size:14px}
‎.search button{border:none;background:#eee;width:28px;height:28px;border-radius:8px;font-weight:800}
‎.wrap{max-width:720px;margin:12px auto;padding:0 10px}
‎.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
‎.card{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.06);display:flex;flex-direction:column;text-align:center}
‎.card .ico{font-size:28px;padding:12px 6px 2px}
‎.card h3{font-size:12px;line-height:1.3;padding:0 6px;min-height:32px}
‎.card p{font-size:11px;color:#888;padding:0 6px 8px;min-height:26px}
‎.card button{border:none;color:#fff;font-weight:800;font-size:12px;padding:9px 0;width:100%;cursor:pointer;margin-top:auto}
‎.box{background:#fff;border-radius:14px;padding:14px;margin-bottom:12px}
‎.box h4{margin-bottom:8px;font-size:16px}
‎.box p{font-size:14px;line-height:1.7;margin:6px 0}
‎.kunci{color:#e53935;font-weight:800}
‎.chat{position:fixed;left:10px;right:10px;bottom:14px;max-width:720px;margin:auto;background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.25);display:none;z-index:60;overflow:hidden}
‎.chat-head{background:linear-gradient(135deg,#7b2ff7,#ff2e88);color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center}
‎.chat-head button{background:#fff;border:none;padding:6px 10px;border-radius:8px;font-weight:700}
‎#chatBox{height:280px;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
‎.msg{max-width:85%;padding:10px 12px;border-radius:14px;font-size:14px;line-height:1.5;word-wrap:break-word}
‎.msg.user{align-self:flex-end;background:#7b2ff7;color:#fff}
‎.msg.ai{align-self:flex-start;background:#f0f0f5}
‎.think-logo{width:34px;height:34px;border-radius:50%;object-fit:cover;border:2px solid #ff2e88;animation:mikir 1s ease-in-out infinite;vertical-align:middle}
‎@keyframes mikir{0%,100%{transform:rotate(-10deg) scale(1)}50%{transform:rotate(10deg) scale(1.15)}}
‎.thinking{display:inline-flex;gap:4px;align-items:center;vertical-align:middle;margin:0 4px}
‎.thinking i{width:8px;height:8px;border-radius:50%;background:#ff2e88;display:inline-block;animation:lompat .8s infinite}
‎.thinking i:nth-child(2){animation-delay:.15s;background:#7b2ff7}
‎.thinking i:nth-child(3){animation-delay:.3s;background:#ff8c00}
‎@keyframes lompat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
‎.chat-input{display:flex;gap:8px;padding:10px;border-top:1px solid #eee}
‎.chat-input input[type=text]{flex:1;border:1px solid #ddd;border-radius:999px;padding:10px 12px;outline:none;min-width:0}
‎.chat-input button{background:#7b2ff7;color:#fff;border:none;padding:10px 14px;border-radius:999px;font-weight:700}
‎.footer{text-align:center;margin:18px 0 8px}
‎.footer .wa{display:inline-block;background:#22c55e;color:#fff;padding:10px 18px;border-radius:999px;font-weight:700;font-size:14px;text-decoration:none}
‎.footer p{font-size:13px;color:#777;margin-top:8px}
‎.footer b{color:#e53935}
‎</style>
‎</head>
‎<body>
‎<header><h1>BUPENA</h1><p>Buku Pendamping Siswa • SMA / MA Kelas XI<br>Kurikulum Merdeka • Rangkuman Lengkap</p></header>
‎
‎<div class="shakira-banner" onclick="toggleChat()">
‎<div class="foto-wrap"><span class="love">💖</span><span class="love">💕</span><span class="love">💖</span><img src="shakira.jpg" onerror="this.src='https://cdn-icons-png.flaticon.com/512/4140/4140048.png'"></div>
‎<div class="txt"><h2>SHAKIRA AI</h2><div class="marquee"><span>💬 Tanya Shakira Sekarang 💬 Tanya Shakira Sekarang 💬</span></div></div>
‎<div class="globe-btn"><span class="globe">🌍</span></div>
‎</div>
‎
‎<div class="search"><span>🔍</span><input id="search" placeholder="Cari buku..."><button onclick="document.getElementById('search').value='';document.getElementById('search').dispatchEvent(new Event('input'))">✕</button></div>
‎<div class="wrap" id="home"><div class="grid" id="grid"></div></div>
‎<div class="wrap" id="view" style="display:none"></div>
‎<div class="footer"><a class="wa" href="https://wa.me/6285886601086">💬 Contact Support : 085886601086</a><p>Created by : <b>Bang Afri @2026</b></p></div>
‎
‎<div class="chat" id="chatPanel">
‎<div class="chat-head"><span>💖 Shakira AI</span><button onclick="toggleChat()">✕</button></div>
‎<div id="chatBox"><div class="msg ai">Halo bestie! 💖 Aku Shakira! Mau belajar apa hari ini?</div></div>
‎<div class="chat-input">
‎<label style="background:#eee;padding:10px;border-radius:999px;cursor:pointer">📷<input type="file" id="fotoInput" accept="image/*" style="display:none"></label>
‎<input type="text" id="chatInput" placeholder="Tanya Shakira...">
‎<button type="button" id="sendBtn">Kirim</button>
‎</div>
‎</div>
‎
‎<script>
‎function toggleChat(){var p=document.getElementById('chatPanel');p.style.display=(p.style.display==='block')?'none':'block';if(p.style.display==='block')document.getElementById('chatInput').focus();}
‎</script>
‎<script src="materi.js"></script>
‎<script src="app.js"></script>
‎</body>
‎</html>
‎