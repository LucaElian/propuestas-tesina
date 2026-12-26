'use strict';

const activas = document.getElementById('activas');
const archivo = document.getElementById('archivo');
const plantilla = document.getElementById('tarjeta');
const votar = document.getElementById('votar');
const dialogo = document.getElementById('votacion');
const navegacion = document.querySelector('nav');


// Los dos trazos de cada símbolo se dibujan con tinta negra y con el acento de la tarjeta.
const simbolos = {
  'idea-01': ['M4 12v9h16v-9M9 21v-6h6v6', 'M2 10l3-7h14l3 7a3 3 0 0 1-5 1 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-1Z'],
  'idea-02': ['M12 2 3 5v6q0 6 9 11 9-5 9-11V5z', 'm8 11 3 3 6-7'],
  'idea-03': ['M3 3v18h18M9 20v-4m5 4v-6m5 6V9', 'm7 12 4-5 4 2 6-6m-5 0h5v5'],
  'idea-04': ['M3 6v14h18V7H3L17 3v4', 'M21 12h-6v4h6z'],
  'idea-05': ['M3 21h18M5 21V3h10v18m0-12h5v12', 'M9 7h2M9 11h2M9 15h2'],
  'idea-06': ['m3 21 6-6c-6-8 5-17 11-11s-3 17-11 11', 'M12 8h.1M16 8h.1M12 12h.1M16 12h.1'],
  'idea-07': ['M6 8h12', 'm2 12 3 6h14l3-6'],
  'idea-08': ['M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5', 'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'],
  'idea-09': ['M9 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0m0-1 7-6', 'M21 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0']
};

function pausarVideos(excepto) {
  for (const video of document.querySelectorAll('video')) {
    if (video !== excepto && !video.paused) video.pause();
  }
}

function configurarMedio(tarjeta, propuesta) {
  const imagen = tarjeta.querySelector('img');
  const demo = tarjeta.querySelector('.demo');
  const video = tarjeta.querySelector('video');
  const botones = tarjeta.querySelectorAll('.reproducir, .ver-video');
  const duracion = tarjeta.querySelector('.duracion');
  const pendiente = tarjeta.querySelector('.pendiente');
  const nombre = 'Video de ' + propuesta.titulo;
  demo.id = 'demo-' + propuesta.id;
  demo.setAttribute('aria-label', nombre);
  demo.querySelector('strong').textContent = propuesta.titulo;
  video.setAttribute('aria-label', nombre);

  imagen.addEventListener('error', () => imagen.remove());
  if (propuesta.portada) imagen.src = propuesta.portada;
  else imagen.remove();

  function sinVideo() {
    if (demo.open) demo.close();
    botones.forEach(boton => { boton.hidden = true; });
    pendiente.hidden = false;
  }

  if (!propuesta.video) {
    sinVideo();
    return;
  }
  video.addEventListener('error', sinVideo);
  video.addEventListener('loadedmetadata', () => {
    const segundos = Math.round(video.duration);
    if (Number.isFinite(segundos) && segundos > 0) {
      duracion.textContent = '· ' + segundos + ' s';
    }
  });

  video.addEventListener('play', () => {
    if (!video.paused) pausarVideos(video);
  });
  video.addEventListener('ended', () => demo.close());
  let posicion = 0;
  demo.addEventListener('close', () => {
    if (demo.open) return;
    video.pause();
    posicion = video.ended ? 0 : video.currentTime;
    // Liberar la descarga anterior al recorrer varias propuestas.
    video.preload = 'none';
    video.load();
  });
  demo.addEventListener('click', evento => {
    if (evento.target === demo) demo.close();
  });

  async function abrirVideo() {
    pausarVideos();
    demo.showModal();
    if (posicion > 0) video.currentTime = posicion;
    try {
      await video.play();
    } catch {
      // Si el navegador bloquea la reproducción, quedan los controles nativos.
      if (video.error) sinVideo();
    }
  }
  for (const boton of botones) {
    boton.setAttribute('aria-label', 'Ver video de ' + propuesta.titulo);
    boton.setAttribute('aria-controls', demo.id);
    boton.addEventListener('click', abrirVideo);
  }
  video.src = propuesta.video;
}

