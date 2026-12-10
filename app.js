// ==========================================
// 1. CONEXIÓN A SUPABASE
// ==========================================
const SUPABASE_URL = 'https://bveowozfgvrfxkpjnthm.supabase.co';
const SUPABASE_KEY = 'sb_publishable_xJBQ5IaggAso3ss8P1TasQ_9hNVPc4v';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const NOMBRES_CLAVE_50 = [
  "Escuadrón Buñuelo", "Natilla Cósmica", "Los Grinch VIP", "Reno Rebelde",
  "Duende Nocturno", "Galleta Ninja", "Trineo Turbo", "Estrella Fugaz",
  "Muñeco de Nieve 3000", "Pino Galáctico", "Santa Secreto", "Cascabel Loco",
  "Chocolate Caliente", "Pingüino Polar", "Oso Invernal", "Nieve Eléctrica",
  "Regalo Misterioso", "Ángel Travieso", "Luces de Neón", "Villancico Rock",
  "Turrón Mágico", "Chimenea Express", "Bota Gigante", "Copo Atómico",
  "Reno con Gafas", "Duende Cafetero", "Polo Norte Club", "Esfera Dorada",
  "Bastón de Menta", "Lazo Perfecto", "Nochebuena Pro", "Despertar Navideño",
  "Brindis Estelar", "Cabaña Secreta", "Bufanda Voladora", "Guante Mágico",
  "Pavo Legendario", "Uvas de Medianoche", "Fuego Artificial", "Deseo Oculto",
  "Peluche Polar", "Taza Humeante", "Galleta de Jengibre", "Reno Veloz",
  "Trueno Invernal", "Sombra de Santa", "Chispa Festiva", "Nube de Algodón",
  "Corona de Pino", "Magia de Diciembre"
];

let salaActual = null;
let participantesSala = [];
let logoBase64Temporal = null;

// Utilidad para evitar inyección HTML con comillas o caracteres especiales
function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ==========================================
// 2. INICIO, EVENTOS DE TECLADO Y NIEVE
// ==========================================
window.addEventListener('DOMContentLoaded', async () => {
  generarNieve();
  configurarAtajosTeclado();

  const params = new URLSearchParams(window.location.search);
  const salaId = params.get('sala');

  if (!salaId) {
    document.getElementById('vistaCrearSala').classList.remove('oculto');
  } else {
    await cargarSala(salaId, params.get('panel') === '1');
  }
});

function configurarAtajosTeclado() {
  document.getElementById('loginSalaPass')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') ingresarComoOrganizadorInicio();
  });
  document.getElementById('inputPassAdmin')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') validarAdmin();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModalAdmin();
      cerrarModalAccesoInicio();
    }
  });
}

function cerrarSiEsFondo(event, modalId) {
  if (event.target.id === modalId) {
    document.getElementById(modalId).classList.add('oculto');
  }
}

function generarNieve() {
  const snow = document.getElementById('snowContainer');
  if (!snow) return;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 40; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    const size = Math.random() * 6 + 3;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.animationDuration = `${Math.random() * 7 + 5}s`;
    flake.style.animationDelay = `${Math.random() * 5}s`;
    flake.style.opacity = (Math.random() * 0.7 + 0.3).toFixed(2);
    fragment.appendChild(flake);
  }
  snow.appendChild(fragment);
}


function aplicarTemaVisual(tema = 'NAVIDAD') {
  document.body.classList.remove('tema-navidad', 'tema-amor', 'tema-corporativo');
  const mapa = { NAVIDAD: 'tema-navidad', AMOR_AMISTAD: 'tema-amor', CORPORATIVO: 'tema-corporativo' };
  document.body.classList.add(mapa[tema] || 'tema-navidad');

  const cont = document.getElementById('snowContainer');
  cont.innerHTML = '';
  if (tema === 'CORPORATIVO') return;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < 36; i++) {
    const el = document.createElement('div');
    if (tema === 'AMOR_AMISTAD') {
      el.className = 'particula-corazon';
      el.textContent = i % 2 === 0 ? '❤️' : '✨';
    } else {
      el.className = 'snowflake';
      const s = Math.random() * 6 + 3;
      el.style.width = `${s}px`;
      el.style.height = `${s}px`;
    }
    el.style.left = `${Math.random() * 100}vw`;
    el.style.animationDuration = `${Math.random() * 7 + 5}s`;
    el.style.animationDelay = `${Math.random() * 5}s`;
    frag.appendChild(el);
  }
  cont.appendChild(frag);
}

// ==========================================
// 3. SUBIDA DE LOGO Y EXTRACCIÓN DE COLOR
// ==========================================
function aplicarColorEnVivo(hexColor) {
  document.documentElement.style.setProperty('--color-primario', hexColor);
}

