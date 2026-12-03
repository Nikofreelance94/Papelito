// ==========================================
// 1. CONEXIÓN A SUPABASE (PEGA TUS LLAVES AQUÍ)
// ==========================================
const SUPABASE_URL = 'https://bveowozfgvrfxkpjnthm.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_xJBQ5IaggAso3ss8P1TasQ_9hNVPc4v';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Base de 50 Nombres Clave Aleatorios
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
    await cargarSala(salaId);
  }
});

function generarNieve() {
  const snow = document.getElementById('snowContainer');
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
// 3. CREAR Y CARGAR SALA
// ==========================================
async function crearSala() {
  const nombre = document.getElementById('newNombre').value.trim();
  const modo = document.getElementById('newModo').value;
  const logo = document.getElementById('newLogo').value.trim();
  const color = document.getElementById('newColor').value;
  const pass = document.getElementById('newPass').value.trim();

  if (!nombre || !pass) return alert('Completa el nombre del evento y la contraseña de organizador.');

  // Generar código único limpio para la URL
  const slug = nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 18) + '-' + Math.floor(100 + Math.random() * 900);

  const btn = document.getElementById('btnCrearSala');
  btn.disabled = true;
  btn.innerText = 'Creando sala...';

  const { error } = await db.from('salas').insert([{
    id: slug,
    nombre_evento: nombre,
    logo_url: logo || null,
    color_primario: color,
    modo: modo,
    fase: 'REGISTRO',
    password_admin: pass
  }]);

  if (error) {
    alert('Error al crear la sala: ' + error.message);
    btn.disabled = false;
    btn.innerText = '🚀 Crear mi Sala';
    return;
  }

  window.location.href = `?sala=${slug}`;
}