const numeroOriginal = p => Number(p.id.slice(-2));

function crearAcceso(p, indice) {
  if (indice % 3 !== 0) return;
  const enlace = document.createElement('a');
  enlace.href = '#propuesta-' + numeroOriginal(p);
  const orden = document.createElement('span');
  orden.setAttribute('aria-hidden', 'true');
  orden.textContent = 1 + indice / 3;
  const etiqueta = document.createElement('b');
  etiqueta.textContent = 'Bloque ';
  enlace.setAttribute('aria-label', 'Bloque ' + orden.textContent);
  enlace.append(etiqueta, orden);
  navegacion.append(enlace);
}

function renderizar(p) {
  const tarjeta = plantilla.content.firstElementChild.cloneNode(true);
  const indice = activas.childElementCount;
  tarjeta.id = p.estado === 'activa' ? 'propuesta-' + numeroOriginal(p) : 'archivo-' + (archivo.childElementCount + 1);
  const titulo = tarjeta.querySelector('h2');
  titulo.querySelector('span').textContent = p.titulo;
  titulo.id = 'titulo-' + p.id;
  const icono = titulo.querySelector('svg');
  for (const d of simbolos[p.id] || []) {
    const parte = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    parte.setAttribute('d', d);
    icono.append(parte);
  }
  if (!icono.childElementCount) icono.remove();
  tarjeta.setAttribute('aria-labelledby', titulo.id);
  
  tarjeta.querySelector('.descripcion').textContent = p.descripcion;
  tarjeta.querySelector('.ejemplo p').textContent = p.ejemplo;

  if (p.estado === 'activa') {
    tarjeta.querySelector('.numero').textContent = 'Propuesta ' + String(numeroOriginal(p)).padStart(2, '0');
    crearAcceso(p, indice);
    configurarMedio(tarjeta, p);
    if (typeof analisis !== 'undefined') agregarFoda(tarjeta, p);
    activas.append(tarjeta);
  } else if (p.estado === 'descartada') {
    tarjeta.querySelector('.numero').remove();
    if (p.video) {
      configurarMedio(tarjeta, p);
    } else {
      tarjeta.querySelector('.medio').remove();
      tarjeta.querySelector('.ver-video').remove();
    }
    archivo.append(tarjeta);
  }
}

