// Интерактивные схемы в уроках
{
const $=i=>document.getElementById(i),num=(n,a,b,c)=>{const m=n%100,k=n%10;return m>10&&m<20?c:k===1?a:k>1&&k<5?b:c};
// Стойкость пароля: полный перебор при 10 миллиардах проверок в секунду
const COMMON=/kot|cat|pass|парол|qwert|йцук|admin|love|люб|12345|(19|20)\d\d/i;
const pass=()=>{const p=$('pw').value;let a=0;if(/[a-z]/.test(p))a+=26;if(/[A-Z]/.test(p))a+=26;if(/\d/.test(p))a+=10;if(/[а-яё]/.test(p))a+=33;if(/[А-ЯЁ]/.test(p))a+=33;if(/[^a-zA-Zа-яёА-ЯЁ\d]/.test(p))a+=33;
 const s=p?10**(p.length*Math.log10(a||1)-10):0,y=s/31557600,f=(v,...w)=>{v=Math.max(1,Math.round(v));return v.toLocaleString('ru-RU')+' '+num(v,...w)};
 $('pwt').textContent=!p?'Пусто':s<1?'Меньше секунды':s<60?f(s,'секунда','секунды','секунд'):s<3600?f(s/60,'минута','минуты','минут'):s<86400?f(s/3600,'час','часа','часов'):y<1?f(s/86400,'день','дня','дней'):y<1e6?f(y,'год','года','лет'):'Больше миллиона лет';
 $('pwm').textContent=!p?'Введите что-нибудь.':COMMON.test(p)?'Но в нём есть слово, год или ряд, который пробуют первым. На деле его найдут гораздо быстрее.':'Это время полного перебора слабого хеша. Верно только для случайного пароля.'};
$('pw').oninput=pass;pass();
const A='АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',cz=()=>{const k=+$('czs').value;$('czv').textContent=k;$('czo').textContent=[...$('cz').value.toUpperCase().replace(/Ё/g,'Е')].map(c=>A.includes(c)?A[(A.indexOf(c)+k)%32]:c).join('')||'…'};
$('cz').oninput=$('czs').oninput=cz;cz();
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
let turn=0;const hs=async()=>{const n=++turn;if(!window.crypto||!crypto.subtle){$('hm').textContent='Схема работает только при открытии сайта через интернет или локальный сервер.';return}const a=await sha($('h1').value),b=await sha($('h2').value);if(n!==turn)return;const m=(x,y)=>[...x].map((c,i)=>c===y[i]?`<mark>${c}</mark>`:c).join('');$('hx1').innerHTML=m(a,b);$('hx2').innerHTML=m(b,a);const s=[...a].filter((c,i)=>c===b[i]).length;$('hm').textContent=s===64?'Тексты одинаковы, отпечатки тоже.':`Совпало ${s} из 64 знаков, и это просто случайность.`};
$('h1').oninput=$('h2').oninput=hs;hs();
const net=()=>{const n=+$('nm').value,b=[192,168,1,77].map(x=>x.toString(2).padStart(8,'0')).join('');$('nmv').textContent='/'+n;$('nb').innerHTML=[...b].map((c,i)=>`<i class="${i<n?'n':''}">${c}</i>`).join('');const t=2**(32-n);$('nt2').textContent=`Адрес 192.168.1.77/${n}. В сети ${t.toLocaleString('ru-RU')} ${num(t,'адрес','адреса','адресов')}, для устройств ${(t-2).toLocaleString('ru-RU')}.`};
$('nm').oninput=net;net();
}
