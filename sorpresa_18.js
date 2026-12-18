/* Sorpresa del 18: sin video pesado. Cargar al final de index.html. */
(()=>{'use strict';
const D=18, unlock=()=>new Date()>=new Date(2026,11,D,0,0,0);
const TEST=false;
const letter="Mi princesita, mi Julieth Sofía:\n\nHoy es 18 de diciembre. Cinco meses. Y aunque podría escribir solamente «feliz aniversario, mi amor», siento que esas palabras se quedan demasiado pequeñas para todo lo que tengo guardado en el corazón.\n\nQuiero que por un momento te olvides de la fecha, del calendario y de los regalos. Cierra los ojitos e imagina a esos dos que coincidieron en el trabajo. Dos personas que compartían días normales, conversaciones que parecían pequeñas, preguntas tan sencillas como «¿cómo vas?». Ninguno de esos instantes llevaba un letrero que dijera «aquí comienza una historia de amor». Y, sin embargo, allí estábamos nosotros, acercándonos poquito a poquito sin saber cuánto llegaríamos a significar el uno para el otro.\n\nA veces pienso en lo bonito que es que la vida no nos haya contado el final desde el principio. Porque habría querido correr a abrazarte antes, pero también me habría perdido la emoción de irte descubriendo: tus ocurrencias, tus risas, tu forma de hablarme, esa manera tuya de volver inolvidable algo que para cualquiera más habría sido un día común.\n\nY entonces llegó el cumpleaños de mi tío. Había un partido de Colombia contra Portugal, pero si hoy me preguntas qué fue lo más importante de aquel día, no necesito pensarlo. Fuiste tú. Tú, que te atreviste a dar el primer paso. Tú, que me regalaste nuestro primer beso sin imaginar que yo lo guardaría como uno de los recuerdos más preciosos de mi vida. Me encanta pensar que en medio de tanta gente y de tantas cosas pasando, hubo un instante que fue solamente nuestro.\n\nTambién guardo con muchísimo cariño nuestra primera fotografía. Tal vez alguien que la vea solo encuentre a dos personas posando. Yo veo el comienzo de algo enorme. Veo a un Felipe que todavía no sabía cuántas veces iba a sonreír mirando una foto tuya, ni cuántas veces iba a escribirte «mi princesita», ni cuántas ganas tendría de volver a verte después de despedirse.\n\nY llegó el 18 de julio de 2026. Nuestro 18. El día en que dejamos de ser una posibilidad y comenzamos a llamarnos novios. Desde entonces el número dieciocho dejó de ser un número cualquiera. Se convirtió en una pequeña celebración que vuelve cada mes para decirnos: miren todo lo que han vivido, miren lo que todavía pueden construir.\n\nMi niña, cinco meses pueden sonar poquitos para algunas personas. Pero yo sé cuántos momentos caben dentro de ellos. Caben mensajes, abrazos, risas que no se pueden explicar, las luces de Boyacá, fotos bonitas y fotos chistosas, conversaciones largas y esos raticos en los que no hace falta hacer nada extraordinario porque estar contigo ya cambia el día.\n\nTambién caben los momentos en que no todo es fácil. Y quiero decirte algo importante: no necesito que nuestra historia parezca perfecta para sentirme orgulloso de ella. Me importa mucho más que sea verdadera. Que podamos hablar cuando algo nos duela, escucharnos aunque no pensemos igual, pedir perdón cuando haga falta y seguir aprendiendo a querernos bien. Yo no quiero solamente los días de flores y fotografías. Quiero estar presente también cuando estés cansada, cuando tengas mil cosas en la cabeza y cuando necesites un abrazo sin tener que explicar demasiado.\n\nMe gusta decirte mi princesita, mi cielo, mi vida, mi niña, mi terremotico. Me gusta molestarte con cariño, hacerte reír, imaginar qué cara pondrás al abrir cada puertica de este calendario. Pero detrás de todas esas bobaditas hay una verdad muy seria: eres profundamente importante para mí. No por un regalo, no por una fecha y no porque todo salga como lo planeamos. Eres importante por ser tú.\n\nSi pudiera volver al comienzo, no iría a cambiar nuestra historia. Iría a mirar un segundo más aquel primer beso. A decirle a ese Felipe del pasado: «No tienes idea de lo especial que será esta niña para ti. Cuida cada conversación. No des por sentado ningún abrazo. Aprende a escucharla. Hazla reír. Y nunca dejes de demostrarle con hechos lo que sientes».\n\nHoy preparé esta sorpresa porque quería regalarte algo que pudieras abrir con tus manos, pero sobre todo con tu corazón. Quería que encontraras un lugar donde nuestros recuerdos no fueran solo archivos guardados en un celular, sino pedacitos de una historia que vale la pena volver a visitar. La película te llegará por WhatsApp, pero estas palabras quiero que se queden aquí, esperando por ti cada vez que quieras recordar cuánto te amo.\n\nNo sé cuántas ciudades conoceremos, cuántas fotos más tomaremos ni cuántos dieciochos celebraremos. Lo que sí sé es que me emociona imaginar aventuras contigo: planes grandes, tardes sencillas, nuevos paisajes, más girasoles, más risas y muchísimos raticos que algún día recordaremos diciendo «¿te acuerdas de eso?».\n\nGracias, Julieth Sofía, por aquel primer beso. Gracias por nuestro 18 de julio. Gracias por las luces, las risas, la paciencia, las conversaciones y por estos cinco meses que no cambiaría por nada. Gracias por permitirme conocer partes de ti que no aparecen en ninguna fotografía.\n\nY si hoy pudiera pedir un deseo, no pediría que el tiempo se detuviera. Pediría que sepamos aprovecharlo. Que cuando lleguen días difíciles recordemos por qué empezamos. Que nunca nos falten las ganas de hablarnos bonito, de cuidarnos y de elegirnos con cariño.\n\nFeliz cinco meses, mi princesita hermosa. Feliz nuestro día, mi terremotico. Te amoooo muchísimo, con todas esas O que ya conoces y con muchas más que todavía no me alcanzan para escribir.\n\nY cuando termine la película, cuando se cierre esta puertica y cuando pase el día de hoy, quiero que te quede una última cosa en el corazón: lo más bonito de nosotros no es lo que ya pasó. Es todo lo que todavía podemos vivir.\n\nEsta historia no dice FIN, mi amor. Dice: CONTINUARÁ.\n\nCon todo mi amor, Felipe. ❤️";
const style=document.createElement('style');style.textContent=`.d18-overlay{position:fixed;inset:0;z-index:40000;background:#11050eeF;display:flex;align-items:center;justify-content:center;padding:12px}.d18-panel{position:relative;width:min(800px,100%);max-height:94vh;overflow-y:auto;border:1px solid #f2dba5;border-radius:28px;background:radial-gradient(circle at top,#82304f,#3b1226 65%,#1b0813);color:#fff;text-align:center;padding:28px 20px;box-shadow:0 20px 80px #000b}.d18-panel h2{font:normal clamp(30px,6vw,52px) Georgia;color:#ffe3a6}.d18-panel p{font:16px/1.8 Arial;color:#ffe9f0}.d18-panel img{max-width:100%;max-height:480px;object-fit:contain;border-radius:18px}.d18-panel button{margin:8px;padding:13px 20px;border:1px solid #f7e0a9;border-radius:30px;background:linear-gradient(120deg,#f9e8b9,#dfaa59);color:#581b37;font:bold 14px Arial;cursor:pointer}.d18-letter{white-space:pre-line;text-align:left;background:#fff8f1;color:#642340;padding:clamp(20px,5vw,38px);border-radius:22px;font:17px/1.9 Georgia;margin:20px auto}.d18-x{position:sticky;float:right;top:0!important;padding:6px 13px!important;background:#ffffff30!important;color:white!important}.d18-hidden{display:none}.d18-choice{font:18px Georgia;color:#ffe6b0;padding:18px}.d18-panel textarea{width:100%;max-width:600px;min-height:95px;border-radius:15px;padding:13px;font:15px Arial}`;document.head.appendChild(style);
function show(){document.getElementById('d18Overlay')?.remove();let e=document.createElement('div');e.id='d18Overlay';e.className='d18-overlay';e.innerHTML=`<section class="d18-panel" role="dialog" aria-modal="true"><button class="d18-x" id="d18Close" aria-label="Cerrar">×</button><div style="font:12px Arial;letter-spacing:3px;color:#f7d69c">18 DE DICIEMBRE DE 2026 · CINCO MESES</div><h2>Julieth Sofía, mi princesita 🌻</h2><p>Esta vez no hay un regalo cualquiera. Hay cinco capítulos que solo existen porque nos encontramos.</p><div id="d18Stage"></div></section>`;document.body.appendChild(e);document.getElementById('d18Close').onclick=()=>e.remove();e.onclick=x=>{if(x.target===e)e.remove()};step(0)}
function step(i){const el=document.getElementById('d18Stage');if(!el)return;
const scenes=[
`<div class="d18-choice">💬 CAPÍTULO 1 · Un simple «¿Cómo vas?»<p>Dos compañeros de trabajo. Una conversación cotidiana. Ninguno sabía todo lo que vendría después.</p></div>`,
`<div class="d18-choice">💋 CAPÍTULO 2 · El beso que lo cambió todo<p>El cumpleaños de mi tío, Colombia contra Portugal... y tú tomando la iniciativa. Ese recuerdo siempre será nuestro.</p></div>`,
`<div class="d18-choice">🌻 CAPÍTULO 3 · Nuestro primer recuerdo en una foto</div><img src="dia18.jpg" alt="Un recuerdo de Felipe y Julieth" onerror="this.style.display='none'">`,
`<div class="d18-choice">❤️ CAPÍTULO 4 · Cinco meses de nosotros</div><div class="d18-letter">${letter}</div>`,
`<div class="d18-choice">✨ CAPÍTULO 5 · Lo que todavía nos espera<p>Escribe un deseo para nuestra historia. Se guardará solo en este navegador.</p><textarea id="d18Wish" placeholder="Un lugar, un plan, un sueño o un recuerdo que quieras vivir conmigo..."></textarea><br><button id="d18Save">Guardar mi deseo ❤️</button><p id="d18Saved"></p><p>🎬 Tu película de 8:55 llegará por WhatsApp. Esta página es nuestra cápsula de recuerdos.</p></div>`
];el.innerHTML=scenes[i]+`<div><button id="d18Back" ${i===0?'disabled':''}>← Anterior</button><button id="d18Next">${i===4?'Volver al comienzo':'Descubrir siguiente →'}</button></div>`;document.getElementById('d18Back').onclick=()=>step(Math.max(0,i-1));document.getElementById('d18Next').onclick=()=>step(i===4?0:i+1);if(i===4){const w=document.getElementById('d18Wish');try{w.value=localStorage.getItem('julieth_deseo_18')||''}catch{}document.getElementById('d18Save').onclick=()=>{try{localStorage.setItem('julieth_deseo_18',w.value.slice(0,1000));document.getElementById('d18Saved').textContent='Tu deseo quedó guardado en este dispositivo. 💕'}catch{document.getElementById('d18Saved').textContent='No se pudo guardar, pero puedes compartirlo con Felipe. ❤️'}}}}
function init() {

    document.addEventListener('click', function(evento) {

        const boton = evento.target.closest('#dias button.dia');

        if (!boton) return;

        const puertas = Array.from(
            document.querySelectorAll('#dias button.dia')
        );

        const numero = puertas.indexOf(boton) + 1;

        // Solo intervenir en la puerta 18.
        if (numero !== 18) return;

        // Respetar la apertura a medianoche.
        if (!unlock()) return;

        // Evitar que otros archivos abran la versión anterior.
        evento.preventDefault();
        evento.stopImmediatePropagation();

        // Cerrar ventanas anteriores.
        document.getElementById('jsExperience')?.remove();

        const modalAnterior = document.getElementById('modal');

        if (modalAnterior) {
            modalAnterior.classList.remove('visible');
        }

        // Abrir nuestra nueva sorpresa.
        show();

    }, true);

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
