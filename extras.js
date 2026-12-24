const $=id=>document.getElementById(id);
function hearts(n=14){for(let i=0;i<n;i++){const s=document.createElement('span');s.className='fly';s.textContent=['💗','💖','🎀','❤️'][i%4];s.style.left=Math.random()*92+'vw';s.style.animationDelay=Math.random()*.7+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3400)}}
/* 1) password page */
const PW='ahmed&omnia';
function tryPw(){const v=$('pwInput').value.trim().toLowerCase().replace(/\s+/g,'');
if(v===PW){$('pwErr').textContent='';startAudio();hearts(18);$('pwScreen').classList.add('gone');setTimeout(()=>$('pwScreen').remove(),900)}
else{$('pwErr').textContent='لأ يا قمر، جربي تاني 🙈';const c=$('pwCard');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}}
$('pwBtn').onclick=tryPw;$('pwInput').addEventListener('keydown',e=>{if(e.key==='Enter')tryPw()});
/* 2) the big envelope */
$('envelope').onclick=function(){const e=this,sc=$('envScreen'),at=(ms,fn)=>setTimeout(fn,ms);if(e.classList.contains('pull'))return;e.classList.add('pull');sc.classList.add('opening');
at(900,()=>{e.classList.add('fly');hearts(6)});at(2000,()=>{e.classList.add('open');hearts(12)});at(3600,()=>{sc.classList.add('enter');hearts(24)});at(5200,()=>sc.remove())};
/* 3) the side bear talks every 3 seconds */
const lines=['أحمددد بيحبك ❤️','إنتي أحلى قمر 🌙','فين حضني؟ 🤗','ابتسمي يا بطة 😘','أحمددد مشتاقلك 🥺','إنتي أحلى حاجة في حياته 💞','كل سنة وإنتي طيبة 🎂','ضحكتك بتنوّر الدنيا ✨'];let li=0,bt;
function say(){$('bubble').textContent=lines[li++%lines.length];$('bubble').classList.add('show');clearTimeout(bt);bt=setTimeout(()=>$('bubble').classList.remove('show'),2300)}
$('buddy').onclick=()=>{say();hearts(5)};(function loop(){setTimeout(()=>{if(!$('envScreen')&&!$('pwScreen'))say();loop()},5000+Math.random()*2000)})();
/* 4) memories → finale */
const tiles=[...document.querySelectorAll('[data-memory]')],total=tiles.length,seen=new Set();let done=false;
function prog(){$('progress').textContent=seen.size<total?`فتحتي ${seen.size} / ${total} ذكريات… فيه مفاجأة مستخبية 🎁`:'فتحتيهم كلهم! اقفلي الذكرى وشوفي 🎁'}prog();
tiles.forEach(t=>t.addEventListener('click',()=>{seen.add(t.dataset.memory);t.classList.add('seen');hearts(8);prog()}));
function maybeFinale(){if(seen.size===total&&!done){done=true;$('finale').hidden=false;startWish()}}
function startWish(){hearts(10)}
let wished=false;function blow(){if(wished)return;wished=true;const im=$('finaleImg'),tt=$('finaleTitle');$('blowBtn').hidden=true;$('finaleHint').hidden=true;$('cake').innerHTML='✨✨<br>🎂';hearts(20);
im.style.opacity=0;tt.style.opacity=0;setTimeout(()=>{im.src='images/finale-kiss.jpg';tt.hidden=false;tt.textContent='اتمنيتي إيه يا بطتي؟ 💋 يا أمنيتي الحلوهههههه';im.style.opacity=1;tt.style.opacity=1;hearts(36)},800);
setTimeout(()=>{$('finaleClose').hidden=false},2400)}
$('cake').onclick=blow;$('blowBtn').onclick=blow;
document.querySelectorAll('[data-close]').forEach(e=>e.addEventListener('click',maybeFinale));
document.addEventListener('keydown',e=>{if(e.key==='Escape')maybeFinale()});
$('finaleClose').onclick=()=>$('finale').hidden=true;
document.querySelectorAll('.coupon').forEach(c=>c.onclick=()=>{c.classList.add('used');c.querySelector('small').textContent='اتطلب ✓ أحمددد ملزم بيه';hearts(8)});

/* 5) scratch-off heart */
(function(){const c=$('scratch');if(!c)return;const x=c.getContext('2d',{willReadFrequently:true}),card=$('scratchCard');x.scale(2,2);
const P=new Path2D('M140 238 C12 148 -18 58 48 20 C88 -2 124 18 140 52 C156 18 192 -2 232 20 C298 58 268 148 140 238 Z');
const g=x.createLinearGradient(0,0,280,250);g.addColorStop(0,'#e7c58f');g.addColorStop(.5,'#c28a4e');g.addColorStop(1,'#efd29c');x.fillStyle=g;x.fill(P);
x.fillStyle='#ffffff55';for(let i=0;i<60;i++){x.fillRect((i*53)%280,(i*37)%250,2,2)}
x.fillStyle='#7a1738';x.font='800 22px Cairo,sans-serif';x.textAlign='center';x.fillText('اخدشي هنا 💗',140,128);
function opaque(){const d=x.getImageData(0,0,560,500).data;let n=0;for(let i=3;i<d.length;i+=64){if(d[i]>128)n++}return n}
const base=opaque();let down=false,k=0,done=false;
function pos(e){const r=c.getBoundingClientRect();return[(e.clientX-r.left)*280/r.width,(e.clientY-r.top)*250/r.height]}
function scr(e){if(!down||done)return;const[px,py]=pos(e);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(px,py,17,0,7);x.fill();x.globalCompositeOperation='source-over';
if(++k%8===0&&1-opaque()/base>.5){done=true;card.classList.add('revealed');hearts(24)}}
c.addEventListener('pointerdown',e=>{down=true;c.setPointerCapture(e.pointerId);scr(e)});c.addEventListener('pointermove',scr);
['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,()=>down=false));
})();
