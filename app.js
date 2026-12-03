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

// ==========================================
// 2. INICIO Y ANIMACIÓN DE NIEVE
// ==========================================
window.addEventListener('DOMContentLoaded', async () => {
  generarNieve();
  const params = new URLSearchParams(window.location.search);
  const salaId = params.get('sala');

  if (!salaId) {
    document.getElementById('vistaCrearSala').classList.remove('oculto');
  } else {
    await cargarSala(salaId, params.get('panel') === '1');
  }
});

function generarNieve() {
  const snow = document.getElementById('snowContainer');
  if (!snow) return;
  for (let i = 0; i < 40; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    const size = Math.random() * 6 + 3;
    flake.style.width = size + 'px';
    flake.style.height = size + 'px';
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.animationDuration = (Math.random() * 7 + 5) + 's';
    flake.style.animationDelay = (Math.random() * 5) + 's';
    flake.style.opacity = Math.random() * 0.7 + 0.3;
    snow.appendChild(flake);
  }
}

// ==========================================
// 3. SUBIDA DE LOGO Y EXTRACCIÓN DE COLOR
// ==========================================
function aplicarColorEnVivo(hexColor) {
  document.documentElement.style.setProperty('--color-primario', hexColor);
}

function procesarLogo(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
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
  const toHex = n => Math.min(255, n).toString(16).padStart(2, '0');
  return `#${toHex(colorGanador[0])}${toHex(colorGanador[1])}${toHex(colorGanador[2])}`;
}

// ==========================================
// 4. ACCESO DE ORGANIZADOR DESDE URL PRINCIPAL
// ==========================================
function abrirModalAccesoInicio() {
  document.getElementById('modalAccesoInicio').classList.remove('oculto');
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

  const { data: sala, error } = await db.from('salas').select('id, password_admin').eq('id', salaId).single();

  btn.disabled = false;
  btn.innerText = 'Entrar al Panel';

  if (error || !sala) {
    return alert('No se encontró ninguna sala con ese código. Verifica que esté bien escrito.');
  }
  if (sala.password_admin !== pass) {
    return alert('Contraseña incorrecta.');
  }

  sessionStorage.setItem('admin_auth_' + sala.id, pass);
  window.location.href = `?sala=${sala.id}&panel=1`;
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

  if (!nombre || !pass) return alert('Completa el nombre del evento y la contraseña de organizador.');

  const baseSlug = nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 18) || 'sala';
  const slug = `${baseSlug}-${Math.floor(100 + Math.random() * 900)}`;

  const btn = document.getElementById('btnCrearSala');
  btn.disabled = true;
  btn.innerText = 'Creando sala...';

  const { error } = await db.from('salas').insert([{
    id: slug,
    nombre_evento: nombre,
    modo: modo,
    modo_claves: modoClaves,
    monto_regalo: monto || null,
    reglas: reglas || null,
    logo_url: logoBase64Temporal || null,
    color_primario: color,
    fase: 'REGISTRO',
    password_admin: pass
  }]);

  if (error) {
    alert('Error al crear la sala: ' + error.message);
    btn.disabled = false;
    btn.innerText = '🚀 Crear Sala en Papelito';
    return;
  }

  sessionStorage.setItem('admin_auth_' + slug, pass);
  window.location.href = `?sala=${slug}&panel=1`;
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
  document.getElementById('lblNombreReal').innerText = esFamiliar ? '🏠 Nombre del Núcleo Familiar *' : '👤 Tu Nombre Completo *';
  document.getElementById('regNombre').placeholder = esFamiliar ? 'Ej: Familia Forero' : 'Ej: María Gómez';

  if (sala.modo_claves === 'SOLO_ORGANIZADOR') {
    document.getElementById('grupoClaveRegistro').classList.add('oculto');
  }

  await recargarParticipantes();
  renderizarVistaFaseActual();

  if (abrirPanelAuto && sessionStorage.getItem('admin_auth_' + sala.id) === sala.password_admin) {
    history.replaceState(null, '', `?sala=${sala.id}`);
    abrirModalAdmin();
    mostrarControlesAdmin();
  }
}