function limpiarFondoCanvas(ctx, width, height, tolerancia = 35) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const d = imgData.data;

  // Color de referencia tomado de la esquina superior izquierda
  const r0 = d[0], g0 = d[1], b0 = d[2], a0 = d[3];
  if (a0 < 20) return; // Ya tiene fondo transparente

  const visitado = new Uint8Array(width * height);
  const cola = [0, width - 1, (height - 1) * width, width * height - 1];

  const esSimilar = (idx) => {
    const p = idx * 4;
    return Math.abs(d[p] - r0) <= tolerancia &&
           Math.abs(d[p + 1] - g0) <= tolerancia &&
           Math.abs(d[p + 2] - b0) <= tolerancia;
  };

  while (cola.length > 0) {
    const idx = cola.pop();
    if (visitado[idx]) continue;
    visitado[idx] = 1;
    if (!esSimilar(idx)) continue;

    d[idx * 4 + 3] = 0; // Hacer transparente

    const x = idx % width;
    const y = Math.floor(idx / width);
    if (x > 0) cola.push(idx - 1);
    if (x < width - 1) cola.push(idx + 1);
    if (y > 0) cola.push(idx - width);
    if (y < height - 1) cola.push(idx + width);
  }

  ctx.putImageData(imgData, 0, 0);
}

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      logoBase64Temporal = canvas.toDataURL('image/webp', 0.82);

      document.getElementById('previewLogoImg').src = logoBase64Temporal;
      document.getElementById('previewLogoBox').classList.remove('oculto');

      const colorDetectado = extraerColorDominante(ctx, width, height);
      if (colorDetectado) {
        document.getElementById('newColor').value = colorDetectado;
        aplicarColorEnVivo(colorDetectado);
        document.getElementById('msgColorExtraido').innerText = `🎨 Color detectado del logo: ${colorDetectado}`;
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function extraerColorDominante(ctx, width, height) {
  const data = ctx.getImageData(0, 0, width, height).data;
  const conteo = {};
  let maxFrecuencia = 0;
  let colorGanador = null;

  for (let i = 0; i < data.length; i += 16) {
    const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
    if (a < 150) continue;
    if (r > 235 && g > 235 && b > 235) continue;
    if (r < 25 && g < 25 && b < 25) continue;

    const qr = Math.round(r / 24) * 24;
    const qg = Math.round(g / 24) * 24;
    const qb = Math.round(b / 24) * 24;
    const key = `${qr},${qg},${qb}`;

    conteo[key] = (conteo[key] || 0) + 1;
    if (conteo[key] > maxFrecuencia) {
      maxFrecuencia = conteo[key];
      colorGanador = [qr, qg, qb];
    }
  }

  if (!colorGanador) return null;
  const toHex = (n) => Math.min(255, n).toString(16).padStart(2, '0');
  return `#${toHex(colorGanador[0])}${toHex(colorGanador[1])}${toHex(colorGanador[2])}`;
}

// ==========================================
// 4. ACCESO DE ORGANIZADOR DESDE INICIO
// ==========================================
function abrirModalAccesoInicio() {
  document.getElementById('modalAccesoInicio').classList.remove('oculto');
  document.getElementById('loginSalaId').focus();
}

function cerrarModalAccesoInicio() {
  document.getElementById('modalAccesoInicio').classList.add('oculto');
}

async function ingresarComoOrganizadorInicio() {
  const salaId = document.getElementById('loginSalaId').value.trim().toLowerCase();
  const pass = document.getElementById('loginSalaPass').value.trim();

  if (!salaId || !pass) return alert('Ingresa el código de tu sala y tu contraseña.');

  const btn = document.getElementById('btnEntrarSalaInicio');
  btn.disabled = true;
  btn.innerText = 'Verificando...';

  const { data: sala, error } = await db
    .from('salas')
    .select('id, password_admin')
    .eq('id', salaId)
    .single();

  btn.disabled = false;
  btn.innerText = 'Entrar al Panel';

  if (error || !sala) {
    return alert('No se encontró ninguna sala con ese código. Verifica que esté bien escrito.');
  }
  if (sala.password_admin !== pass) {
    return alert('Contraseña incorrecta.');
  }

  sessionStorage.setItem(`admin_auth_${sala.id}`, pass);
  window.location.href = `?sala=${encodeURIComponent(sala.id)}&panel=1`;
}

// ==========================================
// 5. CREAR Y CARGAR SALA
// ==========================================
async function crearSala() {
  const nombre = document.getElementById('newNombre').value.trim();
  const modo = document.getElementById('newModo').value;
  const modoClaves = document.getElementById('newModoClaves').value;
  const monto = document.getElementById('newMonto').value.trim();
  const reglas = document.getElementById('newReglas').value.trim();
  const color = document.getElementById('newColor').value;
  const pass = document.getElementById('newPass').value.trim();

  if (!nombre || !pass) {
    return alert('Completa el nombre del evento y la contraseña de organizador.');
  }

  const baseSlug = nombre
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 18) || 'sala';
  const slug = `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`;

  const btn = document.getElementById('btnCrearSala');
  btn.disabled = true;
  btn.innerText = 'Creando sala...';

  const { error } = await db.from('salas').insert([{
    id: slug,
    nombre_evento: nombre,
    modo,
    modo_claves: modoClaves,
    monto_regalo: monto || null,
    reglas: reglas || null,
    logo_url: logoBase64Temporal || null,
    color_primario: color,
    fase: 'REGISTRO',
    password_admin: pass
  }]);

  if (error) {
    alert(`Error al crear la sala: ${error.message}`);
    btn.disabled = false;
    btn.innerText = '🚀 Crear Sala en Papelito';
    return;
  }

  sessionStorage.setItem(`admin_auth_${slug}`, pass);
  window.location.href = `?sala=${encodeURIComponent(slug)}&panel=1`;
}