async function cargarSala(salaId) {
  const { data: sala, error } = await db.from('salas').select('*').eq('id', salaId).single();

  if (error || !sala) {
    alert('Sala no encontrada. Serás redirigido al inicio.');
    window.location.href = window.location.pathname;
    return;
  }

  salaActual = sala;
  document.documentElement.style.setProperty('--color-primario', sala.color_primario || '#B22222');
  document.getElementById('tituloEvento').innerText = sala.nombre_evento;
  document.getElementById('headerSala').classList.remove('oculto');
  document.getElementById('btnAbrirAdmin').classList.remove('oculto');

  if (sala.logo_url) {
    const img = document.getElementById('logoEvento');
    img.src = sala.logo_url;
    img.classList.remove('oculto');
  }

  // Adaptar textos según modo Familiar o Individual
  const esFamiliar = sala.modo === 'FAMILIAR';
  document.getElementById('lblNombreReal').innerText = esFamiliar ? '🏠 Nombre del Núcleo Familiar *' : '👤 Tu Nombre Completo *';
  document.getElementById('regNombre').placeholder = esFamiliar ? 'Ej: Familia Forero' : 'Ej: María Gómez';

  // Cargar participantes de esta sala
  const { data: parts } = await db.from('participantes').select('*').eq('sala_id', sala.id);
  participantesSala = parts || [];

  // Mostrar la fase activa
  const badge = document.getElementById('badgeFase');
  if (sala.fase === 'REGISTRO') {
    badge.innerText = '📝 Fase 1: Inscripción';
    document.getElementById('vistaRegistro').classList.remove('oculto');
  } else if (sala.fase === 'SORTEO') {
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
// 4. FASE 1: REGISTRO Y 50 NOMBRES ALEATORIOS
// ==========================================
function sugerirNombreClave() {
  const usados = participantesSala.map(p => p.nombre_clave.toLowerCase());
  const disponibles = NOMBRES_CLAVE_50.filter(n => !usados.includes(n.toLowerCase()));
  const lista = disponibles.length > 0 ? disponibles : NOMBRES_CLAVE_50;
  const elegido = lista[Math.floor(Math.random() * lista.length)];
  document.getElementById('regClave').value = elegido;
}

async function registrarParticipante() {
  const nombre = document.getElementById('regNombre').value.trim();
  const clave = document.getElementById('regClave').value.trim();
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
// 5. FASE 2: SORTEO
// ==========================================
function prepararVistaSorteo() {
  const select = document.getElementById('selectParticipante');
  const pendientes = participantesSala.filter(p => !p.ya_saco);

  if (pendientes.length === 0) {
    select.innerHTML = '<option value="">¡Todos ya sacaron su papelito!</option>';
    document.getElementById('btnSacar').disabled = true;
    return;
  }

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

  // Refrescar datos en vivo para evitar choques
  const { data: actualizados } = await db.from('participantes').select('*').eq('sala_id', salaActual.id);
  const yo = actualizados.find(p => p.id === miId);

  if (yo.ya_saco) {
    alert('¡Ya habías sacado tu papelito anteriormente!');
    location.reload();
    return;
  }

  const yaAsignadosIds = actualizados.filter(p => p.le_toca_a_id).map(p => p.le_toca_a_id);
  const disponibles = actualizados.filter(p => p.id !== miId && !yaAsignadosIds.includes(p.id));

  if (disponibles.length === 0) {
    alert('Hubo un bloqueo en el último papelito. Pide al organizador reiniciar el sorteo.');
    btn.disabled = false;
    btn.innerText = '🎁 Sacar mi papelito 🎁';
    return;
  }

  const elegido = disponibles[Math.floor(Math.random() * disponibles.length)];

  const { error } = await db.from('participantes')
    .update({ le_toca_a_id: elegido.id, ya_saco: true })
    .eq('id', miId);

  if (error) {
    alert('Error al guardar el sorteo. Intenta de nuevo.');
    btn.disabled = false;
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
// 6. FASE 3: CONSULTA POR NOMBRE CLAVE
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
  document.getElementById('consultaTitulo').innerText = p.nombre_clave;
  document.getElementById('consultaListaOpciones').innerHTML = `
    <li><b>Opción 1:</b> ${p.opcion_1}</li>
    <li><b>Opción 2:</b> ${p.opcion_2}</li>
    <li><b>Opción 3:</b> ${p.opcion_3}</li>
  `;
  caja.classList.remove('oculto');
}

// ==========================================
// 7. PANEL DEL ORGANIZADOR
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

  document.getElementById('adminLogin').classList.add('oculto');
  document.getElementById('adminControles').classList.remove('oculto');
  document.getElementById('urlCompartir').value = window.location.href;

  // Mostrar resumen de inscritos y estado
  let html = `<b>Total inscritos: ${participantesSala.length}</b><br><br>`;
  participantesSala.forEach(p => {
    const estado = p.ya_saco ? '✅ Ya sacó' : '⏳ Pendiente';
    const asignado = participantesSala.find(x => x.id === p.le_toca_a_id);
    html += `• <b>${p.nombre_real}</b> (${p.nombre_clave}) — ${estado}` +
            (asignado ? ` → <i>${asignado.nombre_real}</i>` : '') + `<br>`;
  });
  document.getElementById('resumenAdmin').innerHTML = html;
}

function copiarEnlace() {
  const input = document.getElementById('urlCompartir');
  input.select();
  navigator.clipboard.writeText(input.value);
  alert('¡Enlace copiado! Compártelo en tu grupo de WhatsApp.');
}

async function cambiarFase(nuevaFase) {
  await db.from('salas').update({ fase: nuevaFase }).eq('id', salaActual.id);
  alert(`Fase cambiada a: ${nuevaFase}`);
  location.reload();
}

async function reiniciarSorteoAdmin() {
  if (!confirm('¿Seguro que quieres borrar los resultados del sorteo actual? Los inscritos se mantendrán.')) return;
  await db.from('participantes').update({ le_toca_a_id: null, ya_saco: false }).eq('sala_id', salaActual.id);
  alert('Sorteo reiniciado.');
  location.reload();
}
