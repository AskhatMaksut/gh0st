// Рисунки сайта: враги и обложки игр
const ART=(()=>{
const L='#c8ffd4',D='#7fcf95',S='#3f8f58',R='#3dff7f',RD='#15803d',N='#03150a',B='#0f7a38',W='#21c45d';
const r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,p=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,c=(x,y,q,f,o='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
// Зубцы стены
const teeth=(x,y,w,f,n)=>{const s=w/(n*2-1);let o='';for(let i=0;i<n;i++)o+=r(x+i*2*s,y-26,s,27,f);return o};
const wrap=(b,f,vb='0 0 200 160')=>`<svg viewBox="${vb}" aria-hidden="true">${r(0,0,480,220,f)}${b}</svg>`;
const foes=['',
wrap(r(54,34,92,74,W,'rx="16"')+p('M112 34h18a16 16 0 0 1 16 16v42a16 16 0 0 1-16 16h-18z',B)+r(66,50,68,34,N,'rx="8"')+c(84,67,9,R)+c(116,67,9,R)+r(97,14,6,22,N)+c(100,12,8,R)+r(62,112,76,34,W,'rx="8"')+r(112,112,26,34,B)+r(34,114,22,12,N,'rx="6"')+r(144,114,22,12,N,'rx="6"')+r(80,92,40,7,'#d8ffe1')+r(76,120,48,28,'#d8ffe1','rx="3"')+`<path d="M76 121l24 15 24-15" fill="none" stroke="${N}" stroke-width="3"/>`,'#1f9d4d'),
wrap([[38,120,24],[66,112,26],[96,118,28],[126,104,29]].map(([x,y,q])=>c(x,y,q,'#8dff6b')+p(`M${x} ${y+q}a${q} ${q} 0 0 0 ${q} ${-q}h${-q*.9}z`,RD)).join('')+c(152,66,36,'#8dff6b')+p('M152 102a36 36 0 0 0 36-36h-32z',RD)+c(140,58,11,'#d8ffe1')+c(166,58,11,'#d8ffe1')+c(143,60,5,N)+c(169,60,5,N)+p('M134 78q18 16 38 0l-6 12-6-6-6 9-7-8-6 6z','#d8ffe1')+`<path d="M138 32L128 12M164 32L176 12" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`,'#178a42'),
wrap(p('M100 10C58 10 50 56 48 84C30 98 22 130 18 160H182C178 130 170 98 152 84C150 56 142 10 100 10z',N)+p('M100 10C142 10 150 56 152 84C170 98 178 130 182 160H112z','#020a05')+p('M100 34C74 34 68 62 70 84C80 102 120 102 130 84C132 62 126 34 100 34z','#0a3018')+p('M80 66l16 6-14 6zM120 66l-16 6 14 6z',R)+r(48,122,104,38,'#a6eebb','rx="6"')+r(56,128,88,32,'#1c7a3c','rx="3"')+c(100,144,7,R),'#178a42')];
const mail=(x,y,k)=>r(x,y,150,96,'#d8ffe1','rx="8"')+`<path d="M${x} ${y+4}l75 54 75-54" fill="none" stroke="${N}" stroke-width="6"/>`+c(x+75,y+60,16,k);
const lock=(x,y,f)=>`<path d="M${x+22} ${y+4}v-26a33 33 0 0 1 66 0v26" fill="none" stroke="${N}" stroke-width="15"/>`+r(x,y,110,86,f,'rx="12"')+c(x+55,y+36,12,N)+r(x+50,y+38,10,28,N);
const cv=(b,f)=>wrap(b,f,'0 0 480 220');
const covers={
phish:cv(mail(70,62,B)+mail(260,62,R)+p('M335 0v36','none',`stroke="${N}" stroke-width="5"`)+`<path d="M335 30v26a18 18 0 1 0 36 0" fill="none" stroke="${N}" stroke-width="7"/>`,'#1f9d4d'),
caesar:cv(c(240,110,92,'#d8ffe1')+c(240,110,58,R)+c(240,110,20,N)+[...'АБВГДЕЖЗ'].map((l,i)=>`<text x="${240+75*Math.sin(i*.785)}" y="${120-75*Math.cos(i*.785)}" text-anchor="middle" font-size="30" font-weight="800" fill="${N}" font-family="JetBrains Mono">${l}</text>`).join(''),W),
holes:cv(r(0,170,480,50,'#0a5226')+r(150,40,180,110,N,'rx="8"')+r(162,52,156,86,'#5fe38c')+r(228,150,24,20,N)+r(270,76,60,60,'#e6ff5c')+`<path d="M280 94h40M280 108h28" stroke="${N}" stroke-width="5"/>`+c(290,104,48,'none',`stroke="${R}" stroke-width="10"`)+`<path d="M325 140l40 44" stroke="${R}" stroke-width="16" stroke-linecap="round"/>`,'#178a42'),
wall:cv(r(200,60,80,160,L)+teeth(190,62,100,L,3)+r(250,60,30,160,D)+[60,110,160].map((y,i)=>r(40+i*24,y,60,32,i===1?R:'#d8ffe1','rx="6"')).join('')+r(330,84,60,32,'#d8ffe1','rx="6"')+r(386,150,60,32,'#d8ffe1','rx="6"'),B),
shield:cv(p('M240 24l84 28v62q0 58-84 88q-84-30-84-88V52z','#d8ffe1')+p('M240 24l84 28v62q0 58-84 88z','#8fe8ab')+p('M204 108l28 30 48-62','none',`stroke="${B}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"`)+`<path d="M20 60h90M40 110h80M20 160h90" stroke="${N}" stroke-width="10" stroke-linecap="round"/>`+p('M110 44l28 16-28 16zM120 94l28 16-28 16zM110 144l28 16-28 16z',N),R),
'm-login':cv(p('M180 220V104a60 60 0 0 1 120 0V220z',N)+p('M192 220V106a48 48 0 0 1 96 0V220z',R)+c(268,150,8,N)+[40,90,140].map(x=>c(x,170,16,N)+p(`M${x-24} 220q0-34 24-34t24 34z`,N)).join(''),'#1f9d4d'),
'm-phish':cv(r(110,26,260,170,'#d8ffe1','rx="10"')+r(110,26,260,34,B,'rx="10"')+r(134,80,120,12,N)+r(134,104,200,10,'#a6eebb')+r(134,124,180,10,'#a6eebb')+r(134,150,110,28,R,'rx="6"'),'#178a42'),
'm-shop':cv(r(120,90,240,130,'#d8ffe1')+[0,1,2,3,4,5].map(i=>p(`M${120+i*40} 50h40v48a20 20 0 0 1-40 0z`,i%2?'#d8ffe1':R)).join('')+r(150,140,70,80,N)+r(244,140,90,46,W),B),
'm-vault':cv(r(150,24,180,172,'#a6eebb','rx="14"')+r(166,40,148,140,'#d8ffe1','rx="8"')+c(240,110,44,N)+`<path d="M240 72v76M202 110h76" stroke="#d8ffe1" stroke-width="9"/>`+c(240,110,12,R)+r(172,194,26,16,N)+r(282,194,26,16,N),R),
'm-ransom':cv([80,200,320].map((x,i)=>p(`M${x} 40h56l24 26v114h-80z`,'#d8ffe1')+(i<2?lock(x-14,112,R).replace(/^/,'<g transform="translate('+(x*.45+8)+' 72) scale(.5)">').replace(/$/,'</g>'):r(x+14,90,50,10,B)+r(x+14,114,50,10,B)+r(x+14,138,32,10,B))).join(''),N),
'm-net':cv(`<path d="M240 110L90 60M240 110L90 170M240 110L390 60M240 110L390 170" stroke="${N}" stroke-width="7"/>`+c(240,110,34,B)+[[90,60],[90,170],[390,60]].map(([x,y])=>c(x,y,28,'#d8ffe1')).join('')+c(390,170,28,R)+`<text x="390" y="183" text-anchor="middle" font-size="38" font-weight="900" fill="${N}" font-family="JetBrains Mono">?</text>`,'#1f9d4d')};
return{foes,covers,r,p,c,N,B,W,R,L,D};
})();