async function cargarSala(salaId, abrirPanelAuto) {
  const { data: sala, error } = await db.from('salas').select('*').eq('id', salaId).single();

  if (error || !sala) {
    alert('Sala no encontrada. Serás redirigido al inicio.');
    window.location.href = window.location.pathname;
    return;
  }

  salaActual = sala;
  aplicarColorEnVivo(sala.color_primario || '#B22222');
  document.title = `${sala.nombre_evento} | Papelito`;
  document.getElementById('tituloEvento').innerText = sala.nombre_evento;
  document.getElementById('headerSala').classList.remove('oculto');
  document.getElementById('btnAbrirAdmin').classList.remove('oculto');

  if (sala.logo_url) {
    const img = document.getElementById('logoEvento');
    img.src = sala.logo_url;
    img.classList.remove('oculto');
  }

  if (sala.monto_regalo || sala.reglas) {
    document.getElementById('infoReglasBox').classList.remove('oculto');
    if (sala.monto_regalo) {
      const m = document.getElementById('mostrarMonto');
      m.querySelector('span').innerText = sala.monto_regalo;
      m.classList.remove('oculto');
    }
    if (sala.reglas) {
      const r = document.getElementById('mostrarReglas');
      r.querySelector('span').innerText = sala.reglas;
      r.classList.remove('oculto');
    }
  }

  const esFamiliar = sala.modo === 'FAMILIAR';
  document.getElementById('lblNombreReal').innerText = esFamiliar
    ? '🏠 Nombre del Núcleo Familiar *'
    : '👤 Tu Nombre Completo *';
  document.getElementById('regNombre').placeholder = esFamiliar
    ? 'Ej: Familia Forero'
    : 'Ej: María Gómez';
  document.getElementById('manNombre').placeholder = esFamiliar
    ? 'Nombre de la Familia *'
    : 'Nombre del Participante *';

  if (sala.modo_claves === 'SOLO_ORGANIZADOR') {
    document.getElementById('grupoClaveRegistro').classList.add('oculto');
  }

  await recargarParticipantes();
  renderizarVistaFaseActual();

  if (abrirPanelAuto && estaAutenticadoAdmin()) {
    history.replaceState(null, '', `?sala=${encodeURIComponent(sala.id)}`);
    abrirModalAdmin();
  }
}

function renderizarVistaFaseActual() {
  ['vistaRegistro', 'vistaSorteo', 'vistaConsulta'].forEach((id) => {
    document.getElementById(id).classList.add('oculto');
  });

  const badge = document.getElementById('badgeFase');
  if (salaActual.fase === 'REGISTRO') {
    badge.innerText = '📝 Fase 1: Inscripción';
    document.getElementById('vistaRegistro').classList.remove('oculto');
  } else if (salaActual.fase === 'SORTEO') {
    badge.innerText = '🎲 Fase 2: El Gran Sorteo';
    prepararVistaSorteo();
    document.getElementById('vistaSorteo').classList.remove('oculto');
  } else {
    badge.innerText = '🎁 Fase 3: Lista de Deseos';
    prepararVistaConsulta();
    document.getElementById('vistaConsulta').classList.remove('oculto');
  }
}

async function recargarParticipantes() {
  const { data: parts, error } = await db
    .from('participantes')
    .select('*')
    .eq('sala_id', salaActual.id)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error al cargar participantes:', error);
    return;
  }
  participantesSala = parts || [];
}

