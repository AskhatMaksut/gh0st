// Фон: сверху вниз падают команды и строки кода
(()=>{
const cv=document.getElementById('rain'),g=cv.getContext('2d'),STEP=22,ROW=19,calm=matchMedia('(prefers-reduced-motion: reduce)');
const LINES=['nmap -sV 10.0.0.0/24','ssh root@10.0.0.66','SELECT * FROM users','hashlib.sha256(password)','cat /var/log/auth.log','GET /admin HTTP/1.1','chmod 600 id_rsa','0x90 0x90 0xCC 0xEB','ACCESS DENIED','tcpdump -i wlan0','openssl rand -hex 32','grep FAIL auth.log','sudo !!','010011010111001011010','iptables -P INPUT DROP','whoami','ACCESS GRANTED'];
const pick=a=>a[Math.floor(Math.random()*a.length)];let cols=[],W=0,H=0,timer=0;
const fresh=(c,start)=>{c.t=pick(LINES);c.v=.35+Math.random()*.65;c.y=start?Math.random()*(H/ROW+c.t.length):-Math.random()*25;return c};
// Буква ведущая почти белая, хвост зеленеет и гаснет к началу строки
function draw(){
 g.clearRect(0,0,W,H);g.font='600 16px ui-monospace,Consolas,monospace';g.textAlign='center';
 cols.forEach((c,i)=>{const head=Math.floor(c.y),n=c.t.length;
  for(let k=0;k<n;k++){const y=(head-k)*ROW;if(y<0||y>H+ROW)continue;g.fillStyle=k?`rgba(57,255,122,${(.95*(1-k/n)**.8).toFixed(2)})`:'rgba(225,255,234,1)';g.fillText(c.t[n-1-k],i*STEP+STEP/2,y)}
 });
}
const tick=()=>{for(const c of cols){c.y+=c.v;if((c.y-c.t.length)*ROW>H)fresh(c)}draw()};
function play(){clearInterval(timer);timer=0;if(!calm.matches&&!document.hidden)timer=setInterval(tick,66)}
function fit(){
 const w=innerWidth,h=innerHeight;if(w===W&&Math.abs(h-H)<120)return;
 W=cv.width=w;H=cv.height=h;const n=Math.ceil(W/STEP);cols=cols.slice(0,n);while(cols.length<n)cols.push(fresh({},true));draw();
}
const mode=()=>cv.classList.toggle('read',!/^#?(home)?$/.test(location.hash));
addEventListener('resize',fit);addEventListener('hashchange',mode);document.addEventListener('visibilitychange',play);calm.onchange=play;
fit();mode();play();
})();
