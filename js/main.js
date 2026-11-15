(function(){
var leaves=[].slice.call(document.querySelectorAll('.leaf')),N=leaves.length,LAST=N-1,step=0;
var book=document.getElementById('book'),nav=document.getElementById('nav'),dots=document.getElementById('dots'),tabs=[].slice.call(document.querySelectorAll('#tabs button'));
leaves.forEach(function(l,i){l.style.zIndex=N-i});
for(var d=0;d<=LAST;d++){(function(d){var e=document.createElement('i');e.title=d?'Spread '+d:'Cover';e.onclick=function(){go(d)};dots.appendChild(e)})(d)}
tabs.forEach(function(t,i){t.onclick=function(){go(i+1)}});
function flip(i,on,delay){setTimeout(function(){var l=leaves[i];l.style.zIndex=100;l.classList.add('turning');l.classList.toggle('flipped',on);
setTimeout(function(){l.style.zIndex=on?i+1:N-i;l.classList.remove('turning')},1150)},delay)}
function go(to){to=Math.max(0,Math.min(LAST,to));if(to===step)return;var from=step,k;step=to;
if(to>from){for(k=from;k<to;k++)flip(k,true,(k-from)*160)}else{for(k=from-1;k>=to;k--)flip(k,false,(from-1-k)*160)}
ui()}
function ui(){book.classList.toggle('open',step>0);nav.style.opacity=step>0?1:0;nav.style.pointerEvents=step>0?'auto':'none';
document.getElementById('prev').disabled=step===0;document.getElementById('next').disabled=step===LAST;
[].forEach.call(dots.children,function(e,i){e.classList.toggle('on',i===step)});tabs.forEach(function(t,i){t.classList.toggle('on',i+1===step)})}
var cover=document.getElementById('cover');
cover.onclick=function(){go(1)};
cover.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go(1)}};
document.getElementById('next').onclick=function(){go(step+1)};
document.getElementById('prev').onclick=function(){go(step-1)};
document.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(step+1);if(e.key==='ArrowLeft')go(step-1)});
function mode(code){document.body.classList.toggle('code',code);document.getElementById('mInk').setAttribute('aria-pressed',!code);document.getElementById('mCode').setAttribute('aria-pressed',code);
var s=document.getElementById('scan');s.classList.remove('run');void s.offsetWidth;s.classList.add('run')}
document.getElementById('mInk').onclick=function(){mode(false)};
document.getElementById('mCode').onclick=function(){mode(true)};
var foil=document.getElementById('foil');
document.addEventListener('pointermove',function(e){document.body.style.setProperty('--lx',e.clientX+'px');document.body.style.setProperty('--ly',e.clientY+'px');foil.style.setProperty('--fx',(e.clientX/innerWidth*100)+'%')});
function fit(){var s=Math.min(1.15,(innerWidth-16)/(360*2+70),(innerHeight-130)/(500+50));document.getElementById('scaler').style.setProperty('--s',s)}
addEventListener('resize',fit);fit();ui();
for(var m=0;m<16;m++){var e=document.createElement('span');e.className='mote';e.style.left=Math.random()*100+'vw';e.style.top=(40+Math.random()*60)+'vh';e.style.animationDuration=(9+Math.random()*10)+'s';e.style.animationDelay=(-Math.random()*12)+'s';document.body.appendChild(e)}
})();
