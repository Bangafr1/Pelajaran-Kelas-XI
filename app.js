var grid=document.getElementById('grid');
try{
if(typeof DATA==='undefined'){
grid.innerHTML='<div style="background:#fff;padding:15px;border-radius:12px">ERROR: DATA tidak ketemu.<br>materi.js tidak ke-load / ada error di materi.js</div>';
}else{
grid.innerHTML='';
Object.keys(DATA).forEach(function(k){
var d=DATA[k];
var el=document.createElement('div');
el.className='card';
el.innerHTML='<div><div class=ic>📚</div><b>'+d.t+'</b><br><small>'+d.c+'</small></div><button style="background:'+d.w+'">BUKA →</button>';
el.onclick=function(){
document.getElementById('dTitle').textContent=d.t;
document.getElementById('dBody').innerHTML=d.isi;
document.getElementById('detail').classList.add('show');
};
grid.appendChild(el);
});
}
}catch(e){
grid.innerHTML='<div style="background:#fff;padding:15px;border-radius:12px">ERROR di JS:<br>'+e.message+'</div>';
}
document.getElementById('btnBack').onclick=function(){
document.getElementById('detail').classList.remove('show');
};
document.getElementById('shakiraBtn').onclick=function(){
document.getElementById('ai').classList.add('open');
};
document.getElementById('closeAI').onclick=function(){
document.getElementById('ai').classList.remove('open');
};
document.getElementById('sendBtn').onclick=function(){
var v=document.getElementById('q').value;
document.getElementById('chat').innerHTML+='<div class="msg me">'+v+'</div><div class="msg">Shakira lagi mode debug, grid dulu yang dibenerin ya bestie 💖</div>';
document.getElementById('q').value='';
};