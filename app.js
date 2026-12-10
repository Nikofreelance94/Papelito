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
let participantesPublicos = [];
let clavesUsadasPublicas = [];
let participantesAdmin = [];
let logoBase64Temporal = null;
let logoEditBase64 = null;
let ultimoPapelitoRevelado = null;
let esModoDemo = false;
let toastTimer = null;

// ==========================================
// 2. UTILIDADES: ESCAPE, TOAST Y CONFIRMACIÓN
// ==========================================
function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function mostrarToast(mensaje, duracion = 4200) {
  const toast = document.getElementById('toastAviso');
  if (!toast) return;
  toast.textContent = mensaje;
  toast.classList.remove('oculto');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('oculto'), duracion);
}

function mostrarConfirmacion(titulo, mensaje) {
  return new Promise((resolve) => {
    const modal = document.getElementById('modalConfirm');
    document.getElementById('confirmTitulo').innerText = titulo;
    document.getElementById('confirmMensaje').innerText = mensaje;
    modal.classList.remove('oculto');

    const cerrar = (valor) => {
      modal.classList.add('oculto');
      resolve(valor);
    };

    document.getElementById('btnConfirmAceptar').onclick = () => cerrar(true);
    document.getElementById('btnConfirmCancelar').onclick = () => cerrar(false);
  });
}

function cerrarSiEsFondo(event, modalId) {
  if (event.target.id === modalId) {
    document.getElementById(modalId).classList.add('oculto');
  }
}

// ==========================================
// 3. INICIO, TEMAS Y SALAS RECIENTES
// ==========================================
window.addEventListener('DOMContentLoaded', async () => {
  aplicarTemaVisual('NAVIDAD');
  configurarAtajosTeclado();

  const params = new URLSearchParams(window.location.search);
  const salaId = params.get('sala');

  if (!salaId) {
    document.getElementById('vistaCrearSala').classList.remove('oculto');
    mostrarSalasRecientes();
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
      cerrarModalEditarParticipante();
    }
  });
}