// ==========================================
// 6. FASE 1: REGISTRO
// ==========================================
function obtenerNombreClaveDisponible() {
  const usados = new Set(participantesSala.map((p) => p.nombre_clave.toLowerCase()));
  const disponibles = NOMBRES_CLAVE_50.filter((n) => !usados.has(n.toLowerCase()));
  if (disponibles.length > 0) {
    return disponibles[Math.floor(Math.random() * disponibles.length)];
  }
  let candidato = '';
  do {
    candidato = `Secreto #${Math.floor(100 + Math.random() * 900)}`;
  } while (usados.has(candidato.toLowerCase()));
  return candidato;
}

function sugerirNombreClave(inputId) {
  document.getElementById(inputId).value = obtenerNombreClaveDisponible();
}

async function registrarParticipante() {
  const nombre = document.getElementById('regNombre').value.trim();
  const esSecreto = salaActual.modo_claves === 'SOLO_ORGANIZADOR';
  const clave = esSecreto
    ? obtenerNombreClaveDisponible()
    : document.getElementById('regClave').value.trim();
  const op1 = document.getElementById('regOp1').value.trim();
  const op2 = document.getElementById('regOp2').value.trim();
  const op3 = document.getElementById('regOp3').value.trim();

  if (!nombre || !clave || !op1 || !op2 || !op3) {
    return alert('Todos los campos y las 3 opciones de regalo son obligatorios.');
  }

  const btn = document.getElementById('btnRegistrar');
  btn.disabled = true;
  btn.innerText = 'Guardando... 🛷';

  const { error } = await db.from('participantes').insert([{
    sala_id: salaActual.id,
    nombre_real: nombre,
    nombre_clave: clave,
    opcion_1: op1,
    opcion_2: op2,
    opcion_3: op3
  }]);

  if (error) {
    alert('Ese nombre o nombre clave ya está registrado en esta sala. Intenta con otro.');
    btn.disabled = false;
    btn.innerText = '✨ Completar Registro ✨';
    return;
  }

  await recargarParticipantes();
  document.getElementById('formRegistro').classList.add('oculto');
  document.getElementById('exitoRegistro').classList.remove('oculto');
}

// ==========================================
// 7. FASE 2: SORTEO (CON PREVENCIÓN DE BLOQUEO)
// ==========================================
function prepararVistaSorteo() {
  const select = document.getElementById('selectParticipante');
  const btn = document.getElementById('btnSacar');
  const pendientes = participantesSala.filter((p) => !p.ya_saco);

  document.getElementById('formSorteo').classList.remove('oculto');
  document.getElementById('resultadoSorteo').classList.add('oculto');
  btn.innerText = '🎁 Sacar mi Papelito 🎁';

  if (participantesSala.length < 2) {
    select.innerHTML = '<option value="">Se necesitan al menos 2 inscritos para sortear</option>';
    btn.disabled = true;
    return;
  }

  if (pendientes.length === 0) {
    select.innerHTML = '<option value="">¡Todos ya sacaron su papelito!</option>';
    btn.disabled = true;
    return;
  }

  btn.disabled = false;
  select.innerHTML = '<option value="">-- Selecciona tu nombre --</option>';
  pendientes.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.nombre_real;
    select.appendChild(opt);
  });
}

