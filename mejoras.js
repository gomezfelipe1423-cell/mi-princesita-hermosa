/* JULIETH SOFIA - ADViento EXPERIENCIAS 2026
   Sustituye mejoras.js. Mantiene intactos los dias 1-4.
   No necesita internet. Archivos multimedia opcionales en la carpeta del HTML.
*/
(()=>{'use strict';
const YEAR=2026,MONTH=11;
const TEST = false;
const KEY=TEST?'julieth_vistas_PRUEBA':'julieth_vistas_2026';
const $=id=>document.getElementById(id);
const media=(name,kind='img')=>kind==='video'?`<video controls playsinline preload="metadata" src="${name}"></video>`:`<img loading="lazy" src="${name}" alt="Nuestro recuerdo" onerror="this.closest('.js-media').style.display='none'">`;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const assets={5:['dia5.jpg','foto5-2.jpg','foto5-3.jpg','foto5-4.jpg','foto5-5.jpg'],6:['video6.mp4'],9:['dia9.jpg'],13:['dia13.jpg','foto13-2.jpg','foto13-3.jpg'],15:['dia15.jpg'],16:['video16.mp4'],18:['video18.mp4','dia18.jpg'],21:['audio21.mp3'],22:['video22.mp4'],23:['dia23.jpg'],24:['video24.mp4','portada-nueva.jpg']};
const titles={5:'Nuestro pequeño museo',6:'Un recuerdo que se mueve',7:'Una luz por nosotros',8:'¿Cuánto recuerdas?',9:'El recuerdo escondido',10:'La ruleta del amor',11:'Cien razones para sonreír',12:'Nuestro mapa de sueños',13:'Las fotos que abrazan',14:'Un jardín de palabras',15:'El rompecabezas de nosotros',16:'Dos bobitos enamorados',17:'Una carta que se descubre',18:'Cinco meses: nuestra película',19:'El espejo de mi princesita',20:'La cuenta regresiva de tu día',21:'Una noche para descansar',22:'Feliz cumpleaños, Julieth',23:'Nuestra coincidencia favorita',24:'El regalo que sigue creciendo'};
const lines=['Me encanta compartir mis días contigo.','Tu sonrisa es uno de mis recuerdos favoritos.','Gracias por aquel primer beso.','Mi princesita, qué bonito coincidir contigo.','Quiero seguir conociendo lugares a tu lado.','Hasta un día normal se vuelve especial contigo.','Mi niña, mereces descansar y sentirte querida.','Eres mi cielito y mi terremotico.','Quiero guardar nuestras risas para siempre.','Cada 18 tiene una historia que contar.','Gracias por cuidarnos en las cosas pequeñas.','Todavía nos quedan muchas aventuras.'];
const quiz=[['¿Quién tomó la iniciativa del primer beso?',['Felipe','Julieth','Los dos'],1,'¡Sí! Julieth dio ese primer paso inolvidable.'],['¿Dónde ocurrió?',['En el cumpleaños del tío de Felipe','En el trabajo','En un parque'],0,'Ese cumpleaños se volvió un recuerdo para siempre.'],['¿Qué partido había ese día?',['Colombia y Portugal','Colombia y Brasil','España y Portugal'],0,'¡Exactamente!'],['¿Qué día comenzaron oficialmente?',['18 de julio de 2026','18 de junio de 2026','22 de julio de 2026'],0,'¡Nuestro 18!'],['¿Cuál es uno de los apodos de Julieth?',['Mi terremotico','Mi estrellita polar','Mi pingüino'],0,'¡Mi terremotico!']];
let state={n:0,quiz:0,score:0,spin:0,puzzle:[],puzzleSelected:null};
function date(n){return new Date(YEAR,MONTH,n,0,0,0,0)}
function unlocked(n){
    return new Date() >= date(n);
}
function seen(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
function mark(n){let s=seen();if(!s.includes(n)){s.push(n);localStorage.setItem(KEY,JSON.stringify(s))}}
function style(){let el=document.createElement('style');el.textContent=`
.js-top{max-width:1050px;margin:20px auto 28px;padding:20px;border:1px solid #e9c87e70;border-radius:24px;background:linear-gradient(135deg,#67203b99,#25101baa);text-align:center;box-shadow:0 15px 40px #0004}.js-top h3{color:#f5d47f;font:28px Georgia;margin:4px 0 9px}.js-top p{font:14px/1.6 Arial;color:#f7e6ed;margin:7px}.js-count{font:700 22px Arial;color:#f8dfa1}.js-progress{height:9px;border-radius:30px;background:#ffffff22;overflow:hidden;margin:12px auto;max-width:500px}.js-progress i{display:block;height:100%;background:linear-gradient(90deg,#db5e86,#f5d47f)}.js-today{box-shadow:inset 0 0 0 3px #ffdf89,0 0 28px #e7bc6d66!important}.js-locked{opacity:.72;filter:saturate(.65)}
.js-modal{position:fixed;inset:0;z-index:25000;display:flex;align-items:center;justify-content:center;background:#080208eF;padding:12px}.js-box{position:relative;max-width:900px;width:100%;max-height:95vh;overflow:auto;padding:26px 22px 35px;background:radial-gradient(circle at top,#7b2c52,#35101f 65%,#160811);border:1px solid #edcc8d88;border-radius:26px;box-shadow:0 25px 90px #000b;color:#fff;text-align:center}.js-box h2{font:normal clamp(28px,5vw,47px) Georgia;color:#ffe2a0;margin:12px 35px 10px}.js-box p{font:15px/1.75 Arial;color:#fbe7ef;max-width:700px;margin:14px auto}.js-close{position:sticky;top:0;float:right;border:0;border-radius:50%;width:42px;height:42px;background:#fff1;color:#fff;font-size:24px;z-index:3;cursor:pointer}.js-btn{border:1px solid #f8dfaa;border-radius:999px;background:linear-gradient(135deg,#f9e4ac,#dca24b);color:#54152f;padding:12px 18px;margin:7px;font:bold 14px Arial;cursor:pointer}.js-btn:disabled{opacity:.6}.js-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:13px;margin:20px 0}.js-media{background:#fff1;border:1px solid #fff3;border-radius:17px;overflow:hidden;min-height:120px}.js-media img,.js-media video{display:block;width:100%;max-height:380px;object-fit:contain}.js-card{padding:22px 16px;border:1px solid #f7d99955;border-radius:20px;background:#ffffff13;box-shadow:0 8px 25px #0002}.js-card strong{color:#ffe5a6}.js-quote{padding:24px;margin:20px auto;max-width:650px;border-radius:20px;background:#fff9f2;color:#68213e;font:italic 21px/1.55 Georgia}.js-reveal{font:18px/1.6 Georgia;color:#ffe3b5;min-height:110px}.js-flower{font-size:44px;cursor:pointer;border:0;background:none;transition:transform .3s}.js-flower:hover{transform:scale(1.2)}.js-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:390px;margin:20px auto}.js-tile{aspect-ratio:1;background-color:#3c1930;background-size:300% 300%;border:2px solid #f8dda2;cursor:pointer;color:white;font:bold 22px Arial}.js-tile.sel{outline:4px solid white}.js-big{font:normal clamp(34px,7vw,65px) Georgia;color:#ffe4a0}.js-caption{font:12px Arial;color:#f4cbd8}.js-box audio{width:min(100%,520px)}@media(max-width:600px){.js-box{padding:18px 12px}.js-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;document.head.appendChild(el)}
function shell(n,body){state.n=n;let old=$('jsExperience');if(old)old.remove();let el=document.createElement('div');el.className='js-modal';el.id='jsExperience';el.innerHTML=`<section class="js-box" role="dialog" aria-modal="true" aria-label="Regalo ${n}"><button class="js-close" id="jsClose" aria-label="Cerrar">×</button><div style="font:700 12px Arial;letter-spacing:3px;color:#ffe2a0">PUERTICA ${n} · DICIEMBRE 2026</div><h2>${titles[n]}</h2><div id="jsBody">${body}</div><p class="js-caption">Hecho con amor para Julieth Sofía ❤️</p></section>`;document.body.appendChild(el);$('jsClose').onclick=()=>el.remove();el.addEventListener('click',e=>{if(e.target===el)el.remove()});document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){el.remove();document.removeEventListener('keydown',esc)}})}
function pic(name){return `<div class="js-media">${media(name)}</div>`}
function vid(name){return `<div class="js-media">${media(name,'video')}</div>`}
function cards(names){return `<div class="js-grid">${names.map(pic).join('')}</div>`}
function btn(text,fn){return `<button class="js-btn" data-act="${fn}">${text}</button>`}
function set(html){$('jsBody').innerHTML=html;bind()}
function bind(){document.querySelectorAll('#jsBody [data-act]').forEach(b=>b.onclick=()=>actions[b.dataset.act]?.(b))}
function rand(arr){return arr[Math.floor(Math.random()*arr.length)]}
function flower(){return `<div class="js-big">🌹 🌷 🌻</div>`}
function countdown(target){let d=Math.max(0,target-new Date());return `${Math.floor(d/86400000)} días · ${Math.floor(d/3600000)%24} horas · ${Math.floor(d/60000)%60} minutos`}
const actions={
 notes(){for(let i=0;i<100;i++)setTimeout(()=>{let el=document.createElement('div');el.textContent=rand(lines);Object.assign(el.style,{position:'fixed',zIndex:'26000',top:'-70px',left:Math.random()*75+'vw',maxWidth:'190px',padding:'10px',borderRadius:'12px',background:'#fff8f1',color:'#651d3a',font:'12px Arial',pointerEvents:'none',transition:'transform 7s linear,opacity 7s'});document.body.appendChild(el);requestAnimationFrame(()=>{el.style.transform='translateY(110vh)';el.style.opacity='0'});setTimeout(()=>el.remove(),7500)},i*150)},
 nextQuiz(){state.quiz++;renderQuiz()},
 answer(b){let choice=Number(b.dataset.idx),q=quiz[state.quiz],correct=choice===q[2];if(correct)state.score++;set(`<div class="js-big">${correct?'💖':'🌷'}</div><p>${correct?q[3]:'No pasa nada, lo bonito es recordar juntos.'}</p>${btn(state.quiz===quiz.length-1?'Ver mi sorpresa':'Siguiente pregunta','nextQuiz')}`)},
 spin(){state.spin++;let x=lines[(state.spin*7+3)%lines.length];set(`<div class="js-big">🎡</div><div class="js-quote">${x}</div>${btn('Girar otra vez','spin')}`)},
 note(){let area=$('jsNote');if(area)area.textContent=rand(lines)},
 candle(b){b.textContent='🕯️';b.disabled=true;$('jsCandleMsg').textContent='Una luz por lo vivido y otra por todo lo que nos espera. ❤️'},
 rose(b){b.textContent='💗';$('jsRoseMsg').textContent=rand(lines)},
 letter(){let i=Number($('jsLetter').dataset.i||0),paras=['Mi princesita, no quiero que tengas que ser perfecta para sentirte querida.','Quiero escucharte en los días alegres y también en los que necesites un respiro.','Gracias por dejarme aprender a cuidar lo nuestro, conversación por conversación.','Mañana cumplimos cinco meses. Y yo quiero seguir construyendo muchos recuerdos contigo.'];$('jsLetter').textContent=paras.slice(0,i+1).join('\n\n');$('jsLetter').dataset.i=i+1;if(i>=paras.length-1)document.querySelector('[data-act="letter"]').style.display='none'},
 dream(b){b.insertAdjacentHTML('afterend',`<p>✨ ${rand(['Una escapada para ver estrellas','Una tarde entre girasoles','Un viaje sin afán','Una nueva ciudad para descubrir juntos','Una foto en un lugar que aún no conocemos'])}</p>`);b.disabled=true},
 mirror(){$('jsMirror').textContent=rand(['No tienes que demostrar nada para merecer cariño.','Tus sueños y tus esfuerzos importan.','Eres valiosa también cuando estás cansada.','Me encanta la persona que eres y todo lo que sigues descubriendo de ti.'])},
 puzzle(b){let i=Number(b.dataset.pos);if(state.puzzleSelected===null){state.puzzleSelected=i;b.classList.add('sel');return}let j=state.puzzleSelected;[state.puzzle[i],state.puzzle[j]]=[state.puzzle[j],state.puzzle[i]];state.puzzleSelected=null;renderPuzzle()},
};
function renderQuiz(){if(state.quiz>=quiz.length){set(`<div class="js-big">🏆</div><p>Acertaste ${state.score} de ${quiz.length}. El premio es recordar que esta historia la construimos juntos.</p><div class="js-quote">Mi recuerdo favorito todavía es el primer beso que tú me diste. ❤️</div>`);return}let q=quiz[state.quiz];set(`<p>Pregunta ${state.quiz+1} de ${quiz.length}</p><div class="js-quote">${q[0]}</div>${q[1].map((x,i)=>`<button class="js-btn" data-act="answer" data-idx="${i}">${x}</button>`).join('')}`)}
function renderPuzzle(){let im='dia15.jpg';set(`<p>Toca dos piezas para intercambiarlas y completar nuestra foto.</p><div class="js-tiles">${state.puzzle.map((x,i)=>`<button class="js-tile" data-act="puzzle" data-pos="${i}" style="background-image:url('${im}');background-position:${(x%3)*50}% ${Math.floor(x/3)*50}%" aria-label="Pieza ${i+1}"></button>`).join('')}</div>${state.puzzle.every((x,i)=>x===i)?'<div class="js-quote">¡Lo lograste! Contigo, cada pieza encuentra su lugar. ❤️</div>':''}`)}
function open(n)if (!unlocked(n)) {

    const hoy = new Date();

    const fechaHoy =
        hoy.getFullYear() + "-" +
        (hoy.getMonth() + 1) + "-" +
        hoy.getDate();

    const clave = "intentos_gatita_" + fechaHoy + "_" + n;

    let intentos = Number(localStorage.getItem(clave) || 0);

    intentos++;

    localStorage.setItem(clave, intentos);

    const mensajes = [

        {
            titulo: "Shhh... todavía no, mi princesita 🎀",
            texto: "¡Ay, mi niña hermosa! ¿Ya estás intentando descubrir tu sorpresita? 🥹💕 Tenme un poquito de paciencia. Esta puertica guarda algo preparado con muchísimo amor para ti."
        },

        {
            titulo: "¡Te pillé, bonita! 🐱",
            texto: "Miauuu... ¿Otra vez intentando abrir antes de tiempo? 😂 Felipe me encargó cuidar estas sorpresas y soy una gatita muy responsable. ¡Ni con esa carita bonita voy a entregarte la llave todavía!"
        },

        {
            titulo: "¡Princesita curiosaaaa! 😂❤️",
            texto: "Ay, mi terremotico... ¡qué curiosidad la tuya! Ya sé que quieres mirar, pero si te cuento todo ahora, ¿qué sorpresa te voy a dar después? 🎀"
        },

        {
            titulo: "¡ALERTA GATUNA! 🚨🐱",
            texto: "Se ha detectado otro intento de abrir una puerta secreta. La sospechosa es una princesita muy hermosa llamada Julieth Sofía. Castigo: reclamarle tres besitos a Felipe. 💋"
        },

        {
            titulo: "¡Voy a llamar a Felipe! 📞😂",
            texto: "Miauuu... esta niña no me hace caso. ¡Felipeeee! Tu princesita está intentando descubrir las sorpresas antes de tiempo. Necesito refuerzos, abrazos y posiblemente atún. 🐱"
        },

        {
            titulo: "¡Me estás poniendo a prueba! 🎀",
            texto: "Bonita, llevo días cuidando estas puerticas y tú quieres descubrirlas todas de una vez. 😂 Mejor ve por un abrazo de Felipe. ¡Ese regalo sí está disponible!"
        },

        {
            titulo: "¡Multa por exceso de curiosidad! 💋",
            texto: "La guardiana ha tomado una decisión oficial: por intentar abrir tantas veces esta puerta, debes reclamar cinco besitos y un abrazo largo. La multa no tiene fecha de vencimiento. ❤️"
        },

        {
            titulo: "¡Ay, mi niña preciosa! 🥹❤️",
            texto: "Si pudiera entregarte todos los regalos ahora mismo, lo haría. Pero cada uno tiene su momento. Mientras esperas, recuerda que Felipe te ama muchísimo, incluso cuando estás haciendo travesuras gatunas. 🎀"
        },

        {
            titulo: "¡Esta puerta está bajo vigilancia! 🔐",
            texto: "Soy una gatita pequeña, pero muy difícil de sobornar. Ni dulces, ni helados, ni ojitos bonitos. Bueno... quizás un poquito de atún. 😂🐱"
        },

        {
            titulo: "¡TE AMOOOO, MI PRINCESITA! ❤️",
            texto: "Está bien, está bien... No puedo abrirte esta puerta todavía, pero sí puedo darte un secreto: alguien preparó todo este calendario pensando en tu sonrisa. Y ese alguien te ama con todas esas O. 💕"
        }

    ];

    // Mensajes diferentes según el día y los intentos.
    const indice =
        ((hoy.getDate() * 3) + intentos - 1) % mensajes.length;

    const mensaje = mensajes[indice];

    const fecha = date(n);

    shell(n, `
        <div style="font-size:75px;margin:15px">
            🐱🎀
        </div>

        <h2>${mensaje.titulo}</h2>

        <p style="
            font-size:17px;
            line-height:1.9;
            max-width:600px;
            margin:25px auto;
        ">
            ${mensaje.texto}
        </p>

        <div class="js-quote">
            🔑 Tu sorpresita estará disponible
            el ${n} de diciembre a medianoche.
        </div>

        <p>
            ⏳ Falta:
            <strong>${countdown(fecha)}</strong>
        </p>

        <p style="color:#f5d47f">
            🐾 Intentos de esta puertica hoy:
            ${intentos}
        </p>

        <p>
            Mientras esperas, puedes jugar con
            tu ruleta diaria y reclamar tus premios.
            ❤️
        </p>
    `);

    return;
}mark(n);refresh();if(n===22){if(typeof window.abrirCumple==='function'){window.abrirCumple();return}shell(n,`<p>¡Feliz cumpleaños, mi princesita!</p>${cards(['cumple1.jpg','cumple2.jpg','cumple3.jpg'])}${vid('video22.mp4')}`);return}
 let body='';switch(n){
 case 5:body=`<p>Hoy no hay una carta más. Hay un pequeño museo de nuestros recuerdos. Toca cada foto, mírala con calma y elige mentalmente tu favorita.</p>${cards(assets[5])}<div class="js-quote">Los días normales también merecen ser recordados.</div>`;break;
 case 6:body=`<p>Una escena de nosotros, para verla todas las veces que quieras.</p>${vid('video6.mp4')}<p>Mi misión para ti: dime qué parte de este recuerdo te gusta más. ❤️</p>`;break;
 case 7:body=`<p>Enciende las velitas para agradecer lo que hemos vivido y pedir algo bonito para nosotros.</p><div class="js-grid">${Array.from({length:5},()=>'<div class="js-card"><button class="js-flower" data-act="candle">🕯️</button></div>').join('')}</div><div id="jsCandleMsg" class="js-quote">Cada luz guarda un deseo.</div>`;break;
 case 8:state.quiz=0;state.score=0;shell(n,'');renderQuiz();return;
 case 9:body=`<p>Detrás de este recuerdo hay algo que quiero decirte.</p>${pic('dia9.jpg')}${btn('Descubrir el mensaje','note')}<div id="jsNote" class="js-quote">💌 Hay una sorpresa escondida.</div>`;break;
 case 10:body=`<div class="js-big">🎡</div><p>Una ruleta de razones para sonreír. Gírala tantas veces como quieras.</p>${btn('Girar la ruleta','spin')}`;break;
 case 11:body=`<p>Hoy las palabras aparecen una por una, porque una sola no alcanza.</p>${btn('Lanzar notitas de amor','notes')}<div class="js-quote">TE AMOOOOOO, MI PRINCESITA ❤️</div>`;break;
 case 12:body=`<p>Elige una postal y descubre una aventura pendiente.</p><div class="js-grid">${['🌄 Montañas','🌻 Girasoles','🌊 Mar','🌌 Estrellas'].map(x=>`<div class="js-card"><div class="js-big">${x.split(' ')[0]}</div><p>${x.slice(3)}</p>${btn('Descubrir plan','dream')}</div>`).join('')}</div>`;break;
 case 13:body=`<p>Una galería de momentos que quiero conservar contigo.</p>${cards(assets[13])}<div class="js-quote">Mi cielito, hasta una fotografía sencilla guarda un mundo.</div>`;break;
 case 14:body=`<p>Este jardín tiene mensajes escondidos. Toca las flores.</p><div class="js-grid">${Array.from({length:9},()=>'<div class="js-card"><button class="js-flower" data-act="rose">🌹</button></div>').join('')}</div><div id="jsRoseMsg" class="js-quote">Cada flor tiene una razón.</div>`;break;
 case 15:state.puzzle=[0,1,2,3,4,5,6,7,8].sort(()=>Math.random()-.5);state.puzzleSelected=null;shell(n,'');renderPuzzle();return;
 case 16:body=`<p>Porque nuestra historia también está hecha de bobadas y carcajadas.</p>${vid('video16.mp4')}<div class="js-quote">Dos bobitos enamorados, oficialmente. 😂❤️</div>`;break;
 case 17:body=`<p>Esta carta no se entrega toda de golpe. Descúbrela con calma.</p><div id="jsLetter" data-i="0" class="js-reveal" style="white-space:pre-line"></div>${btn('Revelar una parte','letter')}`;break;
 case 18:body=`<div class="js-big">🌻</div><p>18 de julio → 18 de diciembre de 2026. Cinco meses de nosotros.</p>${vid('video18.mp4')}${pic('dia18.jpg')}<div class="js-quote">Feliz quinto mes, mi princesita. Esto apenas comienza.</div><p>Coloca aquí nuestra película completa de 8:55 con el nombre <strong>video18.mp4</strong>.</p>`;break;
 case 19:body=`<p>Un espejo que no habla de apariencia: recuerda cosas que mereces escuchar.</p><div class="js-big">🪞</div><div id="jsMirror" class="js-quote">Mi niña, tú importas muchísimo.</div>${btn('Mirarme con cariño','mirror')}`;break;
 case 20:body=`<div class="js-big">👑</div><p>Una fecha que celebra tu propia historia.</p><div class="js-quote">${countdown(date(22))}</div><p>El día 22 tendrá una sorpresa especial. La gatita está cuidando la llave.</p>`;break;
 case 21:body=`<div class="js-big">🌙</div><p>Esta noche no tienes que resolver nada. Solo descansar, escuchar y recordar que eres querida.</p><audio controls src="audio21.mp3"></audio><div class="js-quote">Mañana celebramos que tú existes. ❤️</div>`;break;
 case 23:body=`<p>Entre tantos caminos posibles, coincidimos.</p>${pic('dia23.jpg')}<div class="js-quote">De todas las coincidencias de mi vida, tú eres mi favorita.</div>${btn('Otra razón para agradecer','note')}<div id="jsNote" class="js-quote">❤️</div>`;break;
 case 24:body=`<div class="js-big">🎄</div><p>Terminamos las 24 puertas, pero no nuestra historia.</p>${vid('video24.mp4')}${pic('portada-nueva.jpg')}<div class="js-quote">Mi regalo favorito es seguir conociéndote. Feliz Navidad, mi princesita.</div>`;break;
 }shell(n,body);bind();
}
function refresh(){let now=new Date(),available=Array.from({length:24},(_,i)=>i+1).filter(unlocked).length;let next=Array.from({length:24},(_,i)=>i+1).find(n=>!unlocked(n));let panel=$('jsTop');if(panel){panel.innerHTML=`<h3>🎁 Cada noche, una sorpresa nueva ${TEST?"🧪 PRUEBAS":""}</h3><p>Las puertas se abren a las <strong>12:00 a. m.</strong> y las anteriores permanecen disponibles.</p><div class="js-count">${available} / 24 puertas disponibles</div><div class="js-progress"><i style="width:${available/24*100}%"></i></div><p>${next?`Próxima sorpresa: día ${next} · ${countdown(date(next))}`:'Todas las puertas están abiertas. ❤️'}</p>`}document.querySelectorAll('#dias button.dia').forEach((b,i)=>{let n=i+1;b.classList.toggle('js-locked',!unlocked(n));b.classList.toggle('js-today',now.getFullYear()===YEAR&&now.getMonth()===MONTH&&now.getDate()===n);b.title=`Día ${n}: ${n>=5?titles[n]:'Nuestro recuerdo'}`})}
function init(){style();let cal=$('calendario');if(cal&&!$('jsTop')){let p=document.createElement('div');p.id='jsTop';p.className='js-top';cal.querySelector('.cabecera')?.insertAdjacentElement('afterend',p)}
 if(TEST){let nav=document.createElement('div');nav.className='js-top';nav.innerHTML='<h3>🧪 Laboratorio: todas las puertas</h3><p>Prueba sin cambiar la fecha del celular. Este modo no desbloquea la versión real.</p><div id="jsTestDoors" class="js-grid"></div>';cal?.querySelector('.cabecera')?.insertAdjacentElement('afterend',nav);let doors=nav.querySelector('#jsTestDoors');for(let n=5;n<=24;n++){let b=document.createElement('button');b.className='js-btn';b.textContent='Día '+n+' · '+titles[n];b.onclick=()=>open(n);doors.appendChild(b)}}
 // Captura antes de los manejadores del HTML: dias 1-4 conservan su comportamiento.
 document.querySelectorAll('#dias button.dia').forEach((b,i)=>{let n=i+1;if(n<5)return;b.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();open(n)},true)});
 refresh();setInterval(refresh,30000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
