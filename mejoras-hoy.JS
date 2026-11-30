/* ==========================================================
   EXTENSION WOW - 30 NOVIEMBRE + CUENTA REGRESIVA + ALERTAS
   PEGA TODO ESTE CONTENIDO EN UN ARCHIVO LLAMADO:
   mejoras-hoy.js
   Luego cargalo DESPUES de mejoras.js.
   ========================================================== */
(() => {
'use strict';
const HOY_ESPECIAL = {y:2026,m:10,d:30};
const HORA_SALIDA = new Date(2026,10,30,17,30,0);
const HORA_APERTURA = new Date(2026,11,1,8,0,0);
const frasesSalida = [
  'Ya casi, bonita. Respira, termina con calma y vamos cerrando este día. ❤️',
  'La guardiana informa: queda poquito para irnos para la casita. 🐱🎀',
  'Los dos estamos cansaditos. Hoy la misión es llegar, descansar y consentirnos un poquito. 🏠❤️',
  'Boyacá, luces, carretera, trabajo y ahora casita. Otro pedacito de nosotros. ✨',
  'No tienes que hacer nada especial esta noche. Llegar conmigo y descansar ya es suficiente. ❤️'
];
const $=id=>document.getElementById(id);
const pad=n=>String(Math.max(0,n)).padStart(2,'0');
function esHoy(){const a=new Date();return a.getFullYear()===2026&&a.getMonth()===10&&a.getDate()===30}
function addCSS(){const s=document.createElement('style');s.textContent=`
#wowHoy{width:100%;max-width:735px;margin:24px auto;padding:26px 22px;border:1px solid rgba(255,225,140,.65);border-radius:28px;background:linear-gradient(145deg,rgba(255,250,244,.13),rgba(125,23,63,.26));box-shadow:0 20px 65px rgba(0,0,0,.35),inset 0 0 30px rgba(255,225,150,.04);position:relative;overflow:hidden}
#wowHoy:before{content:'TODAVIA NOS QUEDA UN RATITO DE HOY';display:block;color:#f5d47f;font:bold 10px Arial,sans-serif;letter-spacing:2px;margin-bottom:15px}
.wowTitulo{font:400 clamp(28px,6vw,42px) Georgia,serif;color:#fff;margin-bottom:12px}.wowTexto{font:14px/1.75 Arial,sans-serif;color:#f8e7ed}.wowReloj{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:20px 0}.wowReloj>div{padding:13px 7px;border:1px solid rgba(255,255,255,.18);border-radius:16px;background:rgba(255,255,255,.08)}.wowReloj strong{display:block;color:#f8db8f;font:700 26px Arial,sans-serif}.wowReloj span{font:700 9px Arial,sans-serif;color:#f5dee6;text-transform:uppercase}.wowMision{padding:14px 16px;border-radius:17px;background:rgba(245,212,127,.1);border:1px solid rgba(245,212,127,.3);font:13px/1.55 Arial,sans-serif;color:#ffe8ab}.wowBoton{margin-top:14px;padding:12px 18px;border:1px solid #f5d47f;border-radius:999px;background:rgba(255,255,255,.08);color:white;font:bold 12px Arial,sans-serif;cursor:pointer}
.wowAlerta{position:fixed;inset:0;z-index:25000;display:none;align-items:center;justify-content:center;padding:20px;background:radial-gradient(circle,rgba(121,25,62,.78),rgba(5,1,3,.96));backdrop-filter:blur(8px)}.wowAlerta.visible{display:flex}.wowCaja{width:min(680px,100%);padding:35px 25px;border:1px solid #f7d77c;border-radius:32px;background:linear-gradient(160deg,#8e2a54,#3c0c22);text-align:center;box-shadow:0 35px 100px #000;color:white;animation:wowEntrada .5s ease}.wowIcono{font-size:72px;animation:wowCampana .55s ease 5}.wowCaja h2{font:400 clamp(34px,7vw,58px) Georgia,serif;margin:15px 0}.wowCaja p{font:15px/1.7 Arial,sans-serif;color:#ffeaf1}.wowCerrar{padding:13px 22px;border:0;border-radius:999px;background:linear-gradient(135deg,#ffe39b,#dda044);color:#4e1229;font-weight:bold;cursor:pointer}@keyframes wowEntrada{from{opacity:0;transform:scale(.75)}to{opacity:1;transform:scale(1)}}@keyframes wowCampana{50%{transform:rotate(14deg) scale(1.2)}}
.wowFlash{position:fixed;inset:0;z-index:24999;pointer-events:none;background:rgba(255,230,150,.35);animation:wowFlash .7s ease forwards}@keyframes wowFlash{to{opacity:0}}
@media(max-width:600px){.wowReloj strong{font-size:21px}.wowCaja{padding:28px 18px}}
`;document.head.appendChild(s)}
function crearWow(){if(!esHoy()||$('wowHoy'))return;const pre=$('preambulo');if(!pre)return;const cont=pre.querySelector('.contenido-pantalla');if(!cont)return;const bloque=document.createElement('div');bloque.id='wowHoy';bloque.innerHTML=`<div class="wowTitulo">Ya casi nos vamos para la casita 🏠❤️</div><div class="wowTexto">Mi princesita, este pedacito no hace parte de la carta de mañana. Es solamente para <strong>hoy</strong>. Los dos estamos cansados y ya estamos cerrando el día. A las <strong>5:30 p. m.</strong> salimos, así que no quiero que esta última parte del trabajo se sienta eterna. La guardiana se queda aquí contando conmigo hasta que podamos irnos a descansar junticos. 🐱🎀</div><div class="wowReloj"><div><strong id="wowH">00</strong><span>Horas</span></div><div><strong id="wowM">00</strong><span>Minutos</span></div><div><strong id="wowS">00</strong><span>Segundos</span></div></div><div id="wowMision" class="wowMision">🎀 Misión de esta hora: termina con calma. Ya falta poquito.</div><button id="wowDulce" class="wowBoton" type="button">💌 Dame un mensajito de camino a las 5:30</button>`;
const prom=cont.querySelector('.promesa');if(prom)cont.insertBefore(bloque,prom);else cont.appendChild(bloque);$('wowDulce').onclick=()=>{const f=frasesSalida[Math.floor(Math.random()*frasesSalida.length)];$('wowMision').textContent='💌 '+f;if(typeof hablarGatitaSeguro==='function')hablarGatitaSeguro(f,true)} }
function crearAlerta(){if($('wowAlerta'))return;const a=document.createElement('div');a.id='wowAlerta';a.className='wowAlerta';a.innerHTML=`<div class="wowCaja"><div id="wowIcono" class="wowIcono">📯🎀</div><h2 id="wowAlertaTitulo">Atención, princesita</h2><p id="wowAlertaTexto"></p><button id="wowCerrar" class="wowCerrar" type="button">Entendido, guardiana 🐱</button></div>`;document.body.appendChild(a);$('wowCerrar').onclick=()=>a.classList.remove('visible')}
function beep(freq=880,dur=.16,rep=1){try{const AC=window.AudioContext||window.webkitAudioContext;const c=new AC();let t=c.currentTime;for(let i=0;i<rep;i++){const o=c.createOscillator(),g=c.createGain();o.frequency.value=freq+(i%2?120:0);o.type='triangle';g.gain.setValueAtTime(.0001,t+i*.22);g.gain.exponentialRampToValueAtTime(.18,t+i*.22+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.22+dur);o.connect(g);g.connect(c.destination);o.start(t+i*.22);o.stop(t+i*.22+dur+.03)}setTimeout(()=>c.close(),(rep*.25+1)*1000)}catch(e){}}
function explosivo(titulo,texto,voz,sonido=3){crearAlerta();$('wowAlertaTitulo').textContent=titulo;$('wowAlertaTexto').innerHTML=texto;$('wowAlerta').classList.add('visible');const fl=document.createElement('div');fl.className='wowFlash';document.body.appendChild(fl);setTimeout(()=>fl.remove(),800);beep(760,.18,sonido);if(typeof confeti==='function')confeti(45);if(typeof lanzarNotitaGlobal==='function')for(let i=0;i<8;i++)setTimeout(()=>lanzarNotitaGlobal(),i*280);if(typeof hablarGatitaSeguro==='function')hablarGatitaSeguro(voz||texto.replace(/<[^>]+>/g,''),true)}
const avisos=[
 {h:17,m:20,k:'1720',t:'⏰ ¡Faltan 10 minuticos!',x:'Bonita, empieza a guardar. A las <strong>5:30</strong> nos vamos para la casita. ❤️',v:'Bonita, faltan diez minuticos. Empieza a guardar que ya casi nos vamos para la casita.',s:2},
 {h:17,m:25,k:'1725',t:'📯 ¡Cinco minuticos!',x:'Última llamada de la guardiana. Cinco minuticos y quedas oficialmente liberada del trabajo. 😂❤️',v:'Atención, princesa. Cinco minuticos para irnos. Última llamada de la guardiana.',s:3},
 {h:17,m:29,k:'1729',t:'🚨 ¡UN MINUTO!',x:'Cierra, guarda y respira. En un minutico empieza la operación: <strong>VÁMONOS PARA LA CASITA</strong>. 🏠🐱🎀',v:'Alerta gatuna. Falta un minuto. Guarda todo, bonita. Nos vamos para la casita.',s:5},
 {h:17,m:30,k:'1730',t:'🏠❤️ ¡SON LAS 5:30!',x:'¡SE ACABÓ! Guarda todo. Los dos estamos cansaditos y ya es hora de irnos junticos para la casita. La misión de hoy es descansar. 🎀',v:'Por fin, bonita. Ya son las cinco y treinta. Guarda todo. Nos vamos para la casita a descansar junticos.',s:8}
];
function revisarAvisos(){if(!esHoy())return;const a=new Date();avisos.forEach(z=>{const key='wow_'+z.k;if(a.getHours()===z.h&&a.getMinutes()===z.m&&!sessionStorage.getItem(key)){sessionStorage.setItem(key,'1');explosivo(z.t,z.x,z.v,z.s)}})}
let ultimoHora=-1;function avisoCadaHora(){if(!esHoy())return;const a=new Date();if(a.getMinutes()!==0||a.getHours()===ultimoHora||a>=HORA_SALIDA)return;ultimoHora=a.getHours();const falt=Math.max(0,HORA_SALIDA-a);const hs=Math.floor(falt/3600000),ms=Math.floor(falt/60000)%60;explosivo('🐱 Reporte de la guardiana',`Quedan aproximadamente <strong>${hs} h ${ms} min</strong> para irnos. ${frasesSalida[Math.floor(Math.random()*frasesSalida.length)]}`,'Reporte gatuno de la hora. Ya falta menos para irnos para la casita.',2)}
function actualizar(){if(!esHoy())return;crearWow();const a=new Date();let d=Math.max(0,HORA_SALIDA-a);if($('wowH')){$('wowH').textContent=pad(Math.floor(d/3600000));$('wowM').textContent=pad(Math.floor(d/60000)%60);$('wowS').textContent=pad(Math.floor(d/1000)%60);if(d<=0){$('wowMision').textContent='🏠❤️ ¡Ya son las 5:30! Oficialmente podemos irnos para la casita.'}}revisarAvisos();avisoCadaHora()}
function pedirNoti(){if('Notification'in window&&Notification.permission==='default')Notification.requestPermission().catch(()=>{})}
function iniciar(){addCSS();crearAlerta();crearWow();actualizar();setInterval(actualizar,1000);document.addEventListener('click',pedirNoti,{once:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();