async function sacarPapelito() {
  const miId = document.getElementById('selectParticipante').value;
  if (!miId) return alert('Selecciona tu nombre primero.');

  const btn = document.getElementById('btnSacar');
  btn.disabled = true;
  btn.innerText = 'Mezclando papelitos... 🎲';

  const { data: actualizados, error: errFetch } = await db
    .from('participantes')
    .select('*')
    .eq('sala_id', salaActual.id);

  if (errFetch || !actualizados) {
    alert('Error de conexión. Intenta nuevamente.');
    btn.disabled = false;
    btn.innerText = '🎁 Sacar mi Papelito 🎁';
    return;
  }

  const yo = actualizados.find((p) => p.id === miId);
  if (!yo || yo.ya_saco) {
    alert('¡Ya habías sacado tu papelito anteriormente!');
    await recargarParticipantes();
    prepararVistaSorteo();
    return;
  }

  const yaAsignadosIds = new Set(actualizados.filter((p) => p.le_toca_a_id).map((p) => p.le_toca_a_id));
  const disponibles = actualizados.filter((p) => p.id !== miId && !yaAsignadosIds.has(p.id));

  if (disponibles.length === 0) {
    alert('Hubo un bloqueo en el último papelito. Pide al organizador reiniciar el sorteo.');
    btn.disabled = false;
    btn.innerText = '🎁 Sacar mi Papelito 🎁';
    return;
  }

  // Prevención de bloqueo cuando quedan exactamente 2 personas por sacar papelito
  let elegido = null;
  const sinSacar = actualizados.filter((p) => !p.ya_saco);
  if (sinSacar.length === 2) {
    const otroPendiente = sinSacar.find((p) => p.id !== miId);
    if (otroPendiente && disponibles.some((d) => d.id === otroPendiente.id)) {
      elegido = otroPendiente;
    }
  }

  if (!elegido) {
    elegido = disponibles[Math.floor(Math.random() * disponibles.length)];
  }

  const { error } = await db
    .from('participantes')
    .update({ le_toca_a_id: elegido.id, ya_saco: true })
    .eq('id', miId);

  if (error) {
    alert('Error al guardar el sorteo. Intenta de nuevo.');
    btn.disabled = false;
    btn.innerText = '🎁 Sacar mi Papelito 🎁';
    return;
  }

  await recargarParticipantes();
  document.getElementById('formSorteo').classList.add('oculto');
  document.getElementById('resultadoSorteo').classList.remove('oculto');
  document.getElementById('sorteoNombreClave').innerText = elegido.nombre_clave;
  document.getElementById('sorteoListaOpciones').innerHTML = `
    <li>${escapeHTML(elegido.opcion_1)}</li>
    <li>${escapeHTML(elegido.opcion_2)}</li>
    <li>${escapeHTML(elegido.opcion_3)}</li>
  `;
}

// ==========================================
// 8. FASE 3: CONSULTA
// ==========================================
function prepararVistaConsulta() {
  const select = document.getElementById('selectConsulta');
  const ordenados = [...participantesSala].sort((a, b) => a.nombre_clave.localeCompare(b.nombre_clave));

  document.getElementById('resultadoConsulta').classList.add('oculto');
  select.innerHTML = '<option value="">-- Elige un Nombre Clave --</option>';

  ordenados.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `🕵️ ${p.nombre_clave}`;
    select.appendChild(opt);
  });
}

function mostrarOpcionesConsulta() {
  const id = document.getElementById('selectConsulta').value;
  const caja = document.getElementById('resultadoConsulta');
  if (!id) return caja.classList.add('oculto');

  const p = participantesSala.find((x) => x.id === id);
  if (!p) return;

  document.getElementById('consultaTitulo').innerText = p.nombre_clave;
  document.getElementById('consultaListaOpciones').innerHTML = `
    <li><b>Opción 1:</b> ${escapeHTML(p.opcion_1)}</li>
    <li><b>Opción 2:</b> ${escapeHTML(p.opcion_2)}</li>
    <li><b>Opción 3:</b> ${escapeHTML(p.opcion_3)}</li>
  `;
  caja.classList.remove('oculto');
}

let ultimoPapelitoRevelado = null; // Guárdalo al recibir respuesta de revelar_papelito

