// Звук сайта: всё синтезируется в браузере, готовых записей нет
(()=>{
const KEY='cyber-sound',sel=document.getElementById('snd');
// Движок отделён от страницы, чтобы его можно было проверить без колонок
function engine(ctx){
 const master=ctx.createGain(),comp=ctx.createDynamicsCompressor(),rev=ctx.createConvolver(),wet=ctx.createGain(),music=ctx.createGain(),sig=ctx.createGain();
 const n=Math.floor(ctx.sampleRate*2.6),ir=ctx.createBuffer(2,n,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}
 rev.buffer=ir;wet.gain.value=.35;master.gain.value=1;music.gain.value=0;sig.gain.value=1.1;
 music.connect(master);sig.connect(master);
 const air=ctx.createGain(),hall=ctx.createConvolver(),hw=ctx.createGain();air.connect(music);air.connect(hall);hall.connect(hw).connect(music);hw.gain.value=.5;hall.buffer=ir;sig.connect(rev);rev.connect(wet).connect(master);master.connect(comp).connect(ctx.destination);
 const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 // Одна нота: частота, начало, длина, громкость, тип волны, срез фильтра, частота в конце
 const tone=(out,f,t,len,vol,type='sine',cut=0,to=0,att=.008,hold=0)=>{
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+att);if(hold){g.gain.setValueAtTime(vol,t+hold);g.gain.linearRampToValueAtTime(0,t+len)}else g.gain.exponentialRampToValueAtTime(.0001,t+len);
  if(cut){const q=ctx.createBiquadFilter();q.type='lowpass';q.frequency.value=cut;o.connect(q).connect(g)}else o.connect(g);
  g.connect(out);o.start(t);o.stop(t+len+.05)};
 const hiss=(out,t,len,vol,freq)=>{const s=ctx.createBufferSource(),q=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;q.type='bandpass';q.frequency.value=freq;q.Q.value=1.2;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(q).connect(g).connect(out);s.start(t,Math.random()*.4,len)};
 const metal=(out,t,vol)=>{[211,347,563,887,1319].forEach((f,i)=>tone(out,f,t,1.8/(i*.5+1),vol/(i+1)));hiss(out,t,.12,vol,2600)};
 // Музыка: четыре мелодии. У каждой длина такта и функция, которая играет такт номер k с момента t
 const N=m=>440*2**((m-69)/12);
 const keys=(m,t,len,v)=>{tone(air,N(m),t,len,v,'sine',0,0,.006);tone(air,N(m),t,len*.7,v*.45,'triangle',1400,0,.006);tone(air,N(m+12),t,len*.25,v*.16,'sine',0,0,.004)};
 const pad=(m,t,len,v,cut)=>{for(const d of[.997,1.004])tone(air,N(m)*d,t,len+1.2,v,'sawtooth',cut,0,len*.35,len*.8)};
 // Перегруз для «DDoS-атаки»: звук режется, как на гитарной примочке
 const dirt=ctx.createGain(),ws=ctx.createWaveShaper(),dl=ctx.createBiquadFilter(),dg=ctx.createGain();ws.curve=Float32Array.from({length:1025},(_,i)=>Math.tanh((i/512-1)*7));ws.oversample='2x';dl.type='lowpass';dl.frequency.value=3800;dg.gain.value=.4;dirt.connect(ws).connect(dl).connect(dg).connect(music);
 const TR={
 // DDoS-атака, 150 ударов в минуту. Вступление 8 тактов звучит один раз, дальше круг из 128 тактов: 16 частей по 8, это 3 минуты 25 секунд.
 // Часть: [вид, рифф, ноты баса, рисунок баса]. Вид: 2 удар, 1 передышка (бит не пропадает), 0 разгон
 ddos:{len:1.6,vol:.68,bar(k,t){const s=.1,W=k<8,c=W?k:(k-8)%128,x8=c%8,
  [v,rf,pr,bp]=W?[0,0,0,0]:[[2,1,0,0],[2,1,0,1],[2,2,1,1],[2,2,1,2],[1,4,2,3],[0,0,2,0],[2,3,2,2],[2,3,2,0],[2,0,0,1],[2,1,1,2],[1,5,1,3],[0,0,1,1],[2,4,3,0],[2,2,3,2],[2,3,0,1],[2,1,0,2]][c>>3],
  hit=v===2,rest=v===1,R=[[28,28,31,27],[28,31,33,34],[24,26,28,28],[28,27,24,26]][pr][x8>>1],fill=x8===7&&!W;
  // Рычащий бас: 1 основа, 2 октава, 3 дерзкий полутон, 4 квинта
  const B=[[1,0,1,1,0,1,0,2,1,0,1,0,3,0,2,1],[1,1,0,1,1,0,2,0,1,1,0,1,4,0,3,2],[1,0,0,2,1,0,0,3,1,0,2,0,1,4,2,1],[1,0,0,0,0,0,1,0,1,0,0,0,0,2,0,0]][bp];
  if(!W||k>1)B.forEach((n,i)=>{if(n)tone(dirt,N(R+[0,0,12,13,7][n]),t+i*s,n===1?.13:.1,hit?.5:rest?.34:.24,'sawtooth',hit?480+560*Math.abs(Math.sin((c*16+i)/(9+pr*2))):rest?420:260+x8*50,0,.003)});
  if(hit){for(const i of [[0,4,6,10,14],[0,3,6,10,12],[0,2,6,10,11],[0,3,8,10,14]][(c+bp)%4]){tone(music,170,t+i*s,.2,.55,'sine',0,40,.002);hiss(music,t+i*s,.012,.16,3500)}
   for(const i of fill?[4,8,10,12,13,14,15]:c%4===3?[4,7,12]:[4,12]){hiss(music,t+i*s,.17,.32,1900);hiss(air,t+i*s,.1,.14,4200);tone(music,230,t+i*s,.09,.18,'triangle',0,140,.002)}
   for(let i=0;i<16;i++)hiss(music,t+i*s,i%4===2?.07:.025,i%4===2?.09:.05,9500)}
  // Передышка: ровная бочка и хэты, чтобы музыка не обрывалась
  if(rest){for(let i=0;i<4;i++)tone(music,140,t+i*.4,.2,.42,'sine',0,42,.002);for(let i=0;i<8;i++)hiss(music,t+i*.2+.1,.04,.07,8800);if(c%2)hiss(air,t+1.2,.18,.2,1700)}
  // Разгон: дробь всё чаще
  if(v===0&&x8>3){const n=x8>5?16:8;for(let i=0;i<n;i++)hiss(music,t+i*1.6/n,.06,.06+.03*(x8-4)+.05*i/n,1500+x8*150+i*60)}
  if(v===0&&!W)for(const i of x8>3?[0,4,8,12]:[0,8])tone(music,150,t+i*s,.2,.42,'sine',0,42,.002);
  // Риффы: у каждой части свой
  const M=[[],[[52,0],[52,3],[53,6],[52,8],[58,11],[57,14]],[[64,0],[62,2],[59,4],[64,8],[65,10],[59,13]],[[52,0],[55,2],[58,4],[57,6],[52,8],[52,10],[63,12],[62,14]],[[64,0],[67,6],[65,8],[59,14]],[[71,0],[70,4],[67,8],[64,12]]][rf],sh=pr===2?[-4,-2,0,0][x8>>1]:0;
  if(!(hit&&c%4===3&&c%8!==7))M.forEach(([m,i])=>rest?(tone(air,N(m+sh),t+i*s,.7,.075,'square',1500,0,.006),tone(air,N(m+sh)*1.006,t+i*s+.3,.6,.035,'square',1200,0,.006)):tone(dirt,N(m+sh),t+i*s,.16,.2,'square',2200,0,.003));
  // Пакеты летят в сервер: чем жарче атака, тем плотнее
  const n=hit?14:v===0&&!W?8+x8:7;for(let i=0;i<n;i++)tone(air,[1245,1661,2489,3322][(k*7+i*i*3)%4],t+((k*5+i*11)%32)*.05,.03,hit?.03:.04,'square',6000,0,.001);
  if(W&&k<4)tone(music,N(28),t,1.7,.09,'sine',0,0,.02,1.4);
  if(!W&&x8===0&&hit&&(c===0||[6,12].includes(c>>3))){tone(music,95,t,1.5,.4,'sine',0,26,.002);hiss(air,t,1,.28,900)}}},
 // Спокойный ночной бит: мягкое пианино, тёплый бас, тихие ударные
 night:{len:3.2,bar(k,t){const q=.8,C=[[45,57,60,64,71],[41,57,60,64,67],[48,55,59,64,67],[43,55,59,62,69]][k%4],p=k%16;
  C.slice(1).forEach((m,i)=>{keys(m,t+i*.018,2.6,.075);if(k%2)keys(m,t+q*2.5+i*.018,1,.04)});
  tone(music,N(C[0]),t,q*1.5,.24,'sine',0,0,.02,q);tone(music,N(C[0]),t+q*2.5,q*1.2,.19,'sine',0,0,.02,q*.8);
  if(p>1){for(const x of[0,2.5])tone(music,105,t+x*q,.24,.32,'sine',0,44,.004);for(const x of[1,3])hiss(air,t+x*q,.13,.1,1500);for(let i=0;i<8;i++)hiss(music,t+(Math.floor(i/2)+(i%2?.62:0))*q,.03,i%2?.022:.038,7800)}
  const M=[[[76,0,1.5],[74,1.5,.5],[72,2,1.6]],[[69,.5,1],[72,1.5,2]],[[71,0,1],[67,1,.6],[71,2,1.6]],[[74,.5,1],[69,2,1.8]]][k%4];if(p>3&&p<14)M.forEach(([m,x,l])=>keys(m,t+x*q,l*q+.7,.085))}},
 // Синтвейв: бегущий бас, ровный бит и протяжная мелодия
 neon:{len:2.4,vol:.85,bar(k,t){const e=.3,C=[[40,52,55,59],[36,52,55,60],[43,50,55,59],[38,50,54,57]][Math.floor(k/2)%4],p=k%32;
  C.slice(1).forEach(m=>pad(m,t,2.4,.017,900));
  for(let i=0;i<8;i++){if(p>1)tone(music,N(C[0]+(i%4===3?12:0)),t+i*e,.25,.15,'sawtooth',480,0,.006);tone(air,N(C[1+[0,1,2,1][i%4]]+12),t+i*e,.32,.032,'triangle',2600,0,.005)}
  if(p>3){for(let i=0;i<4;i++)tone(music,125,t+i*.6,.22,.36,'sine',0,45,.003);for(const i of[1,3]){hiss(air,t+i*.6,.2,.15,1700);tone(music,190,t+i*.6,.1,.08,'triangle',0,130,.003)}for(let i=1;i<8;i+=2)hiss(music,t+i*e,.04,.035,8500)}
  const M=[[[71,0,3],[67,3,1]],[[69,0,2],[71,2,2]],[[72,0,3],[71,3,1]],[[67,0,4]],[[74,0,3],[71,3,1]],[[69,0,2],[67,2,2]],[[66,0,2],[69,2,2]],[[64,0,4]]][k%8];
  if(p>7&&p<28)M.forEach(([m,x,l])=>{tone(air,N(m),t+x*.6,l*.6+.3,.048,'sawtooth',1500,0,.03,l*.55);tone(air,N(m)*1.005,t+x*.6,l*.6+.3,.03,'square',1100,0,.03,l*.55)})}},
 // Тишина серверной: долгие аккорды и редкие капли, без ударных
 deep:{len:6,bar(k,t){const C=[[38,57,62,65],[34,58,62,65],[41,57,60,65],[36,55,60,64]][k%4];
  C.slice(1).forEach(m=>pad(m,t,6,.028,520+120*Math.sin(k)));tone(music,N(C[0]),t,7,.17,'sine',0,0,1.5,5);
  const S=[74,77,81,84,79,72,86];for(let i=0;i<4;i++)keys(S[(k*3+i*5)%7],t+.4+i*1.45+(k*i%3)*.12,2.8,.045)}}};
 // Сигналы как у хакерского терминала: щелчки клавиш, писк модема, «доступ открыт» и «доступ закрыт»
 const bits=(t,n,step,vol,lo,hi)=>{for(let i=0;i<n;i++)tone(sig,Math.random()<.5?lo:hi,t+i*step,step*.8,vol,'square',5000,0,.002)};
 const S={
  key:t=>{hiss(sig,t,.018,.1,2600+Math.random()*2600);tone(sig,180+Math.random()*60,t,.02,.05,'square',900,90,.001)},
  tick:t=>{hiss(sig,t,.014,.16,5200);tone(sig,2093,t,.028,.08,'square',6000,0,.001);tone(sig,3136,t+.034,.026,.06,'square',7000,0,.001)},
  run:t=>{tone(sig,1070,t,.09,.1,'square',4000,1270);bits(t+.1,14,.024,.07,1270,2225);hiss(sig,t+.1,.34,.05,2400)},
  done:t=>{tone(sig,1568,t,.05,.1,'square',5000,0,.002);tone(sig,1568,t+.085,.05,.1,'square',5000,0,.002)},
  ok:t=>{bits(t,6,.022,.06,1800,2700);[1046.5,1318.5,2093].forEach((f,i)=>{tone(sig,f,t+.15+i*.075,.12,.13,'square',5200,0,.002);tone(sig,f/4,t+.15+i*.075,.14,.1,'sawtooth',900)})},
  no:t=>{for(const i of[0,.2]){tone(sig,196,t+i,.16,.2,'square',1300,0,.003,.13);tone(sig,207.6,t+i,.16,.2,'square',1300,0,.003,.13);hiss(sig,t+i,.05,.1,700)}},
  level:t=>{tone(sig,220,t,.7,.12,'sawtooth',2600,1760,.02);bits(t,26,.026,.05,1200,2400);[523.3,784,1046.5,1568].forEach((f,i)=>{tone(sig,f,t+.72+i*.08,.6,.11,'square',4200,0,.003);tone(sig,f/2,t+.72+i*.08,.7,.08,'sawtooth',1400)});metal(sig,t+1.04,.1)}};
 return{ctx,master,music,tracks:TR,play:k=>S[k]&&S[k](ctx.currentTime+.01),at:(k,t)=>S[k](t)};
}
window.courseSoundEngine=engine;
const hint=document.getElementById('sndon');
// Кнопка видна, пока браузер не разрешил звук
const tell=()=>{hint.hidden=hush||!loud()||!!E&&E.ctx.state==='running'};
let E=null,timer=0,k=0,next=0,mode='night',last=0,hush=false;const loud=()=>!!mode&&mode!=='off'&&mode!=='sig';
try{mode=localStorage.getItem(KEY)||'night'}catch{}
if(![...sel.options].some(o=>o.value===mode))mode='night';
sel.value=mode;
const plan=()=>{while(next<E.ctx.currentTime+2.5){const T=E.tracks[mode],t=Math.max(next,E.ctx.currentTime+.05);T.bar(k++,t);next=t+T.len}};
function apply(){
 if(mode==='off'){drop();return tell()}
 if(!E){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;E=engine(new C);k=next=0;E.ctx.onstatechange=tell}
 if(!document.hidden&&!hush)E.ctx.resume();
 E.music.gain.setTargetAtTime(loud()?E.tracks[mode].vol||.6:0,E.ctx.currentTime,loud()?.6:.2);
 if(loud()&&!timer){plan();timer=setInterval(()=>{if(E&&E.ctx.state==='running')plan()},500)}
 if(!loud()){clearInterval(timer);timer=0}
 tell();
}
// При смене мелодии старая плавно гаснет вместе со своим движком, чтобы ноты не смешались
const drop=()=>{clearInterval(timer);timer=0;if(E){const c=E.ctx;c.onstatechange=null;E.master.gain.setTargetAtTime(0,c.currentTime,.05);E=null;setTimeout(()=>c.close(),400)}};
sel.onchange=()=>{drop();mode=sel.value;try{localStorage.setItem(KEY,mode)}catch{}apply();if(E)E.play('done')};
// Музыка включена по умолчанию, но браузер обычно разрешает звук только после первого нажатия: пробуем сразу и ждём его
const wake=()=>{if(!hush&&mode!=='off'&&(!E||E.ctx.state!=='running')&&!document.hidden)apply()};
for(const v of['pointerdown','touchend','click','keydown'])addEventListener(v,wake,true);apply();
document.addEventListener('visibilitychange',()=>{if(E)document.hidden||hush?E.ctx.suspend():E.ctx.resume()});
// Пока идёт видеоурок, музыка и сигналы молчат
addEventListener('course:hush',e=>{if(hush===e.detail)return;hush=e.detail;if(E&&!document.hidden)hush?E.ctx.suspend():E.ctx.resume();else if(!hush)wake();tell()});
addEventListener('course:sound',e=>{if(E){last=performance.now();E.play(e.detail)}});
// Щелчки клавиш при вводе команд и кода
let typed=0;document.addEventListener('input',e=>{const n=performance.now();if(E&&n-typed>35&&e.target.matches('textarea,input[type=text],input[type=search]')){typed=n;E.play('key')}});
// Обычные кнопки и ссылки щёлкают, если действие не подало свой сигнал
document.addEventListener('click',e=>{if(E&&e.target.closest('button,a,summary')&&performance.now()-last>60)E.play('tick')});
})();
