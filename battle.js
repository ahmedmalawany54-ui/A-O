const cv=document.getElementById('arena'),g=cv.getContext('2d'),msg=document.getElementById('battleMessage'),btn=document.getElementById('battleRestart'),hud=document.getElementById('hud');
const G=500;let S,keys={},raf=0,last=0;
const HB=[['أمنية','hp','#ff7aa2'],['أحمد','ahp','#7ee081'],['الوحش','mh','#b35cff'],['طاقة','en','#4cc9f0'],['القاضية','rage','#ffd166']];
hud.innerHTML=HB.map(b=>`<div>${b[0]}<span><i id="h_${b[1]}" style="background:${b[2]}"></i></span></div>`).join('');
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x/3),Math.round(y/3),Math.max(1,Math.round(w/3)),Math.max(1,Math.round(h/3)))};
const blob=(x,y,w,h,c)=>{for(let r=0;r<h;r+=3){const d=(r+1.5-h/2)/(h/2),hw=w/2*Math.sqrt(Math.max(0,1-d*d));R(x+w/2-hw,y+r,hw*2,3,c)}};
function resetBattle(){cancelAnimationFrame(raf);keys={};S={on:false,t:0,x:210,y:0,vy:0,dir:1,hp:100,ahp:100,en:100,rage:0,cd:0,hit:0,inv:0,m:{x:640,hp:100,wind:0,cd:2,flash:0},shots:[],parts:[],shake:0};msg.textContent='أحمد مستنيكي يا بطلة 💗';btn.textContent='ابدئي المعركة';draw()}
function burst(x,y,c,n=14){for(let i=0;i<n;i++)S.parts.push({x,y,vx:(Math.random()-.5)*320,vy:-Math.random()*300,l:.7,c})}
function damage(d,x){const m=S.m;m.hp=Math.max(0,m.hp-d);m.flash=.15;m.x=Math.min(660,m.x+d*1.5);S.rage=Math.min(100,S.rage+d*2.5);S.shake=d/3;burst(x,G-110,'#ffd166');navigator.vibrate&&navigator.vibrate(30)}
function act(k){if(!S.on)return;if(k==='jump'&&S.y===0)S.vy=620;if(S.cd>0)return;const m=S.m,near=Math.abs(m.x-S.x)<130;
if(k==='1'){S.cd=.35;S.hit=.2;if(near)damage(6,m.x-40)}
if(k==='2'){if(S.en<30){msg.textContent='استني طاقتك ترجع!';return}S.en-=30;S.cd=.5;S.hit=.2;S.shots.push({x:S.x+30*S.dir,y:G-95-S.y,v:520*S.dir})}
if(k==='3'){if(S.rage<100){msg.textContent='القاضية لسه بتتشحن… كملي ضرب';return}S.rage=0;S.cd=.8;S.hit=.4;burst(m.x,G-150,'#fff3b0',60);damage(30,m.x);S.shake=16}}
function end(win){S.on=false;msg.textContent=win?'أنقذتي أحمد! بيقولك بحبك يا أمنية ❤️':'أحمد وقع! 😭 اديله بوسة تنقذه بسرعة 💋';btn.textContent=win?'العبي تاني 🎉':'بوسة وإنقاذ أحمد 💋';burst(120,G-100,'#ff6b9d',50)}
function update(d){const m=S.m,rage=m.hp<50?1.5:1;S.t+=d;for(const k of ['cd','hit','inv'])S[k]-=d;m.flash-=d;m.cd-=d;S.en=Math.min(100,S.en+14*d);
const v=(keys.right?1:0)-(keys.left?1:0);if(v){S.dir=v;S.x=Math.max(150,Math.min(680,S.x+v*230*d))}
S.vy-=1700*d;S.y=Math.max(0,S.y+S.vy*d);if(S.y===0)S.vy=0;
const tx=Math.abs(m.x-S.x)<120?S.x:130,dist=Math.abs(m.x-tx);
if(m.wind>0){m.wind-=d;if(m.wind<=0){m.cd=1.6/rage;S.shake=8;if(Math.abs(m.x-S.x)<125&&S.y<60&&S.inv<=0){S.hp-=18;S.inv=.8;S.x=Math.max(150,S.x-60);burst(S.x,G-90,'#ff4d6d')}else if(m.x-120<130){S.ahp-=20;burst(120,G-90,'#ff4d6d')}}}
else if(dist>100)m.x+=Math.sign(tx-m.x)*48*rage*d;else if(m.cd<=0){m.wind=.75/rage;msg.textContent='خلي بالك! هيضرب ❗'}
for(const s of S.shots){s.x+=s.v*d;if(Math.abs(s.x-m.x)<55){s.dead=1;damage(11,s.x)}}S.shots=S.shots.filter(s=>!s.dead&&s.x>0&&s.x<720);
for(const p of S.parts){p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=700*d;p.l-=d}S.parts=S.parts.filter(p=>p.l>0);S.shake*=.88;
if(m.hp<=0)end(true);else if(S.hp<=0||S.ahp<=0)end(false)}
const SK='#f1c9a6',DK='#1e1420';
function person(x,lift,o,fr,punch,dir,down){const b=G-lift-(down?30:0),w=fr?6:-6;R(x-33,G+3,66,6,'#0007');
R(x-15,b-42,12,42+(fr?0:-6),o.pants);R(x+3,b-42,12,42+(fr?-6:0),o.pants);R(x-18,b-6,15,6,'#2b1a22');R(x+3,b-6,15,6,'#2b1a22');
R(x-18,b-87,36,48,o.top);if(o.skirt)R(x-21,b-54,42,24,o.skirt);
R(x-6,b-72,12,6,o.trim);
if(punch){R(x+dir*15-(dir<0?42:0),b-75,42,12,o.top);R(x+dir*(dir>0?54:-54)-6,b-78,15,18,SK)}else{R(x-27,b-84,9,30,o.top);R(x+18,b-84,9,30,o.top);R(x-27,b-54,9,9,SK);R(x+18,b-54,9,9,SK)}
const hx=x-21,hy=b-135;
if(o.hijab){R(hx-3,hy-6,48,60,o.hijab);R(hx+6,hy+9,30,33,SK);R(hx+6,hy+9,30,6,'#c9a97e')}else{R(hx,hy-6,42,15,'#2a1a14');R(hx-6,hy,9,15,'#2a1a14');R(hx+39,hy,9,15,'#2a1a14');R(hx+6,hy+9,30,33,SK);R(hx+6,hy+33,30,9,'#3a2a22')}
const e=dir*3;R(hx+12+e,hy+21,6,6,DK);R(hx+27+e,hy+21,6,6,DK);R(hx+9,hy+30,6,3,'#f08a9a');R(hx+30,hy+30,6,3,'#f08a9a');
if(o.glass){R(hx+9+e,hy+18,12,3,'#222');R(hx+24+e,hy+18,12,3,'#222')}}
function monster(x,m){const b=G,c=m.flash>0?'#fff':'#5b2a86',dk=m.flash>0?'#eee':'#3a1860',w=Math.sin(S.t*6)>0?6:-6,xx=x+(m.wind>0?14:0);
R(xx-72,b+3,144,9,'#0007');R(xx-42,b-48,27,48,dk);R(xx+15,b-48,27,48,dk);R(xx-48,b-9,36,9,dk);R(xx+12,b-9,36,9,dk);
blob(xx-66,b-180,132,138,c);blob(xx-39,b-120,78,66,'#8a54b8');
R(xx-102,b-130-(m.wind>0?60:0),36,18,c);R(xx-108,b-112-(m.wind>0?60:0),18,60,c);R(xx+66,b-120,30,18,c);R(xx+84,b-108,18,54,c);
for(let i=0;i<3;i++){R(xx-114+i*9,b-52-(m.wind>0?60:0)+(i&1)*6,6,15,'#f4e4c8')}
R(xx-60,b-210,12,30,'#e8d6a8');R(xx-69,b-228,9,24,'#e8d6a8');R(xx+42,b-210,12,30,'#e8d6a8');R(xx+54,b-228,9,24,'#e8d6a8');
R(xx-33,b-156,21,15,'#ff3b3b');R(xx+12,b-156,21,15,'#ff3b3b');R(xx-27,b-153,9,9,'#fff');R(xx+18,b-153,9,9,'#fff');R(xx-39,b-171,30,6,dk);R(xx+9,b-171,30,6,dk);
R(xx-30,b-111,60,15,'#240a33');for(let i=0;i<5;i++)R(xx-27+i*12,b-111+(i&1)*6,6,9,'#fff');
if(m.wind>0){R(xx-6,b-318,12,42,'#ffd166');R(xx-6,b-264,12,12,'#ffd166')}}
const HEART=['.XX.XX.','XXXXXXX','XXXXXXX','.XXXXX.','..XXX..','...X...'];
function draw(){if(!S)return;const m=S.m,t=S.t,sk=Math.round(S.shake/3);g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,240,200);g.translate(sk?(Math.random()*sk*2-sk)|0:0,sk?(Math.random()*sk*2-sk)|0:0);
['#0d0b2b','#171040','#241048','#3a1450','#52185a','#6b2150','#85305a','#a04466'].forEach((c,i)=>R(-30,i*60,780,60,c));
for(let i=0;i<40;i++)if((Math.sin(t*2+i)>-.3))R((i*137)%720,(i*61)%330,3,3,'#fff6d8');
blob(540,60,84,84,'#ffedc2');blob(552,66,60,60,'#fff8e0');
for(let i=0;i<14;i++){const h=75+(i*53)%110;R(i*54,420-h,48,h,'#1a1030');for(let y=432-h;y<400;y+=24)R(i*54+9+((i+y)%3)*9,y,6,9,'#ffcf7a')}
R(345,170,12,250,'#120a26');R(333,150,36,21,'#120a26');R(339,108,24,45,'#120a26');R(348,66,6,45,'#120a26');R(327,246,48,12,'#120a26');
R(-30,420,780,60,'#24204a');for(let i=0;i<16;i++){const x=(i*97+t*30)%720;R(x,432+(i*13)%42,30,3,'#ffcf7a66')}
R(-30,480,780,160,'#46283a');R(-30,480,780,6,'#6b4a5a');for(let y=504;y<600;y+=36)R(-30,y,780,3,'#35202c');
R(54,G-165,24,168,'#7a5a4a');R(54,G-165,6,168,'#9a7a64');person(108,0,{top:'#5a1a30',pants:'#222a44',trim:'#5a1a30',glass:1},0,false,1,S.ahp<=0);for(let i=0;i<3;i++)R(75,G-108+i*21,66,6,'#d9b37a');
if(S.inv<=0||Math.floor(t*14)%2)person(S.x,S.y,{hijab:'#d9bfa0',top:'#8a2244',pants:'#e9d3c4',skirt:'#e9d3c4',trim:'#d8ab72'},(keys.left||keys.right)&&!S.y?Math.floor(t*9)%2:0,S.hit>0,S.dir,0);
monster(m.x,m);
for(const s of S.shots)HEART.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='X')R(s.x-12+i*6,s.y-9+j*6,6,6,j<2?'#ff6b9d':'#ff3d7f')}));
for(const p of S.parts)R(p.x,p.y,6,6,p.c);g.restore();
for(const[b,k]of HB.map(x=>[x,x[1]]))document.getElementById('h_'+k).style.width=Math.max(0,k==='mh'?m.hp:S[k])+'%'}
function loop(now){const d=Math.min(.04,(now-last)/1000);last=now;if(document.getElementById('battleScreen').hidden){S.on=false;return}update(d);draw();if(S.on||S.parts.length)raf=requestAnimationFrame(loop)}
btn.onclick=()=>{resetBattle();S.on=true;btn.textContent='ابدئي من جديد';msg.textContent='الوحش جاي! دافعي عن أحمد';last=performance.now();raf=requestAnimationFrame(loop)};
const press=(k,on)=>{keys[k]=on;if(on)act(k)};
document.querySelectorAll('.pad button').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();press(b.dataset.k,true)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>keys[b.dataset.k]=false});
const map={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',' ':'jump',1:'1',2:'2',3:'3'};
for(const ev of ['keydown','keyup'])document.addEventListener(ev,e=>{const k=map[e.key];if(!k||document.getElementById('battleScreen').hidden)return;e.preventDefault();if(!e.repeat)press(k,ev==='keydown')});