function aplicarTemaVisual(tema = 'NAVIDAD') {
  document.body.classList.remove('tema-navidad', 'tema-amor', 'tema-corporativo');
  const mapa = {
    NAVIDAD: 'tema-navidad',
    AMOR_AMISTAD: 'tema-amor',
    CORPORATIVO: 'tema-corporativo'
  };
  document.body.classList.add(mapa[tema] || 'tema-navidad');

  const cont = document.getElementById('snowContainer');
  if (!cont) return;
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

function aplicarColorEnVivo(hexColor) {
  document.documentElement.style.setProperty('--color-primario', hexColor);
}

function guardarSalaReciente(id, nombre) {
  try {
    const lista = JSON.parse(localStorage.getItem('papelito_salas_recientes') || '[]')
      .filter((s) => s.id !== id);
    lista.unshift({ id, nombre, fecha: Date.now() });
    localStorage.setItem('papelito_salas_recientes', JSON.stringify(lista.slice(0, 6)));
  } catch { /* Ignorar si localStorage está bloqueado */ }
}

function mostrarSalasRecientes() {
  const box = document.getElementById('boxSalasRecientes');
  if (!box) return;
  let lista = [];
  try {
    lista = JSON.parse(localStorage.getItem('papelito_salas_recientes') || '[]');
  } catch { return; }

  if (lista.length === 0) return;
  box.innerHTML = `<div class="bloque-label">🕒 Tus salas recientes:</div>` +
    lista.map((s) =>
      `<button type="button" class="chip-sala" onclick="window.location.href='?sala=${encodeURIComponent(s.id)}'">🎄 ${escapeHTML(s.nombre)}</button>`
    ).join('');
  box.classList.remove('oculto');
}

// ==========================================
// 4. SUBIDA DE LOGO, LIMPIEZA DE FONDO Y COLOR
// ==========================================
function limpiarFondoCanvas(ctx, width, height, tolerancia = 35) {
  const imgData = ctx.getImageData(0, 0, width, height);
  const d = imgData.data;

  const r0 = d[0], g0 = d[1], b0 = d[2], a0 = d[3];
  if (a0 < 20) return;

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

    d[idx * 4 + 3] = 0;

    const x = idx % width;
    const y = Math.floor(idx / width);
    if (x > 0) cola.push(idx - 1);
    if (x < width - 1) cola.push(idx + 1);
    if (y > 0) cola.push(idx - width);
    if (y < height - 1) cola.push(idx + width);
  }

  ctx.putImageData(imgData, 0, 0);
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

function procesarLogo(event, esEdicion = false) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const maxDim = 260;
      let width = img.width;
      let height = img.height;

      if (width > height && width > maxDim) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else if (height > maxDim) {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      const chkId = esEdicion ? 'chkLimpiarFondoEdit' : 'chkLimpiarFondo';
      if (document.getElementById(chkId)?.checked) {
        limpiarFondoCanvas(ctx, width, height);
      }

      const dataUrl = canvas.toDataURL('image/webp', 0.85);
      const colorDetectado = extraerColorDominante(ctx, width, height);

      if (esEdicion) {
        logoEditBase64 = dataUrl;
        if (colorDetectado) document.getElementById('editColor').value = colorDetectado;
        mostrarToast('🖼️ Nuevo logo cargado. Pulsa "Guardar cambios" para aplicarlo.');
      } else {
        logoBase64Temporal = dataUrl;
        document.getElementById('previewLogoImg').src = dataUrl;
        document.getElementById('previewLogoBox').classList.remove('oculto');
        if (colorDetectado) {
          document.getElementById('newColor').value = colorDetectado;
          aplicarColorEnVivo(colorDetectado);
          document.getElementById('msgColorExtraido').innerText = `🎨 Color detectado del logo: ${colorDetectado}`;
        }
      }
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// ==========================================
// 5. MODO DEMO INTERACTIVO
// ==========================================
function iniciarModoDemo() {
  esModoDemo = true;
  salaActual = {
    id: 'demo-papelito',
    nombre_evento: 'Intercambio Demo Oficina',
    modo: 'INDIVIDUAL',
    modo_claves: 'JUGADORES',
    tema: 'NAVIDAD',
    color_primario: '#B22222',
    monto_regalo: '$50.000 COP',
    reglas: 'Entrega el viernes a las 4 PM. ¡Mantén el secreto!',
    fase: 'SORTEO',
    total_participantes: 3
  };
  participantesPublicos = [
    { id: 'demo-1', nombre_real: 'Camila Gómez', ya_saco: false },
    { id: 'demo-2', nombre_real: 'Andrés Ruiz', ya_saco: false },
    { id: 'demo-3', nombre_real: 'Laura Torres', ya_saco: false }
  ];

  document.getElementById('vistaCrearSala').classList.add('oculto');
  aplicarEncabezadoSala(salaActual);
  renderizarVistaFaseActual();
  mostrarToast('👀 Modo Demo activo: elige un nombre, saca tu papelito y prueba la tarjeta PNG.');
}

// ==========================================
// 6. ACCESO ORGANIZADOR DESDE PORTADA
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

  if (!salaId || !pass) return mostrarToast('⚠️ Ingresa el código de tu sala y tu contraseña.');

  const btn = document.getElementById('btnEntrarSalaInicio');
  btn.disabled = true;
  btn.innerText = 'Verificando...';

  const { data, error } = await db.rpc('obtener_panel_admin', {
    p_sala_id: salaId,
    p_password: pass
  });

  btn.disabled = false;
  btn.innerText = 'Entrar al Panel';

  if (error || data?.error) {
    return mostrarToast(`⚠️ ${data?.error || 'Error de conexión al verificar la sala.'}`);
  }

  guardarSalaReciente(data.sala.id, data.sala.nombre_evento);
  sessionStorage.setItem(`admin_auth_${data.sala.id}`, pass);
  window.location.href = `?sala=${encodeURIComponent(data.sala.id)}&panel=1`;
}

// ==========================================
// 7. CREAR Y CARGAR SALA (VÍA RPC)
// ==========================================
async function crearSala() {
  const nombre = document.getElementById('newNombre').value.trim();
  const modo = document.getElementById('newModo').value;
  const modoClaves = document.getElementById('newModoClaves').value;
  const tema = document.getElementById('newTema').value;
  const monto = document.getElementById('newMonto').value.trim();
  const reglas = document.getElementById('newReglas').value.trim();
  const color = document.getElementById('newColor').value;
  const pass = document.getElementById('newPass').value.trim();

  if (!nombre || !pass) {
    return mostrarToast('⚠️ Completa el nombre del evento y la contraseña de organizador.');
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

  const { data, error } = await db.rpc('crear_sala', {
    p_id: slug,
    p_nombre_evento: nombre,
    p_modo: modo,
    p_modo_claves: modoClaves,
    p_tema: tema,
    p_monto_regalo: monto || null,
    p_reglas: reglas || null,
    p_logo_url: logoBase64Temporal || null,
    p_color_primario: color,
    p_password_admin: pass
  });

  if (error || data?.error) {
    mostrarToast(`⚠️ Error al crear la sala: ${data?.error || error.message}`);
    btn.disabled = false;
    btn.innerText = '🚀 Crear Sala en Papelito';
    return;
  }

  guardarSalaReciente(slug, nombre);
  sessionStorage.setItem(`admin_auth_${slug}`, pass);
  window.location.href = `?sala=${encodeURIComponent(slug)}&panel=1`;
}

function aplicarEncabezadoSala(sala) {
  aplicarTemaVisual(sala.tema || 'NAVIDAD');
  aplicarColorEnVivo(sala.color_primario || '#B22222');
  document.title = `${sala.nombre_evento} | Papelito`;
  document.getElementById('tituloEvento').innerText = sala.nombre_evento;
  document.getElementById('headerSala').classList.remove('oculto');

  const img = document.getElementById('logoEvento');
  if (sala.logo_url) {
    img.src = sala.logo_url;
    img.classList.remove('oculto');
  } else {
    img.classList.add('oculto');
  }

  const boxReglas = document.getElementById('infoReglasBox');
  const m = document.getElementById('mostrarMonto');
  const r = document.getElementById('mostrarReglas');

  if (sala.monto_regalo || sala.reglas) {
    boxReglas.classList.remove('oculto');
    if (sala.monto_regalo) {
      m.querySelector('span').innerText = sala.monto_regalo;
      m.classList.remove('oculto');
    } else {
      m.classList.add('oculto');
    }
    if (sala.reglas) {
      r.querySelector('span').innerText = sala.reglas;
      r.classList.remove('oculto');
    } else {
      r.classList.add('oculto');
    }
  } else {
    boxReglas.classList.add('oculto');
  }

  const esFamiliar = sala.modo === 'FAMILIAR';
  document.getElementById('lblNombreReal').innerText = esFamiliar
    ? '🏠 Nombre del Núcleo Familiar *'
    : '👤 Tu Nombre Completo *';
  document.getElementById('regNombre').placeholder = esFamiliar ? 'Ej: Familia Forero' : 'Ej: María Gómez';
  document.getElementById('manNombre').placeholder = esFamiliar ? 'Nombre de la Familia *' : 'Nombre del Participante *';

  document.getElementById('grupoClaveRegistro').classList.toggle('oculto', sala.modo_claves === 'SOLO_ORGANIZADOR');
}

async function cargarSala(salaId, abrirPanelAuto = false) {
  const { data, error } = await db.rpc('obtener_sala_publica', { p_sala_id: salaId });

  if (error || data?.error || !data?.sala) {
    mostrarToast('⚠️ Sala no encontrada. Redirigiendo al inicio...');
    setTimeout(() => { window.location.href = window.location.pathname; }, 1600);
    return;
  }

  salaActual = data.sala;
  participantesPublicos = data.participantes || [];
  clavesUsadasPublicas = data.claves_usadas || [];

  document.getElementById('btnAbrirAdmin').classList.remove('oculto');
  aplicarEncabezadoSala(salaActual);
  renderizarVistaFaseActual();

  if (abrirPanelAuto && sessionStorage.getItem(`admin_auth_${salaActual.id}`)) {
    history.replaceState(null, '', `?sala=${encodeURIComponent(salaActual.id)}`);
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

// ==========================================
// 8. FASE 1: REGISTRO
// ==========================================
function obtenerNombreClaveDisponible() {
  const listaUsadas = participantesAdmin.length > 0
    ? participantesAdmin.map((p) => p.nombre_clave.toLowerCase())
    : clavesUsadasPublicas.map((c) => String(c).toLowerCase());

  const usados = new Set(listaUsadas);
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
    return mostrarToast('⚠️ Todos los campos y las 3 opciones de regalo son obligatorios.');
  }

  const btn = document.getElementById('btnRegistrar');
  btn.disabled = true;
  btn.innerText = 'Guardando... 🛷';

  const { data, error } = await db.rpc('registrar_participante', {
    p_sala_id: salaActual.id,
    p_nombre_real: nombre,
    p_nombre_clave: clave,
    p_op1: op1,
    p_op2: op2,
    p_op3: op3
  });

  if (error || data?.error) {
    mostrarToast(`⚠️ ${data?.error || 'Error al registrar. Intenta de nuevo.'}`);
    btn.disabled = false;
    btn.innerText = '✨ Completar Registro ✨';
    return;
  }

  document.getElementById('formRegistro').classList.add('oculto');
  document.getElementById('exitoRegistro').classList.remove('oculto');
  mostrarToast('🎉 ¡Te registraste correctamente!');
}

// ==========================================
// 9. FASE 2: SORTEO + TARJETA PNG
// ==========================================
function prepararVistaSorteo() {
  const select = document.getElementById('selectParticipante');
  const btn = document.getElementById('btnSacar');
  const pendientes = participantesPublicos.filter((p) => !p.ya_saco);

  document.getElementById('formSorteo').classList.remove('oculto');
  document.getElementById('resultadoSorteo').classList.add('oculto');
  btn.innerText = '🎁 Sacar mi Papelito 🎁';

  if (participantesPublicos.length < 2) {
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
  if (!miId) return mostrarToast('⚠️ Selecciona tu nombre primero.');

  if (esModoDemo) {
    ultimoPapelitoRevelado = {
      nombre_clave: 'Natilla Cósmica',
      opcion_1: 'Café colombiano de origen',
      opcion_2: 'Libreta de puntos minimalista',
      opcion_3: 'Termo térmico en acero'
    };
    mostrarResultadoSorteo(ultimoPapelitoRevelado);
    return;
  }

  const btn = document.getElementById('btnSacar');
  btn.disabled = true;
  btn.innerText = 'Abriendo papelito... 🎲';

  const { data, error } = await db.rpc('revelar_papelito', {
    p_sala_id: salaActual.id,
    p_participante_id: miId
  });

  if (error || data?.error) {
    mostrarToast(`⚠️ ${data?.error || 'Error al abrir el papelito.'}`);
    btn.disabled = false;
    btn.innerText = '🎁 Sacar mi Papelito 🎁';
    await cargarSala(salaActual.id, false);
    return;
  }

  ultimoPapelitoRevelado = data;
  mostrarResultadoSorteo(data);
}

function mostrarResultadoSorteo(res) {
  document.getElementById('formSorteo').classList.add('oculto');
  document.getElementById('resultadoSorteo').classList.remove('oculto');
  document.getElementById('sorteoNombreClave').innerText = res.nombre_clave;
  document.getElementById('sorteoListaOpciones').innerHTML = `
    <li>${escapeHTML(res.opcion_1)}</li>
    <li>${escapeHTML(res.opcion_2)}</li>
    <li>${escapeHTML(res.opcion_3)}</li>
  `;
}

function descargarTarjetaPapelito() {
  if (!ultimoPapelitoRevelado) return mostrarToast('⚠️ Primero saca tu papelito.');

  const c = document.createElement('canvas');
  c.width = 900;
  c.height = 1120;
  const ctx = c.getContext('2d');

  const styles = getComputedStyle(document.body);
  const fondo2 = styles.getPropertyValue('--fondo-2').trim() || '#0F3D2E';
  const dorado = styles.getPropertyValue('--dorado').trim() || '#D4AF37';
  const primario = salaActual.color_primario || '#B22222';

  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, primario);
  grad.addColorStop(1, fondo2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = dorado;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(60, 70, 780, 960, 36);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = fondo2;
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(salaActual.nombre_evento.toUpperCase().slice(0, 34), 450, 155);

  ctx.fillStyle = '#666666';
  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillText('🕵️ TU AMIGO SECRETO ES:', 450, 235);

  ctx.fillStyle = primario;
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillText(ultimoPapelitoRevelado.nombre_clave, 450, 320);

  ctx.textAlign = 'left';
  ctx.fillStyle = fondo2;
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.fillText('🎁 Sus 3 opciones de regalo:', 120, 425);

  const ops = [ultimoPapelitoRevelado.opcion_1, ultimoPapelitoRevelado.opcion_2, ultimoPapelitoRevelado.opcion_3];
  ctx.fillStyle = '#2B2B2B';
  ctx.font = '26px Inter, sans-serif';
  ops.forEach((op, idx) => {
    const texto = String(op || '');
    const corto = texto.length > 44 ? `${texto.slice(0, 42)}…` : texto;
    ctx.fillText(`${idx + 1}. ${corto}`, 125, 495 + idx * 80);
  });

  if (salaActual.monto_regalo) {
    ctx.textAlign = 'center';
    ctx.fillStyle = fondo2;
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText(`💰 Monto sugerido: ${salaActual.monto_regalo}`, 450, 825);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#888888';
  ctx.font = '20px Inter, sans-serif';
  ctx.fillText('Creado gratis con Papelito • Desarrollado por Niko Freelance', 450, 965);

  const link = document.createElement('a');
  link.download = `Papelito-${ultimoPapelitoRevelado.nombre_clave.replace(/\s+/g, '-')}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  mostrarToast('🖼️ ¡Tarjeta PNG descargada en tu dispositivo!');
}

// ==========================================
// 10. FASE 3: CONSULTA
// ==========================================
function prepararVistaConsulta() {
  const select = document.getElementById('selectConsulta');
  document.getElementById('resultadoConsulta').classList.add('oculto');
  select.innerHTML = '<option value="">-- Elige un Nombre Clave --</option>';

  participantesPublicos.forEach((p) => {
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

  const p = participantesPublicos.find((x) => x.id === id);
  if (!p) return;

  document.getElementById('consultaTitulo').innerText = p.nombre_clave;
  document.getElementById('consultaListaOpciones').innerHTML = `
    <li><b>Opción 1:</b> ${escapeHTML(p.opcion_1)}</li>
    <li><b>Opción 2:</b> ${escapeHTML(p.opcion_2)}</li>
    <li><b>Opción 3:</b> ${escapeHTML(p.opcion_3)}</li>
  `;
  caja.classList.remove('oculto');
}

// ==========================================
// 11. PANEL DE ORGANIZADOR (100% RPC)
// ==========================================
function getAdminPass() {
  return salaActual ? sessionStorage.getItem(`admin_auth_${salaActual.id}`) : null;
}

async function abrirModalAdmin() {
  document.getElementById('modalAdmin').classList.remove('oculto');
  const pass = getAdminPass();
  if (pass) {
    const ok = await cargarDatosPanelAdmin(pass, true);
    if (ok) return;
  }
  document.getElementById('adminLogin').classList.remove('oculto');
  document.getElementById('adminControles').classList.add('oculto');
  document.getElementById('inputPassAdmin').value = '';
  document.getElementById('inputPassAdmin').focus();
}

function cerrarModalAdmin() {
  document.getElementById('modalAdmin').classList.add('oculto');
}

async function validarAdmin() {
  const pass = document.getElementById('inputPassAdmin').value.trim();
  if (!pass) return mostrarToast('⚠️ Ingresa tu contraseña.');

  const btn = document.getElementById('btnValidarAdmin');
  btn.disabled = true;
  btn.innerText = 'Verificando...';

  const ok = await cargarDatosPanelAdmin(pass, false);
  btn.disabled = false;
  btn.innerText = 'Ingresar';

  if (ok) {
    sessionStorage.setItem(`admin_auth_${salaActual.id}`, pass);
    guardarSalaReciente(salaActual.id, salaActual.nombre_evento);
  }
}

async function cargarDatosPanelAdmin(pass, silencioso = false) {
  const { data, error } = await db.rpc('obtener_panel_admin', {
    p_sala_id: salaActual.id,
    p_password: pass
  });

  if (error || data?.error) {
    if (!silencioso) mostrarToast(`⚠️ ${data?.error || 'Error de conexión.'}`);
    return false;
  }

  salaActual = { ...salaActual, ...data.sala };
  participantesAdmin = data.participantes || [];
  aplicarEncabezadoSala(salaActual);
  mostrarControlesAdmin();
  return true;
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

  // Precargar formulario de edición de sala
  document.getElementById('editNombre').value = salaActual.nombre_evento || '';
  document.getElementById('editTema').value = salaActual.tema || 'NAVIDAD';
  document.getElementById('editColor').value = salaActual.color_primario || '#B22222';
  document.getElementById('editMonto').value = salaActual.monto_regalo || '';
  document.getElementById('editReglas').value = salaActual.reglas || '';
  logoEditBase64 = null;

  renderizarResumenAdmin();
  renderizarExclusiones();
}

function actualizarGuiaOrganizador() {
  const guia = document.getElementById('guiaFaseAdmin');
  if (!guia || !salaActual) return;

  const total = participantesAdmin.length;
  const listos = participantesAdmin.filter((p) => p.ya_saco).length;

  if (salaActual.fase === 'REGISTRO') {
    if (total < 2) {
      guia.innerHTML = `💡 <b>Paso 1 (Registro):</b> Comparte el enlace, WhatsApp o QR (o agrega personas manualmente). Necesitas mínimo <b>2 inscritos</b> para activar el sorteo.`;
    } else {
      guia.innerHTML = `💡 <b>Paso 1 (Registro):</b> Ya hay <b>${total} inscritos</b>. Si necesitas exclusiones, configúralas abajo y luego pulsa <b>"2. Sorteo"</b>.`;
    }
  } else if (salaActual.fase === 'SORTEO') {
    if (total > 0 && listos === total) {
      guia.innerHTML = `✅ <b>¡Sorteo completo (${listos}/${total})!</b> Ya puedes activar <b>"3. Consulta"</b> para que revisen regalos por Nombre Clave.`;
    } else {
      guia.innerHTML = `💡 <b>Paso 2 (Sorteo — ${listos}/${total} listos):</b> Con el mismo enlace ya pueden sacar papelito. El sorteo ya está calculado sin bloqueos.`;
    }
  } else {
    guia.innerHTML = `💡 <b>Paso 3 (Consulta):</b> El enlace ahora muestra las 3 opciones de regalo por Nombre Clave sin revelar identidades. Descarga el CSV para tu entrega.`;
  }
}

function renderizarResumenAdmin() {
  const contenedor = document.getElementById('resumenAdmin');

  if (participantesAdmin.length === 0) {
    contenedor.innerHTML = `
      <div style="margin-bottom:6px;"><b>Total inscritos: 0</b></div>
      <small style="color:#666;">Aún no hay participantes. Comparte el enlace o agrégalos manualmente arriba.</small>
    `;
  } else {
    let html = `<div style="margin-bottom:8px;"><b>Total inscritos: ${participantesAdmin.length}</b></div>`;
    participantesAdmin.forEach((p) => {
      const estado = p.ya_saco ? '✅ Ya sacó' : '⏳ Pendiente';
      html += `
        <div class="fila-admin">
          <div>
            <b>${escapeHTML(p.nombre_real)}</b> <span style="color:#666;">(${escapeHTML(p.nombre_clave)})</span><br>
            <small>${estado}</small>
          </div>
          <div class="acciones-fila">
            <button type="button" class="btn-editar-mini" onclick="abrirModalEditarParticipante('${p.id}')" title="Editar">✏️</button>
            <button type="button" class="btn-borrar-mini" onclick="eliminarParticipante('${p.id}')" title="Eliminar">🗑️</button>
          </div>
        </div>
      `;
    });
    contenedor.innerHTML = html;
  }

  actualizarGuiaOrganizador();

  const cajaParejas = document.getElementById('seccionEmparejamientos');
  if (salaActual.fase === 'SORTEO' || salaActual.fase === 'CONSULTA') {
    cajaParejas.classList.remove('oculto');
    const emparejados = participantesAdmin.filter((p) => p.le_toca_a_id);

    if (emparejados.length === 0) {
      document.getElementById('listaEmparejamientos').innerHTML =
        `<small style="color:#666;">Activa la fase de Sorteo para generar las parejas.</small>`;
    } else {
      document.getElementById('listaEmparejamientos').innerHTML = emparejados.map((p) => {
        const dest = participantesAdmin.find((x) => x.id === p.le_toca_a_id);
        if (!dest) return '';
        const icono = p.ya_saco ? '✅' : '⏳';
        return `
          <div class="fila-pareja">
            ${icono} <b>${escapeHTML(p.nombre_real)}</b> ➡️ le regala a <b>${escapeHTML(dest.nombre_real)}</b><br>
            <small style="color:#555;">🕵️ Clave en papelito: <i>${escapeHTML(dest.nombre_clave)}</i></small>
          </div>
        `;
      }).join('');
    }
  } else {
    cajaParejas.classList.add('oculto');
  }
}

// ==========================================
// 12. COMPARTIR, QR Y RESPALDO OFFLINE
// ==========================================
async function copiarEnlace() {
  const input = document.getElementById('urlCompartir');
  const btn = document.getElementById('btnCopiarEnlace');
  const original = btn.innerText;

  try {
    await navigator.clipboard.writeText(input.value);
  } catch {
    input.select();
    document.execCommand('copy');
  }

  btn.innerText = '✅ ¡Listo!';
  mostrarToast('📋 Enlace copiado al portapapeles.');
  setTimeout(() => { btn.innerText = original; }, 2000);
}

async function compartirWhatsApp() {
  const url = document.getElementById('urlCompartir').value;
  const montoTxt = salaActual.monto_regalo ? `\n💰 Monto sugerido: ${salaActual.monto_regalo}` : '';
  const texto = `🎄 ¡Te invito a *${salaActual.nombre_evento}* en Papelito!${montoTxt}\n\nEntra aquí (sin descargas ni registro):\n${url}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: salaActual.nombre_evento, text: texto, url });
      return;
    } catch { /* Continúa a WhatsApp directo */ }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
}

function generarQR() {
  if (typeof QRious === 'undefined') {
    return mostrarToast('⚠️ No se pudo cargar el generador de QR. Recarga la página.');
  }
  const url = document.getElementById('urlCompartir').value;
  new QRious({
    element: document.getElementById('qrCanvas'),
    value: url,
    size: 240,
    padding: 16,
    background: '#FFFFFF',
    foreground: salaActual.color_primario || '#0F3D2E'
  });
  document.getElementById('qrBox').classList.remove('oculto');
}

function descargarQR() {
  const canvas = document.getElementById('qrCanvas');
  const enlace = document.createElement('a');
  enlace.download = `QR-Papelito-${salaActual.id}.png`;
  enlace.href = canvas.toDataURL('image/png');
  enlace.click();
}

async function copiarRespaldoTexto() {
  const lineas = [`CONTROL DE ENTREGA - ${salaActual.nombre_evento}`, ''];
  participantesAdmin.forEach((p) => {
    const dest = participantesAdmin.find((x) => x.id === p.le_toca_a_id);
    if (dest) {
      lineas.push(`• ${p.nombre_real} -> le regala a ${dest.nombre_real} (Clave: ${dest.nombre_clave})`);
    }
  });
  try {
    await navigator.clipboard.writeText(lineas.join('\n'));
    mostrarToast('📋 Lista de entrega copiada. ¡Pégala en tus notas para respaldo!');
  } catch {
    mostrarToast('⚠️ No se pudo copiar. Usa el botón Descargar CSV.');
  }
}

function descargarRespaldoCSV() {
  const filas = [['Participante', 'Su Nombre Clave', 'Ya Saco', 'Le Regala A', 'Clave Asignada']];
  participantesAdmin.forEach((p) => {
    const dest = participantesAdmin.find((x) => x.id === p.le_toca_a_id);
    filas.push([
      p.nombre_real,
      p.nombre_clave,
      p.ya_saco ? 'Si' : 'No',
      dest ? dest.nombre_real : '',
      dest ? dest.nombre_clave : ''
    ]);
  });

  const csv = '\uFEFF' + filas.map((f) => f.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Control-Entrega-${salaActual.id}.csv`;
  a.click();
  mostrarToast('⬇️ Respaldo CSV descargado para usar sin internet.');
}

// ==========================================
// 13. EDICIÓN DE SALA, EXCLUSIONES Y PARTICIPANTES
// ==========================================
async function guardarEdicionSala() {
  const btn = document.getElementById('btnGuardarSala');
  btn.disabled = true;
  btn.innerText = 'Guardando...';

  const { data, error } = await db.rpc('actualizar_sala_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminPass(),
    p_nombre_evento: document.getElementById('editNombre').value.trim(),
    p_tema: document.getElementById('editTema').value,
    p_color_primario: document.getElementById('editColor').value,
    p_monto_regalo: document.getElementById('editMonto').value.trim() || null,
    p_reglas: document.getElementById('editReglas').value.trim() || null,
    p_logo_url: logoEditBase64 || null,
    p_exclusiones: salaActual.exclusiones || []
  });

  btn.disabled = false;
  btn.innerText = '💾 Guardar cambios del evento';

  if (error || data?.error) {
    return mostrarToast(`⚠️ ${data?.error || error.message}`);
  }

  await cargarDatosPanelAdmin(getAdminPass(), true);
  guardarSalaReciente(salaActual.id, salaActual.nombre_evento);
  mostrarToast('✅ Configuración del evento actualizada.');
}

function renderizarExclusiones() {
  const selA = document.getElementById('excA');
  const selB = document.getElementById('excB');
  const lista = document.getElementById('listaExclusiones');

  const opts = '<option value="">-- Selecciona participante --</option>' +
    participantesAdmin.map((p) => `<option value="${p.id}">${escapeHTML(p.nombre_real)}</option>`).join('');
  selA.innerHTML = opts;
  selB.innerHTML = opts;

  const excs = Array.isArray(salaActual.exclusiones) ? salaActual.exclusiones : [];
  if (excs.length === 0) {
    lista.innerHTML = `<small style="color:#666;">Sin restricciones activas.</small>`;
    return;
  }

  lista.innerHTML = excs.map((ex, idx) => {
    const pA = participantesAdmin.find((p) => p.id === ex.a);
    const pB = participantesAdmin.find((p) => p.id === ex.b);
    if (!pA || !pB) return '';
    return `
      <div class="item-exclusion">
        <span>🚫 <b>${escapeHTML(pA.nombre_real)}</b> ↔ <b>${escapeHTML(pB.nombre_real)}</b></span>
        <button type="button" class="btn-borrar-mini" onclick="eliminarExclusion(${idx})">✕</button>
      </div>
    `;
  }).join('');
}

async function agregarExclusion() {
  const a = document.getElementById('excA').value;
  const b = document.getElementById('excB').value;
  if (!a || !b) return mostrarToast('⚠️ Selecciona dos participantes.');
  if (a === b) return mostrarToast('⚠️ Debes elegir dos personas diferentes.');

  const excs = Array.isArray(salaActual.exclusiones) ? [...salaActual.exclusiones] : [];
  const yaExiste = excs.some((ex) => (ex.a === a && ex.b === b) || (ex.a === b && ex.b === a));
  if (yaExiste) return mostrarToast('⚠️ Esa restricción ya existe.');

  excs.push({ a, b });
  await guardarExclusionesRPC(excs);
}

async function eliminarExclusion(index) {
  const excs = Array.isArray(salaActual.exclusiones) ? [...salaActual.exclusiones] : [];
  excs.splice(index, 1);
  await guardarExclusionesRPC(excs);
}

async function guardarExclusionesRPC(nuevasExcs) {
  const { data, error } = await db.rpc('actualizar_sala_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminPass(),
    p_nombre_evento: salaActual.nombre_evento,
    p_tema: salaActual.tema || 'NAVIDAD',
    p_color_primario: salaActual.color_primario,
    p_monto_regalo: salaActual.monto_regalo,
    p_reglas: salaActual.reglas,
    p_logo_url: null,
    p_exclusiones: nuevasExcs
  });

  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);
  salaActual.exclusiones = nuevasExcs;
  renderizarExclusiones();
  mostrarToast('✅ Exclusiones actualizadas.');
}

async function agregarParticipanteManual() {
  const nombre = document.getElementById('manNombre').value.trim();
  const clave = document.getElementById('manClave').value.trim() || obtenerNombreClaveDisponible();
  const op1 = document.getElementById('manOp1').value.trim();
  const op2 = document.getElementById('manOp2').value.trim();
  const op3 = document.getElementById('manOp3').value.trim();

  if (!nombre || !op1 || !op2 || !op3) {
    return mostrarToast('⚠️ Completa el nombre y las 3 opciones de regalo.');
  }

  const btn = document.getElementById('btnAgregarManual');
  btn.disabled = true;
  btn.innerText = 'Guardando...';

  const { data, error } = await db.rpc('gestionar_participante_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminPass(),
    p_accion: 'CREAR',
    p_nombre_real: nombre,
    p_nombre_clave: clave,
    p_op1: op1,
    p_op2: op2,
    p_op3: op3
  });

  btn.disabled = false;
  btn.innerText = 'Guardar Participante';

  if (error || data?.error) {
    return mostrarToast(`⚠️ ${data?.error || error.message}`);
  }

  ['manNombre', 'manClave', 'manOp1', 'manOp2', 'manOp3'].forEach((id) => {
    document.getElementById(id).value = '';
  });

  await refrescarPanelAdmin();
  mostrarToast(`✅ ${nombre} inscrito con clave "${clave}".`);
}

function abrirModalEditarParticipante(id) {
  const p = participantesAdmin.find((x) => x.id === id);
  if (!p) return;
  document.getElementById('editPartId').value = p.id;
  document.getElementById('editPartNombre').value = p.nombre_real;
  document.getElementById('editPartClave').value = p.nombre_clave;
  document.getElementById('editPartOp1').value = p.opcion_1;
  document.getElementById('editPartOp2').value = p.opcion_2;
  document.getElementById('editPartOp3').value = p.opcion_3;
  document.getElementById('modalEditarParticipante').classList.remove('oculto');
}

function cerrarModalEditarParticipante() {
  document.getElementById('modalEditarParticipante').classList.add('oculto');
}

async function guardarEdicionParticipante() {
  const id = document.getElementById('editPartId').value;
  const nombre = document.getElementById('editPartNombre').value.trim();
  const clave = document.getElementById('editPartClave').value.trim();
  const op1 = document.getElementById('editPartOp1').value.trim();
  const op2 = document.getElementById('editPartOp2').value.trim();
  const op3 = document.getElementById('editPartOp3').value.trim();

  if (!nombre || !clave || !op1 || !op2 || !op3) {
    return mostrarToast('⚠️ Todos los campos son obligatorios.');
  }

  const btn = document.getElementById('btnGuardarPart');
  btn.disabled = true;

  const { data, error } = await db.rpc('gestionar_participante_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminPass(),
    p_accion: 'EDITAR',
    p_participante_id: id,
    p_nombre_real: nombre,
    p_nombre_clave: clave,
    p_op1: op1,
    p_op2: op2,
    p_op3: op3
  });

  btn.disabled = false;
  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  cerrarModalEditarParticipante();
  await refrescarPanelAdmin();
  mostrarToast('✅ Participante actualizado.');
}

async function eliminarParticipante(id) {
  const p = participantesAdmin.find((x) => x.id === id);
  if (!p) return;

  const confirmado = await mostrarConfirmacion(
    '🗑️ Eliminar participante',
    `¿Seguro que deseas eliminar a "${p.nombre_real}" de la sala?`
  );
  if (!confirmado) return;

  const { data, error } = await db.rpc('gestionar_participante_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminPass(),
    p_accion: 'ELIMINAR',
    p_participante_id: id
  });

  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  await refrescarPanelAdmin();
  mostrarToast(`✅ ${p.nombre_real} fue eliminado.`);
}

async function refrescarPanelAdmin() {
  await cargarSala(salaActual.id, false);
  await cargarDatosPanelAdmin(getAdminPass(), true);
}

async function cambiarFase(nuevaFase) {
  if (nuevaFase === salaActual.fase) return;

  const { data, error } = await db.rpc('cambiar_fase_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminPass(),
    p_nueva_fase: nuevaFase
  });

  if (error || data?.error) {
    return mostrarToast(`⚠️ ${data?.error || error.message}`);
  }

  await refrescarPanelAdmin();

  const avisos = {
    REGISTRO: '📝 Fase 1 activa: El enlace muestra el formulario de inscripción.',
    SORTEO: '🎲 Fase 2 activa: Parejas calculadas sin bloqueos. ¡Ya pueden sacar papelito!',
    CONSULTA: '🎁 Fase 3 activa: El enlace muestra ideas de regalo por Nombre Clave.'
  };
  mostrarToast(avisos[nuevaFase]);
}

async function reiniciarSorteoAdmin() {
  const confirmado = await mostrarConfirmacion(
    '🔄 Reiniciar Sorteo',
    'Se borrarán las parejas actuales y la sala volverá a Fase 1 (los inscritos se conservan). ¿Continuar?'
  );
  if (!confirmado) return;

  const { data, error } = await db.rpc('gestionar_participante_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminPass(),
    p_accion: 'REINICIAR_SORTEO'
  });

  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  await refrescarPanelAdmin();
  mostrarToast('🔄 Sorteo reiniciado correctamente.');
}