function configurarVotacion() {
  if (typeof VOTACION_ABIERTA === 'undefined' || !VOTACION_ABIERTA ||
      !SUPABASE_URL || !SUPABASE_KEY.startsWith('sb_publishable_')) return;
  const form = document.getElementById('formulario');
  const nombre = document.getElementById('nombre');
  const opciones = document.getElementById('opciones');
  const contador = document.getElementById('contador');
  const enviar = document.getElementById('enviar');
  const error = document.getElementById('error');
  const exito = document.getElementById('exito');
  let enviando = false;

  // El número de la propuesta en el catálogo identifica el voto.
  const casillas = propuestas.filter(p => p.estado === 'activa').map(p => {
    const fila = document.createElement('label');
    const numero = document.createElement('b');
    numero.textContent = String(numeroOriginal(p)).padStart(2, '0');
    const casilla = document.createElement('input');
    casilla.type = 'checkbox';
    casilla.value = numeroOriginal(p);
    fila.append(numero, p.titulo, casilla);
    opciones.append(fila);
    return casilla;
  });

  function seleccion() {
    return casillas.filter(c => c.checked).map(c => Number(c.value));
  }

  function actualizar() {
    const n = seleccion().length;
    contador.value = n + ' / 3';
    nombre.readOnly = enviando;
    for (const c of casillas) c.disabled = enviando || (!c.checked && n >= 3);
    enviar.disabled = enviando || n !== 3 || !nombre.value.trim();
    enviar.textContent = enviando ? 'Enviando…' : 'Enviar voto →';
  }

  form.addEventListener('input', actualizar);
  form.addEventListener('submit', async evento => {
    evento.preventDefault();
    const voto = {nombre: nombre.value.trim(), propuestas: seleccion()};
    if (enviando || !voto.nombre || voto.propuestas.length !== 3) return;
    enviando = true;
    error.textContent = '';
    actualizar();
    try {
      const respuesta = await fetch(SUPABASE_URL + '/rest/v1/votos_tesina_ronda2', {
        method: 'POST',
        headers: {apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal'},
        body: JSON.stringify(voto),
        signal: AbortSignal.timeout(20000)
      });
      if (respuesta.status !== 201) {
        error.textContent = 'No se pudo guardar el voto. Consultá si la votación sigue abierta.';
        return;
      }
      form.reset();
      form.hidden = true;
      exito.hidden = false;
      if (dialogo.open) exito.focus();
    } catch {
      error.textContent = 'No pudimos confirmar el envío. Revisá tu conexión antes de reintentar.';
    } finally {
      enviando = false;
      actualizar();
    }
  });

  document.getElementById('volver').onclick = () => dialogo.close();
  dialogo.addEventListener('close', () => {
    if (!exito.hidden) {
      exito.hidden = true;
      form.hidden = false;
      opciones.scrollTop = 0;
    }
  });
  document.getElementById('aviso').hidden = true;
  votar.disabled = false;
  votar.addEventListener('click', () => {
    pausarVideos();
    actualizar();
    dialogo.showModal();
  });
}


const categorias = ['Fortaleza', 'Oportunidad', 'Debilidad', 'Amenaza'];

function elemento(tipo, texto, clase) {
  const nodo = document.createElement(tipo);
  if (texto) nodo.textContent = texto;
  if (clase) nodo.className = clase;
  return nodo;
}

function listaFoda(puntos) {
  const lista = elemento('ul');
  for (const punto of puntos) lista.append(elemento('li', punto));
  return lista;
}

function agregarFoda(tarjeta, propuesta) {
  const datos = analisis[propuesta.id];
  if (!datos) return;
  const resumen = elemento('section', '', 'foda');
  resumen.append(elemento('h3', 'Análisis FODA'));
  const detalle = elemento('dialog', '', 'foda-completo');
  detalle.id = 'foda-' + propuesta.id;
  const barra = elemento('header');
  const titulo = elemento('strong', 'FODA · ' + propuesta.titulo);
  titulo.id = detalle.id + '-titulo';
  detalle.setAttribute('aria-labelledby', titulo.id);
  const cerrar = elemento('button', '×');
  cerrar.type = 'button';
  cerrar.setAttribute('aria-label', 'Cerrar FODA');
  cerrar.onclick = () => detalle.close();
  barra.append(titulo, cerrar);
  const cuerpo = elemento('div', '', 'foda-cuerpo');
  cuerpo.tabIndex = 0;
  const matriz = elemento('div', '', 'foda-matriz');
  categorias.forEach((categoria, i) => {
    const linea = elemento('p');
    linea.append(elemento('b', categoria), ' ' + datos.resumen[i]);
    resumen.append(linea);
    const bloque = elemento('section');
    bloque.append(elemento('h3', categoria + (i === 1 || i === 2 ? 'es' : 's')), listaFoda(datos.listas[i]));
    matriz.append(bloque);
  });
  const alcance = elemento('section', '', 'foda-alcance');
  alcance.append(elemento('h3', 'Alcance inicial'), elemento('p', datos.alcance),
    elemento('h3', 'Incluye'), listaFoda(datos.incluye),
    elemento('h3', 'Fuera del alcance inicial'), elemento('p', datos.fuera));
  cuerpo.append(matriz, alcance);
  detalle.append(barra, cuerpo);
  const abrir = elemento('button', 'Ver FODA completo', 'ver-foda');
  abrir.type = 'button';
  abrir.setAttribute('aria-haspopup', 'dialog');
  abrir.setAttribute('aria-controls', detalle.id);
  abrir.onclick = () => {
    pausarVideos();
    detalle.showModal();
    cuerpo.scrollTop = 0;
  };
  detalle.onclick = evento => {
    if (evento.target === detalle) detalle.close();
  };
  resumen.append(abrir, detalle);
  tarjeta.querySelector('.ver-video').before(resumen);
}


propuestas.forEach(renderizar);
configurarVotacion();
