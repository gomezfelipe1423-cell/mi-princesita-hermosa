/* MEJORAS PRO PARA EL CALENDARIO - cargar despues del script principal */
(() => {
  'use strict';

  const ANIO = 2026;
  const MES_DICIEMBRE = 11;
  const HORA_APERTURA = 8;
  const STORAGE_ABIERTAS = 'adviento_puertas_abiertas_2026';

  const $id = id => document.getElementById(id);
  const pad = n => String(Math.max(0, n)).padStart(2, '0');

  function fechaPuerta(n) {
    return new Date(ANIO, MES_DICIEMBRE, n, HORA_APERTURA, 0, 0, 0);
  }

  function puertasAbiertasGuardadas() {
    try { return JSON.parse(localStorage.getItem(STORAGE_ABIERTAS) || '[]'); }
    catch (e) { return []; }
  }

  function guardarPuerta(n) {
    const abiertas = puertasAbiertasGuardadas();
    if (!abiertas.includes(n)) {
      abiertas.push(n);
      localStorage.setItem(STORAGE_ABIERTAS, JSON.stringify(abiertas));
    }
  }

  function css() {
    const s = document.createElement('style');
    s.textContent = `
      .pro-panel{max-width:900px;margin:0 auto 24px;padding:22px;border:1px solid rgba(245,212,127,.38);border-radius:25px;background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(90,20,50,.18));box-shadow:0 20px 55px rgba(0,0,0,.25);text-align:center}
      .pro-saludo{color:#ffe7a2;font:400 25px/1.3 Georgia,serif;margin-bottom:7px}.pro-sub{color:#e9d5dc;font:13px/1.55 Arial,sans-serif}
      .pro-contador{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin:17px 0}.pro-contador div{min-width:76px;padding:11px 9px;border-radius:15px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.15)}
      .pro-contador strong{display:block;color:#f5d47f;font:700 26px Arial,sans-serif}.pro-contador span{font:700 9px Arial,sans-serif;color:#ead6dc;text-transform:uppercase}
      .pro-progreso{height:10px;margin:15px auto 8px;max-width:640px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.pro-barra{height:100%;width:0;background:linear-gradient(90deg,#d65b84,#f5d47f);transition:width .5s ease}
      .pro-estado{color:#f4dce4;font:11px Arial,sans-serif}.dia.pro-bloqueada{filter:saturate(.65);opacity:.8}.dia.pro-hoy{box-shadow:inset 0 0 0 2px #fff0b7,0 0 28px rgba(245,212,127,.48)!important;animation:proPulso 2s ease-in-out infinite}.dia.pro-vista .numero:after{content:'✓';position:absolute;margin-left:18px;margin-top:-12px;width:17px;height:17px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:#f5d47f;color:#51142d;font:700 10px Arial,sans-serif}
      @keyframes proPulso{50%{transform:translateY(-3px);filter:brightness(1.13)}}
      .pro-toast{position:fixed;left:50%;top:18px;z-index:15000;width:min(510px,calc(100vw - 26px));padding:17px 20px;border-radius:20px;background:#fff8f1;color:#691d3c;box-shadow:0 22px 65px rgba(0,0,0,.45);font:13px/1.55 Arial,sans-serif;transform:translate(-50%,-160%);opacity:0;transition:.4s}.pro-toast.visible{transform:translate(-50%,0);opacity:1}.pro-toast strong{display:block;color:#82254b;font-size:16px;margin-bottom:4px}
      @media(max-width:600px){.pro-panel{padding:17px 12px}.pro-saludo{font-size:21px}.pro-contador div{min-width:65px}.pro-contador strong{font-size:22px}}
    `;
    document.head.appendChild(s);
  }

  function crearPanel() {
    if ($id('proPanel') || !$id('calendario')) return;
    const panel = document.createElement('div');
    panel.id = 'proPanel';
    panel.className = 'pro-panel';
    panel.innerHTML = `
      <div id="proSaludo" class="pro-saludo">Preparando la próxima sorpresa... 🎀</div>
      <div id="proSub" class="pro-sub"></div>
      <div id="proContador" class="pro-contador">
        <div><strong id="proDias">00</strong><span>Días</span></div><div><strong id="proHoras">00</strong><span>Horas</span></div><div><strong id="proMin">00</strong><span>Minutos</span></div><div><strong id="proSeg">00</strong><span>Segundos</span></div>
      </div>
      <div class="pro-progreso"><div id="proBarra" class="pro-barra"></div></div>
      <div id="proEstado" class="pro-estado"></div>`;
    const cab = $id('calendario').querySelector('.cabecera');
    if (cab) cab.insertAdjacentElement('afterend', panel);
  }

  function toast(titulo, texto) {
    let t = $id('proToast');
    if (!t) { t = document.createElement('div'); t.id='proToast'; t.className='pro-toast'; document.body.appendChild(t); }
    t.innerHTML = `<strong>${titulo}</strong>${texto}`;
    requestAnimationFrame(() => t.classList.add('visible'));
    setTimeout(() => t.classList.remove('visible'), 10000);
  }

  function hablar(texto) {
    if (typeof window.hablarGatitaSeguro === 'function') window.hablarGatitaSeguro(texto, true);
  }

  function estadoTemporal(ahora) {
    if (ahora.getFullYear() !== ANIO || ahora.getMonth() !== MES_DICIEMBRE) return 'Nuestro calendario especial ❤️';
    const h = ahora.getHours();
    if (h < 8) return '🌙 Buenos días, dormilona. La gatita todavía tiene la llave.';
    if (h < 12) return '☀️ Buenos días, mi princesita. Tu regalo de hoy ya está disponible ❤️';
    if (h < 18) return '🌤️ Hola, bonita. ¿Ya viste lo que te dejaron hoy?';
    return '🌙 Terminando otro día juntos. Tu puertica de hoy sigue esperándote.';
  }

  function siguienteApertura(ahora) {
    for (let n=1;n<=24;n++) if (ahora < fechaPuerta(n)) return {n, fecha:fechaPuerta(n)};
    return null;
  }

  function disponibles(ahora) {
    let c=0;
    for (let n=1;n<=24;n++) if (ahora >= fechaPuerta(n)) c++;
    return c;
  }

  function actualizarPanel() {
    if (!$id('proPanel')) return;
    const ahora = new Date();
    const sig = siguienteApertura(ahora);
    const disp = disponibles(ahora);
    $id('proSaludo').textContent = estadoTemporal(ahora);
    $id('proBarra').style.width = `${Math.min(100, disp/24*100)}%`;
    const vistas = puertasAbiertasGuardadas().length;
    $id('proEstado').textContent = `${disp} de 24 puertas disponibles · ${vistas} vistas`;

    if (!sig) {
      $id('proSub').textContent='🎄 Todas las puertas ya pueden abrirse.';
      $id('proContador').style.display='none';
      return;
    }
    $id('proContador').style.display='flex';
    $id('proSub').textContent=`🎁 Próxima sorpresa: puerta ${sig.n} · se abre a las 8:00 a. m.`;
    let d=Math.max(0,sig.fecha-ahora);
    $id('proDias').textContent=pad(Math.floor(d/86400000));
    $id('proHoras').textContent=pad(Math.floor(d/3600000)%24);
    $id('proMin').textContent=pad(Math.floor(d/60000)%60);
    $id('proSeg').textContent=pad(Math.floor(d/1000)%60);
  }

  function aplicarPuertas() {
    const cont=$id('dias'); if(!cont) return;
    const botones=[...cont.querySelectorAll('button.dia')];
    botones.forEach((b,i) => {
      const n=i+1;
      b.classList.remove('pro-bloqueada','pro-hoy','pro-vista');
      const ahora=new Date(), apertura=fechaPuerta(n);
      if (puertasAbiertasGuardadas().includes(n)) b.classList.add('pro-vista');
      if (ahora < apertura) b.classList.add('pro-bloqueada');
      else if (ahora.getFullYear()===ANIO && ahora.getMonth()===MES_DICIEMBRE && ahora.getDate()===n) b.classList.add('pro-hoy');

      /* Capturamos el clic antes del codigo viejo para imponer las 8:00 a. m. */
      b.addEventListener('click', e => {
        const ahoraClick=new Date();
        if (typeof MODO_PRUEBA !== 'undefined' && MODO_PRUEBA) return;
        if (ahoraClick < apertura) {
          e.preventDefault(); e.stopImmediatePropagation();
          if (typeof window.bloqueado === 'function') window.bloqueado(n, apertura);
          else toast('🔐 Esta puertica sigue cerrada',`La puerta ${n} se abre a las 8:00 a. m.`);
          return false;
        }
        guardarPuerta(n);
        setTimeout(aplicarPuertas,100);
      }, true);
    });
  }

  let ultimoDesbloqueo='';
  function detectarDesbloqueo() {
    const a=new Date();
    if(a.getFullYear()!==ANIO || a.getMonth()!==MES_DICIEMBRE || a.getDate()>24) return;
    const n=a.getDate();
    const f=fechaPuerta(n);
    if(a>=f && a-f<70000) {
      const clave=`${n}-${a.toDateString()}`;
      if(ultimoDesbloqueo===clave || sessionStorage.getItem('desbloqueo_'+clave)) return;
      ultimoDesbloqueo=clave; sessionStorage.setItem('desbloqueo_'+clave,'1');
      toast(`🔓 ¡Puerta ${n} desbloqueada!`,'Buenos días, princesita. Hay algo esperando por ti ❤️');
      hablar(`Bonita, ya son las ocho. Acabo de soltar la llave de la puerta ${n}. Ya puedes abrirla.`);
      aplicarPuertas();
    }
  }

  function iniciar() {
    css(); crearPanel(); aplicarPuertas(); actualizarPanel(); detectarDesbloqueo();
    setInterval(() => { actualizarPanel(); detectarDesbloqueo(); }, 1000);
    setInterval(aplicarPuertas, 30000);
  }

  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