function descargarTarjetaPapelito() {
  if (!ultimoPapelitoRevelado) return;
  const c = document.createElement('canvas');
  c.width = 900;
  c.height = 1120;
  const ctx = c.getContext('2d');

  // Fondo según tema y color primario
  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, salaActual.color_primario || '#B22222');
  grad.addColorStop(1, '#0F3D2E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Tarjeta crema central con borde dorado
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(60, 70, 780, 960, 36);
  ctx.fill();
  ctx.stroke();

  // Encabezado
  ctx.fillStyle = '#0F3D2E';
  ctx.font = 'bold 28px Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(salaActual.nombre_evento.toUpperCase(), 450, 155);

  ctx.fillStyle = '#666';
  ctx.font = '600 22px Nunito, sans-serif';
  ctx.fillText('🕵️ TU AMIGO SECRETO ES:', 450, 230);

  // Nombre Clave destacado
  ctx.fillStyle = salaActual.color_primario || '#B22222';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText(ultimoPapelitoRevelado.nombre_clave, 450, 315);

  // Caja de 3 opciones
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0F3D2E';
  ctx.font = 'bold 26px Nunito, sans-serif';
  ctx.fillText('🎁 Sus 3 opciones de regalo:', 120, 420);

  const ops = [ultimoPapelitoRevelado.opcion_1, ultimoPapelitoRevelado.opcion_2, ultimoPapelitoRevelado.opcion_3];
  ctx.fillStyle = '#2B2B2B';
  ctx.font = '26px Nunito, sans-serif';
  ops.forEach((op, idx) => {
    ctx.fillText(`${idx + 1}. ${op.slice(0, 44)}`, 125, 490 + idx * 80);
  });

  if (salaActual.monto_regalo) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F3D2E';
    ctx.font = 'bold 24px Nunito, sans-serif';
    ctx.fillText(`💰 Monto sugerido: ${salaActual.monto_regalo}`, 450, 820);
  }

  // Firma sutil
  ctx.textAlign = 'center';
  ctx.fillStyle = '#888';
  ctx.font = '20px Nunito, sans-serif';
  ctx.fillText('Creado gratis con Papelito • Desarrollado por Niko Freelance', 450, 965);

  const link = document.createElement('a');
  link.download = `Papelito-${ultimoPapelitoRevelado.nombre_clave.replace(/\s+/g, '-')}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  mostrarToast('🖼️ ¡Tarjeta descargada en tu dispositivo!');
}
// ==========================================
// 9. PANEL DEL ORGANIZADOR Y QR
// ==========================================
function estaAutenticadoAdmin() {
  return salaActual && sessionStorage.getItem(`admin_auth_${salaActual.id}`) === salaActual.password_admin;
}

async function abrirModalAdmin() {
  document.getElementById('modalAdmin').classList.remove('oculto');
  if (estaAutenticadoAdmin()) {
    await recargarParticipantes();
    mostrarControlesAdmin();
  } else {
    document.getElementById('adminLogin').classList.remove('oculto');
    document.getElementById('adminControles').classList.add('oculto');
    document.getElementById('inputPassAdmin').value = '';
    document.getElementById('inputPassAdmin').focus();
  }
}

function cerrarModalAdmin() {
  document.getElementById('modalAdmin').classList.add('oculto');
}

async function validarAdmin() {
  const pass = document.getElementById('inputPassAdmin').value.trim();
  if (pass !== salaActual.password_admin) return alert('Contraseña incorrecta.');

  sessionStorage.setItem(`admin_auth_${salaActual.id}`, pass);
  await recargarParticipantes();
  mostrarControlesAdmin();
}

function mostrarControlesAdmin() {
  document.getElementById('adminLogin').classList.add('oculto');
  document.getElementById('adminControles').classList.remove('oculto');

  document.getElementById('codigoSalaTexto').innerText = salaActual.id;
  const urlLimpia = `${window.location.origin}${window.location.pathname}?sala=${encodeURIComponent(salaActual.id)}`;
  document.getElementById('urlCompartir').value = urlLimpia;

  ['REGISTRO', 'SORTEO', 'CONSULTA'].forEach((f) => {
    document.getElementById(`btnFase${f}`).classList.toggle('activa', salaActual.fase === f);
  });

  renderizarResumenAdmin();
}

async function copiarEnlace() {
  const input = document.getElementById('urlCompartir');
  const btn = document.getElementById('btnCopiarEnlace');
  const textoOriginal = btn.innerText;

  try {
    await navigator.clipboard.writeText(input.value);
  } catch {
    input.select();
    input.setSelectionRange(0, 99999);
    document.execCommand('copy');
  }

  btn.innerText = '✅ ¡Copiado!';
  setTimeout(() => {
    btn.innerText = textoOriginal;
  }, 2000);
}

function generarQR() {
  if (typeof QRious === 'undefined') {
    return alert('No se pudo cargar el generador de QR. Recarga la página e intenta de nuevo.');
  }

  const url = document.getElementById('urlCompartir').value;
  const qrBox = document.getElementById('qrBox');

  new QRious({
    element: document.getElementById('qrCanvas'),
    value: url,
    size: 240,
    padding: 16,
    background: '#FFFFFF',
    foreground: salaActual.color_primario || '#0F3D2E'
  });

  qrBox.classList.remove('oculto');
}

function descargarQR() {
  const canvas = document.getElementById('qrCanvas');
  const enlace = document.createElement('a');
  enlace.download = `QR-Papelito-${salaActual.id}.png`;
  enlace.href = canvas.toDataURL('image/png');
  enlace.click();
}

async function agregarParticipanteManual() {
  const nombre = document.getElementById('manNombre').value.trim();
  const claveInput = document.getElementById('manClave').value.trim();
  const clave = claveInput || obtenerNombreClaveDisponible();
  const op1 = document.getElementById('manOp1').value.trim();
  const op2 = document.getElementById('manOp2').value.trim();
  const op3 = document.getElementById('manOp3').value.trim();

  if (!nombre || !op1 || !op2 || !op3) {
    return alert('Completa el nombre y las 3 opciones de regalo.');
  }

  const btn = document.getElementById('btnAgregarManual');
  btn.disabled = true;
  btn.innerText = 'Guardando...';

  const { error } = await db.from('participantes').insert([{
    sala_id: salaActual.id,
    nombre_real: nombre,
    nombre_clave: clave,
    opcion_1: op1,
    opcion_2: op2,
    opcion_3: op3
  }]);

  btn.disabled = false;
  btn.innerText = 'Guardar Participante';

  if (error) {
    return alert('No se pudo guardar: ese nombre o nombre clave ya existe en esta sala.');
  }

  ['manNombre', 'manClave', 'manOp1', 'manOp2', 'manOp3'].forEach((id) => {
    document.getElementById(id).value = '';
  });

  await recargarParticipantes();
  renderizarVistaFaseActual();
  renderizarResumenAdmin();
  alert(`✅ ${nombre} inscrito con nombre clave "${clave}".`);
}

let toastTimer = null;

function mostrarToast(mensaje, duracion = 4500) {
  const toast = document.getElementById('toastAviso');
  if (!toast) return;
  toast.textContent = mensaje;
  toast.classList.remove('oculto');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('oculto');
  }, duracion);
}

function actualizarGuiaOrganizador() {
  const guia = document.getElementById('guiaFaseAdmin');
  if (!guia || !salaActual) return;

  const total = participantesSala.length;
  const listos = participantesSala.filter((p) => p.ya_saco).length;

  if (salaActual.fase === 'REGISTRO') {
    if (total < 2) {
      guia.innerHTML = `💡 <b>Paso 1 (Registro):</b> Comparte el enlace o QR para que se inscriban (o agrégalos manualmente). Necesitas mínimo <b>2 inscritos</b> para activar el sorteo.`;
    } else {
      guia.innerHTML = `💡 <b>Paso 1 (Registro):</b> Ya hay <b>${total} inscritos</b>. Cuando estén todos completos, pulsa <b>"2. Sorteo"</b> para cerrar inscripciones y abrir los papelitos.`;
    }
  } else if (salaActual.fase === 'SORTEO') {
    if (total > 0 && listos === total) {
      guia.innerHTML = `✅ <b>¡Sorteo completo (${listos}/${total})!</b> Ya puedes activar <b>"3. Consulta"</b> para que revisen ideas de regalo por Nombre Clave.`;
    } else {
      guia.innerHTML = `💡 <b>Paso 2 (Sorteo — ${listos}/${total} listos):</b> Con el mismo enlace ya pueden sacar papelito. Cuando todos terminen, pasa a <b>"3. Consulta"</b>.`;
    }
  } else {
    guia.innerHTML = `💡 <b>Paso 3 (Consulta):</b> El enlace ahora muestra las 3 opciones de regalo por Nombre Clave sin revelar identidades. Usa tu <b>Control de Entrega</b> el día del evento.`;
  }
}

function renderizarResumenAdmin() {
  const contenedorResumen = document.getElementById('resumenAdmin');

  if (participantesSala.length === 0) {
    contenedorResumen.innerHTML = `
      <div style="margin-bottom:6px;"><b>Total inscritos: 0</b></div>
      <small style="color:#666;">Aún no hay participantes. Comparte el enlace o agrégalos manualmente arriba.</small>
    `;
  } else {
    let html = `<div style="margin-bottom:8px;"><b>Total inscritos: ${participantesSala.length}</b></div>`;
    participantesSala.forEach((p) => {
      const estado = p.ya_saco ? '✅ Ya sacó' : '⏳ Pendiente';
      html += `
        <div class="fila-admin">
          <div>
            <b>${escapeHTML(p.nombre_real)}</b> <span style="color:#666;">(${escapeHTML(p.nombre_clave)})</span><br>
            <small>${estado}</small>
          </div>
          <button type="button" class="btn-borrar-mini" data-id="${p.id}" onclick="eliminarParticipante('${p.id}')" title="Eliminar">🗑️</button>
        </div>
      `;
    });
    contenedorResumen.innerHTML = html;
    actualizarGuiaOrganizador();

  }

  const cajaParejas = document.getElementById('seccionEmparejamientos');
  if (salaActual.fase === 'SORTEO' || salaActual.fase === 'CONSULTA') {
    cajaParejas.classList.remove('oculto');
    const sorteados = participantesSala.filter((p) => p.ya_saco && p.le_toca_a_id);

    if (sorteados.length === 0) {
      document.getElementById('listaEmparejamientos').innerHTML =
        `<small style="color:#666;">Todavía nadie ha sacado su papelito. Presiona "🔄 Actualizar" para ver el avance.</small>`;
    } else {
      let htmlParejas = '';
      sorteados.forEach((p) => {
        const asignado = participantesSala.find((x) => x.id === p.le_toca_a_id);
        if (asignado) {
          htmlParejas += `
            <div class="fila-pareja">
              🎅 <b>${escapeHTML(p.nombre_real)}</b> ➡️ le regala a <b>${escapeHTML(asignado.nombre_real)}</b><br>
              <small style="color:#555;">🕵️ Clave en papelito: <i>${escapeHTML(asignado.nombre_clave)}</i></small>
            </div>
          `;
        }
      });
      document.getElementById('listaEmparejamientos').innerHTML = htmlParejas;
    }
  } else {
    cajaParejas.classList.add('oculto');
  }
}

async function eliminarParticipante(id) {
  const persona = participantesSala.find((p) => p.id === id);
  if (!persona) return;

  const asignador = participantesSala.find((p) => p.le_toca_a_id === id);
  const avisoExtra = asignador
    ? `\n\n⚠️ Nota: "${asignador.nombre_real}" ya había sacado a esta persona. Su turno quedará pendiente para volver a sortear.`
    : '';

  if (!confirm(`¿Seguro que quieres eliminar a "${persona.nombre_real}" de la sala?${avisoExtra}`)) return;

  // Liberar referencia FK si alguien ya había sacado a esta persona
  if (asignador) {
    await db
      .from('participantes')
      .update({ le_toca_a_id: null, ya_saco: false })
      .eq('le_toca_a_id', id);
  }

  const { error } = await db.from('participantes').delete().eq('id', id);
  if (error) return alert(`Error al eliminar participante: ${error.message}`);

  await recargarParticipantes();
  renderizarVistaFaseActual();
  renderizarResumenAdmin();
}

async function refrescarPanelAdmin() {
  await recargarParticipantes();
  renderizarVistaFaseActual();
  renderizarResumenAdmin();
}

async function cambiarFase(nuevaFase) {
  if (nuevaFase === salaActual.fase) return;

  if (nuevaFase === 'SORTEO' && participantesSala.length < 2) {
    mostrarToast('⚠️ Necesitas al menos 2 participantes inscritos antes de iniciar el sorteo.');
    return;
  }

  const { error } = await db.from('salas').update({ fase: nuevaFase }).eq('id', salaActual.id);
  if (error) return alert(`Error al cambiar fase: ${error.message}`);

  salaActual.fase = nuevaFase;
  await recargarParticipantes();
  renderizarVistaFaseActual();
  mostrarControlesAdmin();

  const avisosFase = {
    REGISTRO: '📝 Fase 1 activa: El enlace ahora muestra el formulario de inscripción.',
    SORTEO: '🎲 Fase 2 activa: Registro cerrado. Los jugadores ya pueden sacar papelito en el mismo enlace.',
    CONSULTA: '🎁 Fase 3 activa: El enlace ahora permite consultar regalos por Nombre Clave.'
  };
  mostrarToast(avisosFase[nuevaFase]);
}

async function reiniciarSorteoAdmin() {
  if (!confirm('¿Seguro que quieres borrar los resultados del sorteo actual? Los inscritos se mantendrán.')) return;

  const { error } = await db
    .from('participantes')
    .update({ le_toca_a_id: null, ya_saco: false })
    .eq('sala_id', salaActual.id);

  if (error) return alert(`Error al reiniciar sorteo: ${error.message}`);

  await recargarParticipantes();
  renderizarVistaFaseActual();
  renderizarResumenAdmin();
  alert('🔄 Sorteo reiniciado correctamente.');
}

async function compartirWhatsApp() {
  const url = document.getElementById('urlCompartir').value;
  const montoTxt = salaActual.monto_regalo ? `\n💰 Monto sugerido: ${salaActual.monto_regalo}` : '';
  const texto = `🎄 ¡Te invito a *${salaActual.nombre_evento}* en Papelito!${montoTxt}\n\nEntra aquí (sin descargas ni registro):\n${url}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: salaActual.nombre_evento, text: texto, url });
      return;
    } catch { /* Si cancela, abre WhatsApp directo */ }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
}

function descargarRespaldoCSV() {
  const filas = [['Participante', 'Su Nombre Clave', 'Estado', 'Le regala a', 'Clave asignada']];
  participantesSala.forEach((p) => {
    const dest = participantesSala.find((x) => x.id === p.le_toca_a_id);
    filas.push([
      p.nombre_real,
      p.nombre_clave,
      p.ya_saco ? 'Ya saco' : 'Pendiente',
      dest ? dest.nombre_real : '',
      dest ? dest.nombre_clave : ''
    ]);
  });

  // \uFEFF asegura que Excel lea tildes y eñes correctamente
  const csv = '\uFEFF' + filas.map((f) => f.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Control-Entrega-${salaActual.id}.csv`;
  a.click();
  mostrarToast('⬇️ Respaldo CSV descargado para usar sin internet.');
}
