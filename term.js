// Терминал на главной: понимает команды и открывает разделы сайта
{
const $=i=>document.getElementById(i),T=$('tt'),I=$('ti'),H=[];let h=0;
const say=(t,c)=>{const p=document.createElement('p');p.textContent=t;if(c)p.className=c;T.append(p);T.scrollTop=1e6},go=x=>setTimeout(()=>location.hash=x,250);
const LOGO=`        .-""""-.
       /  _  _  \\
       | (o)(o) |      gh0st lab
       |   __   |      root access: yes
       |  '--'  |      targets: ${ATTACKS.length}
       |        |      lessons: ${LESSONS.length}
       '^v^vv^v^'`;
const list=()=>ATTACKS.map((a,i)=>`  ${i+1}  ${a.t}: ${a.hole.toLowerCase().replace('sql','SQL')}`).join('\n');
const C={
help:()=>say('  ls         список целей\n  hack 3     атаковать цель номер 3\n  learn      уроки\n  boxes      машины с флагами\n  linux      учебный Linux\n  play       игры\n  whoami     кто я\n  rules      кодекс хакера\n  clear      очистить экран'),
ls:()=>say(list()),whoami:()=>say('gh0st. Белый хакер: ломаю только своё и рассказываю, как это починить.'),
rules:()=>say('1. Только свои системы или письменное разрешение.\n2. Нашёл дыру: сообщи владельцу.\n3. Чужие данные не трогай.'),
learn:()=>{say('Открываю уроки…');go('program')},play:()=>{say('Открываю игры…');go('challenges')},linux:()=>{say('Подключаюсь к учебному Linux…');go('shell')},boxes:()=>{say('Загружаю список машин…');go('boxes')},attacks:()=>go('attacks'),clear:()=>T.innerHTML='',
sudo:()=>say('Хорошая попытка.','e'),exit:()=>say('Отсюда не выходят. Шутка: закройте вкладку.'),
hack:n=>{const a=ATTACKS[n-1];if(!a)return say('Какую цель? Например: hack 3\n'+list(),'e');say('Подключаюсь к цели «'+a.t+'»…');go('attack-'+a.id)}};
const run=s=>{s=s.trim();if(!s)return;say('gh0st@lab:~$ '+s,'c');const[c,...a]=s.toLowerCase().split(/\s+/);Object.hasOwn(C,c)?C[c](a[0]):say('Нет такой команды: '+c+'. Введите help.','e')};
const pre=document.createElement('pre');pre.textContent=LOGO;T.append(pre);say('Введите команду или нажмите кнопку ниже.');C.ls();T.scrollTop=0;
$('tf').onsubmit=e=>{e.preventDefault();if(I.value.trim())H.push(I.value);h=H.length;run(I.value);I.value=''};
I.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();h=Math.max(0,Math.min(H.length,h+(e.key==='ArrowUp'?-1:1)));I.value=H[h]||''}};
for(const c of['hack 1','boxes','linux','rules','help']){const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>run(c);$('tch').append(b)}
}
