const A={Sun:46.07056,Moon:4.17861,Mercury:53.66417,Venus:72.86111,Mars:17.045,Uranus:296.32889,Pluto:236.99639};
const B={Sun:193.33528,Moon:27.12417,Mercury:201.45611,Venus:187.28806,Mars:149.565,Uranus:308.87028,Pluto:246.01417};
const mapData={
 affinity:{a:'Venus',b:'Sun',aName:'Венера Лизы',bName:'Солнце Кати',aspect:'Тригон',orb:'0°28′',color:'#654271',text:'Естественная симпатия и удовольствие от того, какая другая есть.'},
 emotion:{a:'Uranus',b:'Moon',aName:'Уран Лизы',bName:'Луна Кати',aspect:'Квадрат',orb:'0°48′',color:'#9c4a31',text:'Свобода и эмоциональная определённость иногда нужны в разный момент.'},
 conflict:{a:'Pluto',b:'Mars',aName:'Плутон Лизы',bName:'Марс Кати',aspect:'Квадрат',orb:'2°34′',color:'#9c4a31',text:'Сильная взаимная активизация. Важно сохранять право каждой решать.'}
};
const polar=(angle,r)=>{const a=(angle+90)*Math.PI/180;return [210+Math.cos(a)*r,210-Math.sin(a)*r]};
function renderMap(key){
 const d=mapData[key],pa=polar(A[d.a],135),pb=polar(B[d.b],172);
 let ticks='';for(let i=0;i<72;i++){const p=polar(i*5,187),q=polar(i*5,i%6===0?197:191);ticks+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#b6a3c4" stroke-width="${i%6===0?1.2:.65}"/>`}
 let dots='';for(const [set,r,c] of [[A,135,'#654271'],[B,172,'#9c4a31']])for(const [name,v]of Object.entries(set)){const p=polar(v,r);dots+=`<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="${c}" opacity=".55"/>`}
 document.getElementById('aspect-map').innerHTML=`<svg viewBox="0 0 420 420" aria-hidden="true"><circle cx="210" cy="210" r="198" fill="none" stroke="#cfc0da" stroke-width=".7"/>${ticks}<circle cx="210" cy="210" r="172" fill="none" stroke="#c5afcf" stroke-width=".7"/><circle cx="210" cy="210" r="135" fill="none" stroke="#c5afcf" stroke-width=".7"/>${dots}<line class="aspect-chord" x1="${pa[0]}" y1="${pa[1]}" x2="${pb[0]}" y2="${pb[1]}" stroke="${d.color}" stroke-width="1.7"/><circle cx="${pa[0]}" cy="${pa[1]}" r="7" fill="#654271" stroke="#ede6f5" stroke-width="3"/><circle cx="${pb[0]}" cy="${pb[1]}" r="7" fill="#9c4a31" stroke="#ede6f5" stroke-width="3"/><rect x="143" y="170" width="134" height="79" fill="#ede6f5"/><text x="210" y="200" text-anchor="middle" class="map-orb">${d.orb}</text><text x="210" y="226" text-anchor="middle" class="map-label">${d.aspect.toLowerCase()}</text><text x="210" y="272" text-anchor="middle" class="map-label">Лиза × Катя</text></svg>`;
 document.getElementById('aspect-map').setAttribute('aria-label',`${d.aName}, ${d.bName}: ${d.aspect.toLowerCase()}, орбис ${d.orb}.`);
 document.getElementById('map-caption').innerHTML=`<strong>${d.aName} · ${d.bName}</strong><p>${d.text}</p>`;
 document.querySelectorAll('[data-map]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.map===key)));
}
document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',()=>renderMap(b.dataset.map)));
renderMap('affinity');

const aspects=[
 ['Венера','Тригон','Солнце','0°28′','support'],
 ['Венера','Тригон','Венера','5°34′','support'],
 ['Венера','Тригон','Уран','3°59′','support'],
 ['Луна','Тригон','Плутон','1°50′','support'],
 ['Меркурий','Секстиль','Юпитер','3°13′','support'],
 ['Солнце','Секстиль','Юпитер','4°23′','support'],
 ['Луна','Оппозиция','Венера','3°07′','tension'],
 ['Уран','Квадрат','Луна','0°48′','tension'],
 ['Нептун','Квадрат','Луна','3°49′','tension'],
 ['Нептун','Квадрат','Меркурий','1°52′','tension'],
 ['Уран','Квадрат','Меркурий','4°52′','tension'],
 ['Марс','Оппозиция','Меркурий','4°25′','tension'],
 ['Марс','Оппозиция','Солнце','3°43′','tension'],
 ['Плутон','Квадрат','Марс','2°34′','tension'],
 ['Юпитер','Квадрат','Уран','0°06′','tension'],
 ['IC','Соединение','Сатурн','0°41′','context'],
 ['Марс','Соединение','MC','3°58′','context'],
 ['Солнце','Оппозиция','Хирон','2°13′','tension']
];
const shape={Тригон:'<path d="M6.5 2L12 12H1z"/>',Квадрат:'<rect x="2" y="2" width="9" height="9"/>',Оппозиция:'<circle cx="3" cy="10" r="2.2"/><circle cx="10" cy="3" r="2.2"/><path d="M4.6 8.4l3.8-3.8"/>',Секстиль:'<path d="M6.5 1v11M1.5 3.8l10 5.4M1.5 9.2l10-5.4"/>',Соединение:'<circle cx="4" cy="9" r="3"/><path d="M6 7l5-5M8 2h3v3"/>'};
document.getElementById('aspects-body').innerHTML=aspects.map(([a,type,b,orb,group])=>`<tr data-kind="${group}"><td>${a}</td><td><span class="aspect-type type-${group}"><svg viewBox="0 0 13 13" aria-hidden="true">${shape[type]}</svg>${type}</span></td><td>${b}</td><td>${orb}</td></tr>`).join('');
function filterAspects(key){let count=0;document.querySelectorAll('[data-kind]').forEach(r=>{r.hidden=key!=='all'&&r.dataset.kind!==key;if(!r.hidden)count++});document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===key)));document.getElementById('results-count').textContent=`Показано ${count} из ${aspects.length} связей`}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>filterAspects(b.dataset.filter)));
filterAspects('all');
document.getElementById('print-button').addEventListener('click',()=>window.print());
let scheduled=false;function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;document.getElementById('reading-progress').style.width=`${max>0?Math.min(100,window.scrollY/max*100):0}%`;scheduled=false}
window.addEventListener('scroll',()=>{if(!scheduled){requestAnimationFrame(updateProgress);scheduled=true}},{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
const chapterLinks=[...document.querySelectorAll('.contents nav a')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(!visible.length)return;chapterLinks.forEach(link=>{const active=link.hash===`#${visible[0].target.id}`;link.classList.toggle('is-active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})},{rootMargin:'-145px 0px -55% 0px',threshold:0});chapterLinks.forEach(link=>{const target=document.querySelector(link.hash);if(target)observer.observe(target)})}
function revealSource(){if(location.hash==='#source'){const detail=document.querySelector('#source details');detail.open=true;requestAnimationFrame(()=>document.getElementById('source').scrollIntoView())}}
window.addEventListener('hashchange',revealSource);revealSource();
