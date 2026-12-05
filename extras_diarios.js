/* JULIETH SOFIA | Club de sorpresas diarias
   Agregar despues de mejoras.js y mejoras-hoy.js, antes de </body>.
   No altera los regalos 1-4 ni sus fechas. Funciona sin servicios externos.
*/
(()=>{'use strict';
const $=id=>document.getElementById(id);
const TEST=new URLSearchParams(location.search).get('prueba')==='1';
const now=()=>new Date();
const dayKey=()=>{let d=now();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const inSeason=()=>{if(TEST)return true;let d=now();return d.getFullYear()===2026&&d.getMonth()===11&&d.getDate()>=5&&d.getDate()<=24};
const PRIZES=[
 {emoji:'🍬',name:'Un dulcecito',detail:'Felipe te debe tu dulce favorito.'},
 {emoji:'💋',name:'Cinco besitos',detail:'Un vale por cinco besitos cuando los dos quieran.'},
 {emoji:'🫂',name:'Abrazo largo',detail:'Un abrazo sin afán, de esos que arreglan el día.'},
 {emoji:'🍿',name:'Noche de películas',detail:'Tú eliges la película y preparamos algo rico.'},
 {emoji:'🍦',name:'Cita por helado',detail:'Una salida para comer helado juntos.'},
 {emoji:'☕',name:'Desayuno especial',detail:'Un desayuno preparado o invitado por Felipe.'},
 {emoji:'🎵',name:'Tú eliges la música',detail:'La playlist de nuestro próximo paseo es tuya.'},
 {emoji:'🌹',name:'Una flor',detail:'Una flor real o una sorpresa floral hecha con cariño.'},
 {emoji:'🎲',name:'Plan sorpresa',detail:'Felipe prepara un plan sencillo y te revela cuándo.'},
 {emoji:'📸',name:'Sesión de fotos',detail:'Un ratito para tomar nuevas fotos de nosotros.'},
 {emoji:'🍕',name:'Comida a tu elección',detail:'Escoge una comida para compartir en una fecha acordada.'},
 {emoji:'💌',name:'Carta personalizada',detail:'Una carta escrita por Felipe solo para ti.'}
];
const MISSIONS=[
 'Tomémonos una foto espontánea, sin posar.',
 'Elige una canción que te recuerde a nosotros.',
 'Dime un lugar al que quieras ir conmigo.',
 'Hagamos una llamada de cinco minutos sin hablar de trabajo.',
 'Cuéntame una bobada que te haya hecho reír hoy.',
 'Elijamos juntos una película para otra noche.',
 'Escribamos un deseo para el próximo año.',
 'Busquemos nuestra foto más graciosa.',
 'Dime qué comida quieres que compartamos pronto.',
 'Elijamos una fecha para un plan pequeño.',
 'Recuérdame cuál ha sido tu salida favorita.',
 'Hagamos una lista de tres lugares pendientes.'
];
const QUESTIONS=[
 ['¿Quién dio el primer beso?','Julieth Sofía'],
 ['¿Qué día nos hicimos novios oficialmente?','18 de julio de 2026'],
 ['¿Dónde fue nuestro primer beso?','En el cumpleaños del tío de Felipe'],
 ['¿Qué partido había ese día?','Colombia contra Portugal'],
 ['¿Qué apodo te digo que siempre nos hace sonreír?','Mi terremotico'],
 ['¿Qué lugar iluminado visitamos juntos?','Las luces de Boyacá']
];
const NOTES=['Tu sonrisa me alegra los días normales.','Gracias por aquel primer beso.','Mi princesita, eres mi coincidencia favorita.','Me encanta construir recuerdos contigo.','Un día cualquiera contigo puede volverse especial.','Quiero muchos diciembres más a tu lado.','Mi niña, descansa y cuídate mucho.','Todavía nos quedan muchas aventuras por vivir.'];
const get=(k,def=null)=>{try{let v=localStorage.getItem((TEST?'julieth_TEST_extra_':'julieth_extra_')+k);return v===null?def:JSON.parse(v)}catch{return def}};
const put=(k,v)=>{try{localStorage.setItem((TEST?'julieth_TEST_extra_':'julieth_extra_')+k,JSON.stringify(v))}catch{}};
const pick=(a,seed)=>a[Math.abs(seed)%a.length];
const seed=()=>Number(dayKey().replace(/-/g,''));
function css(){let s=document.createElement('style');s.textContent=`
.jx-dock{position:fixed;left:12px;bottom:12px;z-index:9400;display:flex;flex-direction:column;gap:8px}.jx-launch{border:1px solid #f8d995;border-radius:999px;background:linear-gradient(135deg,#fbe8b7,#e3a857);color:#54152e;padding:12px 17px;box-shadow:0 9px 25px #0007;font:bold 13px Arial;cursor:pointer}.jx-overlay{position:fixed;inset:0;z-index:30000;display:flex;align-items:center;justify-content:center;background:#10040dea;padding:12px}.jx-dialog{position:relative;width:min(800px,100%);max-height:94vh;overflow:auto;background:radial-gradient(circle at top,#873052,#38101f 65%,#1b0710);color:#fff;border:1px solid #f8d995aa;border-radius:28px;padding:26px 19px 32px;text-align:center;box-shadow:0 25px 90px #000b}.jx-dialog h2{font:normal clamp(29px,6vw,46px) Georgia;margin:10px 38px;color:#ffe3a6}.jx-dialog h3{color:#ffe3a6;font:normal 25px Georgia}.jx-dialog p{font:14px/1.7 Arial;color:#ffecf2}.jx-close{position:sticky;top:0;float:right;border:0;border-radius:50%;width:39px;height:39px;background:#ffffff29;color:white;font-size:23px;cursor:pointer}.jx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:11px;margin:19px 0}.jx-card{background:#ffffff13;border:1px solid #ffffff35;border-radius:18px;padding:16px 12px;min-height:110px}.jx-card b{display:block;color:#ffe1a1;margin:7px 0;font:700 14px Arial}.jx-btn{border:1px solid #ffe2a6;border-radius:999px;background:linear-gradient(135deg,#fbe9b8,#dca04d);color:#581832;padding:11px 17px;margin:5px;cursor:pointer;font:bold 13px Arial}.jx-btn:disabled{opacity:.6;cursor:default}.jx-hero{font-size:60px;margin:12px}.jx-wheel{width:min(280px,74vw);height:min(280px,74vw);margin:18px auto;border:8px solid #fbe2a1;border-radius:50%;background:conic-gradient(#d75782 0 45deg,#efb55e 45deg 90deg,#7e2a57 90deg 135deg,#f4dba2 135deg 180deg,#bd4672 180deg 225deg,#e9a65d 225deg 270deg,#792a4b 270deg 315deg,#f2c77b 315deg 360deg);box-shadow:0 12px 35px #0007;display:flex;align-items:center;justify-content:center;transition:transform 3s cubic-bezier(.14,.74,.12,1)}.jx-wheel span{border-radius:50%;width:105px;height:105px;display:grid;place-items:center;background:#fff7e8;color:#69223f;font-size:48px;box-shadow:0 4px 18px #0005}.jx-coupon{max-width:520px;margin:15px auto;padding:23px;border:2px dashed #f6d89a;border-radius:19px;background:#fff9f0;color:#651d3b}.jx-coupon p{color:#651d3b}.jx-coupon h3{color:#651d3b}.jx-small{font:12px Arial!important;color:#f7d4df!important}.jx-progress{height:10px;border-radius:20px;background:#fff2;overflow:hidden}.jx-progress i{display:block;background:#f6d891;height:100%}.jx-flip{cursor:pointer;min-height:95px;display:grid;place-items:center;font-size:31px}.jx-memo{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:440px;margin:20px auto}.jx-memo button{min-height:70px;border:1px solid #f7d89a;border-radius:12px;background:#782b4d;color:white;font-size:30px}.jx-memo button:disabled{background:#a85a79}.jx-sticker{display:inline-block;padding:8px 12px;border-radius:30px;background:#f9e0ab;color:#61203e;margin:5px;font:bold 12px Arial}@media(max-width:600px){.jx-dock{bottom:8px;left:7px}.jx-launch{font-size:11px;padding:10px 12px}.jx-dialog{padding:18px 10px}.jx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;document.head.appendChild(s)}
function render(body){let old=$('jxOverlay');if(old)old.remove();let el=document.createElement('div');el.id='jxOverlay';el.className='jx-overlay';el.innerHTML=`<section class="jx-dialog" role="dialog" aria-modal="true"><button class="jx-close" id="jxClose" aria-label="Cerrar">×</button><h2>El club secreto de mi princesita 🎀</h2><div id="jxContent">${body}</div></section>`;document.body.appendChild(el);$('jxClose').onclick=()=>el.remove();el.addEventListener('click',e=>{if(e.target===el)el.remove()})}
function content(html){$('jxContent').innerHTML=html}
function button(label,action){return `<button class="jx-btn" data-jx="${action}">${label}</button>`}
function bind(){document.querySelectorAll('#jxContent [data-jx]').forEach(el=>el.onclick=()=>acts[el.dataset.jx]?.(el))}
function page(html){content(html);bind()}
function home(){let prize=get('prize_'+dayKey());let done=get('mission_'+dayKey(),false);page(`<p>Todos los días hay una oportunidad de jugar, ganar un detalle y guardar otro recuerdo. ❤️</p><div class="jx-grid"><div class="jx-card"><div class="jx-hero">🎡</div><b>Ruleta diaria</b><p>${prize?'Premio de hoy obtenido':'Un giro nuevo cada día'}</p>${button('Abrir ruleta','wheel')}</div><div class="jx-card"><div class="jx-hero">🎯</div><b>Misión en pareja</b><p>${done?'¡Misión completada!':'Una actividad sencilla para los dos'}</p>${button('Ver misión','mission')}</div><div class="jx-card"><div class="jx-hero">🧠</div><b>Memoria de corazones</b><p>Encuentra las parejas escondidas</p>${button('Jugar','memory')}</div><div class="jx-card"><div class="jx-hero">💌</div><b>Tarjeta sorpresa</b><p>Destapa una frase distinta</p>${button('Destapar','card')}</div><div class="jx-card"><div class="jx-hero">🎟️</div><b>Mis vales</b><p>Premios ganados y pendientes</p>${button('Ver vales','coupons')}</div><div class="jx-card"><div class="jx-hero">🏅</div><b>Nuestros logros</b><p>Recuerdos y pequeñas victorias</p>${button('Ver logros','badges')}</div></div><p class="jx-small">${TEST?'🧪 MODO PRUEBAS: puedes reiniciar la ruleta y los avances de prueba sin afectar premios reales.':''}</p><p class="jx-small">Los premios son detalles simbólicos para coordinar con Felipe. No se canjean automáticamente.</p>`)}
function wheel(){let p=get('prize_'+dayKey());page(`<h3>🎡 Un giro, una sorpresa cada día</h3><p>${p?'Tu premio de hoy ya está guardado.':'Gira y descubre el detalle que Felipe te debe.'}</p><div class="jx-wheel" id="jxWheel"><span>❤️</span></div>${p?coupon(p,false):button('¡Girar ahora!','spin')}<p class="jx-small">La ruleta se reinicia a medianoche según la hora del celular.</p>${TEST?button('Reiniciar giro de prueba','resetSpin'):''}${button('Volver al club','home')}`)}
function coupon(p,show=true){return `<div class="jx-coupon"><div style="font-size:45px">${p.emoji}</div><h3>Vale por: ${p.name}</h3><p>${p.detail}</p><small>Ganado el ${dayKey()}</small></div>${show?button('Ver mis vales','coupons'):''}`}
function mission(){let index=seed()%MISSIONS.length,done=get('mission_'+dayKey(),false);page(`<div class="jx-hero">🎯</div><h3>La misión de hoy</h3><div class="jx-coupon"><p>${MISSIONS[index]}</p></div>${done?'<p>¡Misión marcada como cumplida! 💖</p>':button('¡Misión cumplida!','finishMission')}<p class="jx-small">Se puede hacer cuando ambos tengan tiempo y ganas.</p>${button('Volver al club','home')}`)}
function cards(){let idx=(seed()+get('cardClicks_'+dayKey(),0)*3)%NOTES.length;page(`<div class="jx-hero">💌</div><h3>Un secreto para ti</h3><div class="jx-coupon"><p>${NOTES[idx]}</p></div>${button('Descubrir otra','nextCard')}${TEST?button('Reiniciar giro de prueba','resetSpin'):''}${button('Volver al club','home')}`)}
function coupons(){let all=get('coupons',[]);page(`<h3>🎟️ Tu cajita de premios</h3>${all.length?all.slice().reverse().map(x=>`<div class="jx-coupon"><div style="font-size:36px">${x.emoji}</div><h3>${x.name}</h3><p>${x.detail}</p><small>${x.date} · ${x.redeemed?'Canjeado ❤️':'Pendiente'}</small><br>${!x.redeemed?`<button class="jx-btn" data-jx="redeem" data-id="${x.id}">Marcar como disfrutado</button>`:''}</div>`).join(''):'<p>Tu primer vale aparecerá después de girar la ruleta.</p>'}${button('Volver al club','home')}`);bind()}
function badges(){let all=get('coupons',[]),missions=get('missionsCount',0),games=get('gamesCount',0);page(`<div class="jx-hero">🏅</div><h3>Nuestras pequeñas victorias</h3><div class="jx-grid"><div class="jx-card"><b>🎡 Aventurera</b><p>${all.length} premios ganados</p></div><div class="jx-card"><b>🎯 Compañera de planes</b><p>${missions} misiones cumplidas</p></div><div class="jx-card"><b>🧠 Reina de los recuerdos</b><p>${games} juegos de memoria completados</p></div><div class="jx-card"><b>❤️ Mi princesita</b><p>Insignia especial de Julieth Sofía</p></div></div>${button('Volver al club','home')}`)}
let memory=[];let flipped=[];let busy=false;let matched=0;
function memoryStart(){let symbols=['🌻','❤️','🎀','💋','🍬','🎄'];memory=[...symbols,...symbols].map((x,i)=>({id:i,v:x}));for(let i=memory.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[memory[i],memory[j]]=[memory[j],memory[i]]}flipped=[];matched=0;busy=false;memoryDraw()}
function memoryDraw(){page(`<h3>🧠 Encuentra las parejas</h3><p>Descubre dos cartas iguales.</p><div class="jx-memo">${memory.map((x,i)=>`<button data-jx="flip" data-i="${i}" ${x.done?'disabled':''}>${x.done||flipped.includes(i)?x.v:'❔'}</button>`).join('')}</div><p>${matched} de 6 parejas encontradas</p>${matched===6?'<div class="jx-coupon"><h3>¡Ganaste! ❤️</h3><p>Otro recuerdo bonito para guardar.</p></div>':''}${button('Reiniciar','memory')}${button('Volver al club','home')}`);bind()}
const acts={home, wheel,mission,memory:memoryStart,card:cards,coupons,badges,
 resetSpin(){if(!TEST)return;localStorage.removeItem('julieth_TEST_extra_prize_'+dayKey());wheel()},
 spin(){if(get('prize_'+dayKey()))return wheel();let b=document.querySelector('[data-jx="spin"]');b.disabled=true;let index=Math.floor(Math.random()*PRIZES.length);let el=$('jxWheel');el.style.transform=`rotate(${1440+index*30}deg)`;setTimeout(()=>{let p={...PRIZES[index],id:Date.now()+'_'+Math.random().toString(36).slice(2),date:dayKey(),redeemed:false};put('prize_'+dayKey(),p);let list=get('coupons',[]);list.push(p);put('coupons',list);page(`<div class="jx-hero">🎉</div><h3>¡Te ganaste una sorpresa!</h3>${coupon(p)}${button('Volver al club','home')}`)},3100)},
 finishMission(){if(!get('mission_'+dayKey(),false)){put('mission_'+dayKey(),true);put('missionsCount',get('missionsCount',0)+1)}mission()},
 nextCard(){put('cardClicks_'+dayKey(),get('cardClicks_'+dayKey(),0)+1);cards()},
 redeem(b){let id=b.dataset.id,all=get('coupons',[]),item=all.find(x=>x.id===id);if(item&&!item.redeemed&&confirm('¿Ya disfrutaron este premio juntos?')){item.redeemed=true;put('coupons',all)}coupons()},
 flip(b){if(busy)return;let i=Number(b.dataset.i);if(memory[i].done||flipped.includes(i)||flipped.length>=2)return;flipped.push(i);memoryDraw();if(flipped.length===2){let [a,c]=flipped;if(memory[a].v===memory[c].v){memory[a].done=memory[c].done=true;matched++;flipped=[];if(matched===6)put('gamesCount',get('gamesCount',0)+1);memoryDraw()}else{busy=true;setTimeout(()=>{flipped=[];busy=false;if($('jxOverlay'))memoryDraw()},850)}}}
};
function init(){css();let dock=document.createElement('div');dock.className='jx-dock';dock.id='jxDock';dock.innerHTML='<button class="jx-launch" id="jxLaunch">🎡 Mi sorpresa diaria'+(TEST?' · 🧪 PRUEBAS':'')+'</button>';document.body.appendChild(dock);$('jxLaunch').onclick=()=>{if(!inSeason()){render(`<p>🎀 Las sorpresas diarias estarán disponibles del 5 al 24 de diciembre de 2026.</p><p>El primer giro se abre el 5 de diciembre a las 12:00 a. m.</p>`);return}render('');home()};}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