function renderizarVistaFaseActual() {
  ['vistaRegistro', 'vistaSorteo', 'vistaConsulta'].forEach(id => {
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

function generarQR() {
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

async function recargarParticipantes() {
  const { data: parts } = await db.from('participantes').select('*').eq('sala_id', salaActual.id);
  participantesSala = parts || [];
}

// ==========================================
// 6. FASE 1: REGISTRO
// ==========================================
function obtenerNombreClaveDisponible() {
  const usados = participantesSala.map(p => p.nombre_clave.toLowerCase());
  const disponibles = NOMBRES_CLAVE_50.filter(n => !usados.includes(n.toLowerCase()));
  if (disponibles.length > 0) {
    return disponibles[Math.floor(Math.random() * disponibles.length)];
  }
  return 'Secreto #' + Math.floor(100 + Math.random() * 900);
}

function sugerirNombreClave(inputId) {
  document.getElementById(inputId).value = obtenerNombreClaveDisponible();
}

async function registrarParticipante() {
  const nombre = document.getElementById('regNombre').value.trim();
  const esSecreto = salaActual.modo_claves === 'SOLO_ORGANIZADOR';
  const clave = esSecreto ? obtenerNombreClaveDisponible() : document.getElementById('regClave').value.trim();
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

  document.getElementById('formRegistro').classList.add('oculto');
  document.getElementById('exitoRegistro').classList.remove('oculto');
}

// ==========================================
// 7. FASE 2: SORTEO
// ==========================================
function prepararVistaSorteo() {
  const select = document.getElementById('selectParticipante');
  const btn = document.getElementById('btnSacar');
  const pendientes = participantesSala.filter(p => !p.ya_saco);

  // Restablecer formulario por si se reinició el sorteo
  document.getElementById('formSorteo').classList.remove('oculto');
  document.getElementById('resultadoSorteo').classList.add('oculto');
  btn.innerText = '🎁 Sacar mi Papelito 🎁';

  if (pendientes.length === 0) {
    select.innerHTML = '<option value="">¡Todos ya sacaron su papelito!</option>';
    btn.disabled = true;
    return;
  }

  btn.disabled = false;
  select.innerHTML = '<option value="">-- Selecciona tu nombre --</option>';
  pendientes.forEach(p => {
    select.innerHTML += `<option value="${p.id}">${p.nombre_real}</option>`;
  });
}

async function sacarPapelito() {
  const miId = document.getElementById('selectParticipante').value;
  if (!miId) return alert('Selecciona tu nombre primero.');

  const btn = document.getElementById('btnSacar');
  btn.disabled = true;
  btn.innerText = 'Mezclando papelitos... 🎲';

  const { data: actualizados } = await db.from('participantes').select('*').eq('sala_id', salaActual.id);
  const yo = actualizados ? actualizados.find(p => p.id === miId) : null;

  if (!yo || yo.ya_saco) {
    alert('¡Ya habías sacado tu papelito anteriormente!');
    location.reload();
    return;
  }

  const yaAsignadosIds = actualizados.filter(p => p.le_toca_a_id).map(p => p.le_toca_a_id);
  const disponibles = actualizados.filter(p => p.id !== miId && !yaAsignadosIds.includes(p.id));

  if (disponibles.length === 0) {
    alert('Hubo un bloqueo en el último papelito. Pide al organizador reiniciar el sorteo.');
    btn.disabled = false;
    btn.innerText = '🎁 Sacar mi Papelito 🎁';
    return;
  }

  const elegido = disponibles[Math.floor(Math.random() * disponibles.length)];

  const { error } = await db.from('participantes')
    .update({ le_toca_a_id: elegido.id, ya_saco: true })
    .eq('id', miId);

  if (error) {
    alert('Error al guardar el sorteo. Intenta de nuevo.');
    btn.disabled = false;
    btn.innerText = '🎁 Sacar mi Papelito 🎁';
    return;
  }

  document.getElementById('formSorteo').classList.add('oculto');
  document.getElementById('resultadoSorteo').classList.remove('oculto');
  document.getElementById('sorteoNombreClave').innerText = elegido.nombre_clave;
  document.getElementById('sorteoListaOpciones').innerHTML = `
    <li>${elegido.opcion_1}</li>
    <li>${elegido.opcion_2}</li>
    <li>${elegido.opcion_3}</li>
  `;
}

// ==========================================
// 8. FASE 3: CONSULTA
// ==========================================
function prepararVistaConsulta() {
  const select = document.getElementById('selectConsulta');
  const ordenados = [...participantesSala].sort((a, b) => a.nombre_clave.localeCompare(b.nombre_clave));

  select.innerHTML = '<option value="">-- Elige un Nombre Clave --</option>';
  ordenados.forEach(p => {
    select.innerHTML += `<option value="${p.id}">🕵️ ${p.nombre_clave}</option>`;
  });
}

function mostrarOpcionesConsulta() {
  const id = document.getElementById('selectConsulta').value;
  const caja = document.getElementById('resultadoConsulta');
  if (!id) return caja.classList.add('oculto');

  const p = participantesSala.find(x => x.id === id);
  if (!p) return;
  document.getElementById('consultaTitulo').innerText = p.nombre_clave;
  document.getElementById('consultaListaOpciones').innerHTML = `
    <li><b>Opción 1:</b> ${p.opcion_1}</li>
    <li><b>Opción 2:</b> ${p.opcion_2}</li>
    <li><b>Opción 3:</b> ${p.opcion_3}</li>
  `;
  caja.classList.remove('oculto');
}

// ==========================================
// 9. PANEL DEL ORGANIZADOR
// ==========================================
function abrirModalAdmin() {
  document.getElementById('modalAdmin').classList.remove('oculto');
}

function cerrarModalAdmin() {
  document.getElementById('modalAdmin').classList.add('oculto');
}

function validarAdmin() {
  const pass = document.getElementById('inputPassAdmin').value;
  if (pass !== salaActual.password_admin) return alert('Contraseña incorrecta.');
  sessionStorage.setItem('admin_auth_' + salaActual.id, pass);
  mostrarControlesAdmin();
}

function mostrarControlesAdmin() {
  document.getElementById('adminLogin').classList.add('oculto');
  document.getElementById('adminControles').classList.remove('oculto');

  document.getElementById('codigoSalaTexto').innerText = salaActual.id;
  const urlLimpia = `${window.location.origin}${window.location.pathname}?sala=${salaActual.id}`;
  document.getElementById('urlCompartir').value = urlLimpia;

  ['REGISTRO', 'SORTEO', 'CONSULTA'].forEach(f => {
    document.getElementById('btnFase' + f).classList.toggle('activa', salaActual.fase === f);
  });

  renderizarResumenAdmin();
}

function renderizarResumenAdmin() {
  let html = `<div style="margin-bottom:8px;"><b>Total inscritos: ${participantesSala.length}</b></div>`;
  if (participantesSala.length === 0) {
    html += `<small style="color:#666;">Aún no hay participantes. Comparte el enlace o agrégalos manualmente arriba.</small>`;
  } else {
    participantesSala.forEach(p => {
      const estado = p.ya_saco ? '✅ Ya sacó' : '⏳ Pendiente';
      const nombreSeguro = p.nombre_real.replace(/'/g, "\\'");
      html += `
        <div class="fila-admin">
          <div>
            <b>${p.nombre_real}</b> <span style="color:#666;">(${p.nombre_clave})</span><br>
            <small>${estado}</small>
          </div>
          <button class="btn-borrar-mini" onclick="eliminarParticipante('${p.id}', '${nombreSeguro}')" title="Eliminar">🗑️</button>
        </div>
      `;
    });
  }
  document.getElementById('resumenAdmin').innerHTML = html;

  const cajaParejas = document.getElementById('seccionEmparejamientos');
  if (salaActual.fase === 'SORTEO' || salaActual.fase === 'CONSULTA') {
    cajaParejas.classList.remove('oculto');
    const sorteados = participantesSala.filter(p => p.ya_saco && p.le_toca_a_id);

    if (sorteados.length === 0) {
      document.getElementById('listaEmparejamientos').innerHTML =
        `<small style="color:#666;">Todavía nadie ha sacado su papelito. Presiona "🔄 Actualizar" para ver el avance.</small>`;
    } else {
      let htmlParejas = '';
      sorteados.forEach(p => {
        const asignado = participantesSala.find(x => x.id === p.le_toca_a_id);
        if (asignado) {
          htmlParejas += `
            <div class="fila-pareja">
              🎅 <b>${p.nombre_real}</b> ➡️ le regala a <b>${asignado.nombre_real}</b><br>
              <small style="color:#555;">🕵️ Clave en papelito: <i>${asignado.nombre_clave}</i></small>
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

async function eliminarParticipante(id, nombre) {
  if (!confirm(`¿Seguro que quieres eliminar a "${nombre}" de la sala?`)) return;

  const { error } = await db.from('participantes').delete().eq('id', id);
  if (error) return alert('Error al eliminar participante: ' + error.message);

  await recargarParticipantes();
  renderizarVistaFaseActual();
  renderizarResumenAdmin();
}

async function refrescarPanelAdmin() {
  await recargarParticipantes();
  renderizarResumenAdmin();
}

async function cambiarFase(nuevaFase) {
  const { error } = await db.from('salas').update({ fase: nuevaFase }).eq('id', salaActual.id);
  if (error) return alert('Error al cambiar fase: ' + error.message);

  salaActual.fase = nuevaFase;
  await recargarParticipantes();
  renderizarVistaFaseActual();
  mostrarControlesAdmin();
}

async function reiniciarSorteoAdmin() {
  if (!confirm('¿Seguro que quieres borrar los resultados del sorteo actual? Los inscritos se mantendrán.')) return;
  await db.from('participantes').update({ le_toca_a_id: null, ya_saco: false }).eq('sala_id', salaActual.id);
  await recargarParticipantes();
  renderizarVistaFaseActual();
  renderizarResumenAdmin();
  alert('🔄 Sorteo reiniciado correctamente.');
}
