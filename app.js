// ==========================================
// 1. CONEXIÓN A SUPABASE Y CONFIGURACIÓN POR MODALIDAD
// ==========================================
const SUPABASE_URL = 'https://bveowozfgvrfxkpjnthm.supabase.co';
const SUPABASE_KEY = 'sb_publishable_xJBQ5IaggAso3ss8P1TasQ_9hNVPc4v';
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const CONFIG_TEMAS = {
  PRINCIPAL: {
    claseBody: 'tema-principal',
    lottieHeader: 'assets/isotipo-animacion.json',
    logoFallback: 'assets/isotipo-papelito.webp',
    esIsotipo: true,
    loopLottie: true,
    themeMeta: '#1F242D',
    icono: '🎁',
    nombreCorto: 'Papelito',
    etiquetaAfiche: '🎁 INTERCAMBIO DE REGALOS VIRTUAL',
    labelNombre: '2. Nombre del evento *',
    placeholderNombre: 'Ej: Amigo Secreto Oficina / Familia Pérez',
    placeholderClave: 'Ej: Escuadrón Buñuelo',
    colorSugerido: '#C88A2E',
    permiteLogo: false,
    permiteColor: false,
    infoHtml: '<strong class="info-tematica-titulo">✨ Elige un estilo para tu intercambio</strong><span>Adapta los colores y animaciones a tu celebración: Navideño, Secreto o Corporativo.</span>',
    nombresClave: []
  },
  NAVIDAD: {
    claseBody: 'tema-navidad',
    lottieHeader: 'assets/logo-navideno.json',
    logoFallback: 'assets/logo-navideno.webp',
    esIsotipo: false,
    loopLottie: true,
    themeMeta: '#14523E',
    icono: '🎄',
    nombreCorto: 'Papelito Navideño',
    etiquetaAfiche: '🎄 PAPELITO NAVIDEÑO VIRTUAL',
    labelNombre: '2. Nombre del evento navideño *',
    placeholderNombre: 'Ej: Navidad Familia Forero',
    placeholderClave: 'Ej: Escuadrón Buñuelo',
    colorSugerido: '#E63A26',
    permiteLogo: false,
    permiteColor: false,
    infoHtml: '<strong class="info-tematica-titulo">🎄 Papelito Navideño</strong><span>Ideal para novenas, familias y reuniones decembrinas. Incluye nieve animada y paleta navideña.</span>',
    nombresClave: [
      'Escuadrón Buñuelo', 'Natilla Cósmica', 'Reno Rebelde', 'Duende Cafetero',
      'Galleta Ninja', 'Trineo Turbo', 'Estrella Fugaz', 'Muñeco de Nieve 3000',
      'Pino Galáctico', 'Santa Secreto', 'Cascabel Loco', 'Chocolate Caliente',
      'Pingüino Polar', 'Oso Invernal', 'Nieve Eléctrica', 'Regalo Misterioso',
      'Ángel Travieso', 'Luces de Neón', 'Villancico Rock', 'Chimenea Express',
      'Bota Gigante', 'Copo Atómico', 'Reno con Gafas', 'Polo Norte Club',
      'Esfera Dorada', 'Bastón de Menta', 'Nochebuena Pro', 'Brindis Estelar',
      'Bufanda Voladora', 'Magia de Diciembre'
    ]
  },
  AMOR_AMISTAD: {
    claseBody: 'tema-secreto',
    lottieHeader: 'assets/logo-secreto.json',
    logoFallback: 'assets/logo-secreto.webp',
    esIsotipo: false,
    loopLottie: true,
    themeMeta: '#C03A45',
    icono: '❤️',
    nombreCorto: 'Papelito Secreto',
    etiquetaAfiche: '❤️ PAPELITO SECRETO • AMOR Y AMISTAD',
    labelNombre: '2. Nombre del grupo o evento *',
    placeholderNombre: 'Ej: Amor y Amistad Amigos U',
    placeholderClave: 'Ej: Cupido Ninja',
    colorSugerido: '#C03A45',
    permiteLogo: false,
    permiteColor: false,
    infoHtml: '<strong class="info-tematica-titulo">❤️ Papelito Secreto (Amor y Amistad)</strong><span>Ideal para amigos, colegios y celebraciones especiales. Incluye corazones animados y tonos cálidos.</span>',
    nombresClave: [
      'Cupido Ninja', 'Corazón Eléctrico', 'Endulzada Secreta', 'Flechazo Cósmico',
      'Dulce Misterio', 'Cómplice Estelar', 'Abrazo Turbo', 'Chispa de Cariño',
      'Bombón Viajero', 'Amigo Fantasma', 'Nota Anónima', 'Sonrisa Clandestina',
      'Club del Chocolate', 'Destello Rosado', 'Latido Galáctico', 'Confidente VIP',
      'Caramelo Rebelde', 'Carta Sellada', 'Brisa de Septiembre', 'Trébol de la Suerte',
      'Luna Cómplice', 'Magia en Clave', 'Guardián del Secreto', 'Estrella Amiga',
      'Nube de Algodón', 'Detalle Oculto', 'Alma Fiestera', 'Café y Risas',
      'Ritmo de Amistad', 'Tesoro Escondido'
    ]
  },
  CORPORATIVO: {
    claseBody: 'tema-corporativo',
    lottieHeader: 'assets/logo-corporativo.json',
    logoFallback: 'assets/logo-corporativo.webp',
    esIsotipo: false,
    loopLottie: true,
    themeMeta: '#2E3E5D',
    icono: '🏢',
    nombreCorto: 'Papelito Corporativo',
    etiquetaAfiche: '🏢 PAPELITO CORPORATIVO',
    labelNombre: '2. Nombre de la empresa o equipo *',
    placeholderNombre: 'Ej: Intercambio Equipo Marketing',
    placeholderClave: 'Ej: Maestro del Excel',
    colorSugerido: '#2E3E5D',
    permiteLogo: true,
    permiteColor: true,
    infoHtml: '<strong class="info-tematica-titulo">🏢 Papelito Corporativo</strong><span>Diseño ejecutivo para oficinas. Puedes subir tu logo para ajustar el color de marca.</span>',
    nombresClave: [
      'Café de las 8 AM', 'Maestro del Excel', 'Reunión que Era un Mail', 'Teclado Turbo',
      'Ninja del Calendario', 'Modo Avión', 'Enlace en el Chat', 'Micrófono Silenciado',
      'Piloto del Proyecto', 'Héroe del Viernes', 'Sinergia Total', 'Lluvia de Ideas',
      'Guardián del WiFi', 'Taza Ejecutiva', 'Post-it Dorado', 'Estratega Anónimo',
      'Pausa Activa Pro', 'Almuerzo Express', 'Escritorio Zen', 'Código Secreto',
      'Misión Cumplida', 'Capitán del Sprint', 'Agenda Blindada', 'Reporte Estelar',
      'Creativo Nocturno', 'Equipo Dinamita', 'Silla Giratoria', 'Click Relámpago',
      'Visión 360', 'Talento Oculto'
    ]
  }
};

function getConfigTema(tema) {
  return CONFIG_TEMAS[tema] || CONFIG_TEMAS.PRINCIPAL;
}

const REGEX_HEX_COLOR = /^#[0-9A-Fa-f]{6}$/;
const REGEX_LOGO_WEBP = /^data:image\/webp;base64,[A-Za-z0-9+/=]+$/;
const MAX_LOGO_CHARS = 80000;

function esColorHexValido(color) {
  return typeof color === 'string' && REGEX_HEX_COLOR.test(color.trim());
}

function esLogoSeguro(url) {
  return typeof url === 'string' &&
    url.length <= MAX_LOGO_CHARS &&
    REGEX_LOGO_WEBP.test(url);
}

function generarSufijoSeguro(longitud = 6) {
  const alfabeto = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const limiteSinSesgo = Math.floor(256 / alfabeto.length) * alfabeto.length;
  let resultado = '';
  const buffer = new Uint8Array(longitud * 2);

  while (resultado.length < longitud) {
    crypto.getRandomValues(buffer);
    for (let i = 0; i < buffer.length && resultado.length < longitud; i++) {
      if (buffer[i] < limiteSinSesgo) {
        resultado += alfabeto[buffer[i] % alfabeto.length];
      }
    }
  }
  return resultado;
}

function sanitizarCeldaCSV(valor) {
  let texto = String(valor ?? '');
  if (/^[=+\-@\t\r]/.test(texto)) {
    texto = `'${texto}`;
  }
  return `"${texto.replace(/"/g, '""')}"`;
}

function getColorEfectivoSala(sala) {
  const cfg = getConfigTema(sala?.tema || 'NAVIDAD');
  if (cfg.permiteColor && esColorHexValido(sala?.color_primario)) {
    return sala.color_primario.trim();
  }
  return cfg.colorSugerido;
}

function salaUsaApodos(sala) {
  if (!sala) return false;
  if (typeof sala.usa_apodos === 'boolean') return sala.usa_apodos;
  return Boolean(sala.modo_claves && sala.modo_claves !== 'NOMBRES_REALES');
}

function obtenerOpcionesLimpias(obj) {
  return [obj?.opcion_1, obj?.opcion_2, obj?.opcion_3]
    .map((v) => String(v || '').trim())
    .filter(Boolean);
}

let salaActual = null;
let participantesPublicos = [];
let clavesUsadasPublicas = [];
let checklistJugadores = [];
let participantesAdmin = [];
const accesosVisiblesAdmin = new Set();
let logoBase64Temporal = null;
let logoEditBase64 = null;
let ultimoPapelitoRevelado = null;
let contextoJugadorActivo = null;
let colaPresencial = [];
let indicePresencial = 0;
let rondaPresencialCompletada = false;
let esModoDemo = false;

let animacionLottie = null;
const cacheLottieHeader = {};
let temaLottieActual = null;
let cargaLottieSeq = 0;

let dataPaperUnfold = null;
let instanciaUnfoldActiva = null;
let toastTimer = null;

// ==========================================
// 2. UTILIDADES: ESCAPE, TOAST, VALIDACIÓN Y CANVAS
// ==========================================
function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function soloDigitos(str) {
  return String(str || '').replace(/\D/g, '');
}

async function copiarTextoPortapapeles(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    try {
      const aux = document.createElement('textarea');
      aux.value = texto;
      aux.style.position = 'fixed';
      aux.style.opacity = '0';
      document.body.appendChild(aux);
      aux.select();
      document.execCommand('copy');
      document.body.removeChild(aux);
      return true;
    } catch {
      return false;
    }
  }
}

function mostrarToast(mensaje, duracion = 4200) {
  const toast = document.getElementById('toastAviso');
  if (!toast) return;
  toast.textContent = mensaje;
  toast.classList.remove('oculto');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('oculto'), duracion);
}

function mostrarErrorFormulario(errorBoxId, inputId, mensaje) {
  const box = document.getElementById(errorBoxId);
  if (box) {
    box.textContent = `⚠️ ${mensaje}`;
    box.classList.remove('oculto');
  }
  const input = inputId ? document.getElementById(inputId) : null;
  if (input) {
    input.classList.add('input-error');
    const detailsPadre = input.closest('details');
    if (detailsPadre) detailsPadre.open = true;

    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      try { input.focus({ preventScroll: true }); } catch { input.focus(); }
    }, 180);
  }
  mostrarToast(`⚠️ ${mensaje}`);
}

function limpiarErrorFormulario(errorBoxId, inputIds = []) {
  const box = document.getElementById(errorBoxId);
  if (box) {
    box.textContent = '';
    box.classList.add('oculto');
  }
  inputIds.forEach((id) => {
    document.getElementById(id)?.classList.remove('input-error');
  });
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
  if (event.target.id !== modalId) return;
  if (modalId === 'modalAdmin') return cerrarModalAdmin();
  if (modalId === 'modalGuiaAdmin') return cerrarModalGuia();
  if (modalId === 'modalCafe') return cerrarModalCafe();
  if (modalId === 'modalEditarParticipante') return cerrarModalEditarParticipante();
  document.getElementById(modalId)?.classList.add('oculto');
}

function cargarImagenAsync(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function dibujarTextoMultilinea(ctx, texto, x, y, maxWidth, lineHeight, maxLines = 3) {
  const palabras = String(texto || '').split(/\s+/);
  let linea = '';
  let lineasDibujadas = 0;

  for (let i = 0; i < palabras.length; i++) {
    const prueba = linea ? `${linea} ${palabras[i]}` : palabras[i];
    if (ctx.measureText(prueba).width > maxWidth && linea) {
      lineasDibujadas++;
      if (lineasDibujadas >= maxLines) {
        ctx.fillText(`${linea.slice(0, -1)}…`, x, y);
        return y + lineHeight;
      }
      ctx.fillText(linea, x, y);
      linea = palabras[i];
      y += lineHeight;
    } else {
      linea = prueba;
    }
  }
  if (linea) {
    ctx.fillText(linea, x, y);
    y += lineHeight;
  }
  return y;
}

function renderizarListaRegalos(listaId, vacioId, tituloId, opciones) {
  const ul = document.getElementById(listaId);
  const vacio = document.getElementById(vacioId);
  const titulo = tituloId ? document.getElementById(tituloId) : null;

  if (!ul) return;
  if (opciones.length === 0) {
    ul.innerHTML = '';
    ul.classList.add('oculto');
    if (vacio) vacio.classList.remove('oculto');
    if (titulo) titulo.innerText = '🎁 Ideas de regalo:';
  } else {
    ul.innerHTML = opciones.map((op) => `<li>${escapeHTML(op)}</li>`).join('');
    ul.classList.remove('oculto');
    if (vacio) vacio.classList.add('oculto');
    if (titulo) {
      titulo.innerText = opciones.length === 1 ? '🎁 Su idea de regalo:' : '🎁 Sus ideas de regalo:';
    }
  }
}

// ==========================================
// 3. INICIO, PESTAÑAS DE PORTADA, LOTTIE HEADER Y TEMAS
// ==========================================
window.addEventListener('DOMContentLoaded', async () => {
  precargarAnimacionPapel();
  configurarAtajosTeclado();
  inicializarDelegacionEventos();

  document.addEventListener('input', (e) => {
    if (e.target.classList?.contains('input-error')) {
      e.target.classList.remove('input-error');
    }
  });
  document.addEventListener('change', (e) => {
    if (e.target.classList?.contains('input-error')) {
      e.target.classList.remove('input-error');
    }
  });

  const params = new URLSearchParams(window.location.search);
  const salaId = params.get('sala');
  const ticket = params.get('ticket');

  if (!salaId) {
    aplicarTemaVisual('PRINCIPAL', true);
    document.getElementById('vistaCrearSala').classList.remove('oculto');
    mostrarSalasRecientes();
  } else {
    const cargada = await cargarSala(salaId, params.get('panel') === '1' && !ticket);
    if (cargada && ticket) {
      await abrirDesdeEnlaceMagico(salaId, ticket);
    }
  }
});

function cambiarTabPortada(tab = 'crear') {
  const esCrear = tab === 'crear';
  document.getElementById('tabBtnCrear')?.classList.toggle('activa', esCrear);
  document.getElementById('tabBtnCrear')?.setAttribute('aria-selected', String(esCrear));
  document.getElementById('tabBtnEntrar')?.classList.toggle('activa', !esCrear);
  document.getElementById('tabBtnEntrar')?.setAttribute('aria-selected', String(!esCrear));

  document.getElementById('panelPortadaCrear')?.classList.toggle('oculto', !esCrear);
  document.getElementById('panelPortadaEntrar')?.classList.toggle('oculto', esCrear);

  if (!esCrear) {
    document.getElementById('loginSalaId')?.focus();
  }
}

async function cargarAnimacionHeader(tema = 'PRINCIPAL') {
  const cfg = getConfigTema(tema);
  const contenedor = document.getElementById('lottieHeader');
  const fallbackImg = document.getElementById('logoHeaderFallback');
  if (!contenedor) return;

  if (tema === temaLottieActual && animacionLottie) return;

  const seq = ++cargaLottieSeq;
  contenedor.classList.toggle('modo-isotipo', Boolean(cfg.esIsotipo));
  contenedor.classList.toggle('modo-logotipo', !cfg.esIsotipo);

  const mostrarFallback = () => {
    if (animacionLottie) {
      try { animacionLottie.destroy(); } catch {}
      animacionLottie = null;
    }
    contenedor.classList.add('oculto');
    if (fallbackImg && cfg.logoFallback) {
      fallbackImg.src = cfg.logoFallback;
      fallbackImg.alt = cfg.nombreCorto;
      fallbackImg.classList.remove('oculto');
    }
  };

  if (typeof lottie === 'undefined' || !cfg.lottieHeader) {
    mostrarFallback();
    return;
  }

  try {
    let jsonData = cacheLottieHeader[cfg.lottieHeader];
    if (!jsonData) {
      const resp = await fetch(cfg.lottieHeader);
      if (!resp.ok) throw new Error('No se pudo cargar la animación');
      jsonData = await resp.json();
      cacheLottieHeader[cfg.lottieHeader] = jsonData;
    }

    if (seq !== cargaLottieSeq) return;

    if (animacionLottie) {
      try { animacionLottie.destroy(); } catch {}
      animacionLottie = null;
    }

    if (fallbackImg) fallbackImg.classList.add('oculto');
    contenedor.innerHTML = '';
    contenedor.classList.remove('oculto');

    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const instancia = lottie.loadAnimation({
      container: contenedor,
      renderer: 'svg',
      loop: sinMovimiento ? false : Boolean(cfg.loopLottie),
      autoplay: !sinMovimiento,
      animationData: JSON.parse(JSON.stringify(jsonData)),
      rendererSettings: {
        preserveAspectRatio: 'xMidYMid meet',
        progressiveLoad: false
      }
    });

    if (sinMovimiento) {
      instancia.addEventListener('DOMLoaded', () => {
        instancia.goToAndStop(Math.max(0, instancia.totalFrames - 1), true);
      });
    }

    animacionLottie = instancia;
    temaLottieActual = tema;
  } catch {
    if (seq === cargaLottieSeq) mostrarFallback();
  }
}

function configurarAtajosTeclado() {
  document.getElementById('loginSalaPass')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') ingresarComoOrganizadorInicio();
  });
  document.getElementById('inputPassAdmin')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') validarAdmin();
  });
  document.getElementById('sorteoPin')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sacarPapelito();
  });
  document.getElementById('manNombre')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') agregarParticipanteManual();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modalCafe = document.getElementById('modalCafe');
      if (modalCafe && !modalCafe.classList.contains('oculto')) {
        cerrarModalCafe();
        return;
      }
      const modalGuia = document.getElementById('modalGuiaAdmin');
      if (modalGuia && !modalGuia.classList.contains('oculto')) {
        cerrarModalGuia();
        return;
      }
      const modalEdit = document.getElementById('modalEditarParticipante');
      if (modalEdit && !modalEdit.classList.contains('oculto')) {
        cerrarModalEditarParticipante();
        return;
      }
      cerrarModalAdmin();
    }
  });
}

function inicializarDelegacionEventos() {
  document.getElementById('boxSalasRecientes')?.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip-sala[data-sala-id]');
    if (!chip) return;
    const id = chip.dataset.salaId;
    if (id && /^[a-z0-9-]{4,50}$/.test(id)) {
      window.location.href = `?sala=${encodeURIComponent(id)}`;
    }
  });

  document.getElementById('resumenAdmin')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action][data-id]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === 'toggle') toggleAccesoParticipante(id);
    else if (action === 'copy') copiarAccesoParticipante(id);
    else if (action === 'wa') enviarEnlaceMagicoWhatsApp(id);
    else if (action === 'edit') abrirModalEditarParticipante(id);
    else if (action === 'delete') eliminarParticipante(id);
  });

  document.getElementById('listaExclusiones')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="delete-exclusion"]');
    if (!btn) return;
    const idx = Number.parseInt(btn.dataset.index, 10);
    if (!Number.isNaN(idx)) eliminarExclusion(idx);
  });
}

function alCambiarModalidadCrear(valor) {
  const tema = valor || 'PRINCIPAL';
  aplicarTemaVisual(tema, true);
}

function aplicarTemaVisual(tema = 'PRINCIPAL', actualizarFormularioCrear = true) {
  const cfg = getConfigTema(tema);

  document.body.classList.remove('tema-principal', 'tema-navidad', 'tema-secreto', 'tema-corporativo');
  document.body.classList.add(cfg.claseBody);

  document.documentElement.style.removeProperty('--color-primario');
  document.documentElement.style.removeProperty('--btn-texto');

  const metaTheme = document.getElementById('metaThemeColor');
  if (metaTheme) metaTheme.setAttribute('content', cfg.themeMeta);
  cargarAnimacionHeader(tema);

  if (actualizarFormularioCrear) {
    const infoBox = document.getElementById('infoTematicaCrear');
    const bloqueCorp = document.getElementById('bloqueCorpCrear');
    const lblNombre = document.getElementById('lblNewNombre');
    const inpNombre = document.getElementById('newNombre');
    const inpColor = document.getElementById('newColor');

    if (infoBox) infoBox.innerHTML = cfg.infoHtml;
    if (bloqueCorp) bloqueCorp.classList.toggle('oculto', !cfg.permiteColor);
    if (lblNombre) lblNombre.innerText = cfg.labelNombre;
    if (inpNombre) inpNombre.placeholder = cfg.placeholderNombre;

    if (!cfg.permiteLogo) {
      logoBase64Temporal = null;
      document.getElementById('previewLogoBox')?.classList.add('oculto');
    }

    if (!salaActual && inpColor) {
      inpColor.value = cfg.colorSugerido;
    }
  }

  renderizarAnimacionFondo(tema);
}

function renderizarAnimacionFondo(tema) {
  const cont = document.getElementById('snowContainer');
  if (!cont) return;
  cont.innerHTML = '';

  if (tema === 'PRINCIPAL') return;

  const frag = document.createDocumentFragment();
  const cantidad = tema === 'CORPORATIVO' ? 22 : 36;

  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement('div');
    if (tema === 'AMOR_AMISTAD') {
      el.className = 'particula-corazon';
      el.textContent = i % 2 === 0 ? '❤️' : '✨';
    } else if (tema === 'CORPORATIVO') {
      el.className = 'particula-corp';
      const s = Math.random() * 8 + 6;
      el.style.width = `${s}px`;
      el.style.height = `${s}px`;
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

function actualizarVisibilidadCorpEdit(tema) {
  const cfg = getConfigTema(tema);
  const bloqueEdit = document.getElementById('bloqueCorpEditar');
  if (bloqueEdit) bloqueEdit.classList.toggle('oculto', !cfg.permiteColor);

  if (!cfg.permiteLogo) logoEditBase64 = null;
  if (!cfg.permiteColor) {
    const inpColor = document.getElementById('editColor');
    if (inpColor) inpColor.value = cfg.colorSugerido;
  }
}

function aplicarColorEnVivo(hexColor) {
  if (!esColorHexValido(hexColor)) return;
  document.documentElement.style.setProperty('--color-primario', hexColor.trim());
  document.documentElement.style.setProperty('--btn-texto', '#FFFFFF');
}

function guardarSalaReciente(id, nombre) {
  try {
    if (typeof id !== 'string' || !/^[a-z0-9-]{4,50}$/.test(id)) return;
    const lista = JSON.parse(localStorage.getItem('papelito_salas_recientes') || '[]')
      .filter((s) => s && s.id !== id);
    lista.unshift({ id, nombre: String(nombre || id).slice(0, 100), fecha: Date.now() });
    localStorage.setItem('papelito_salas_recientes', JSON.stringify(lista.slice(0, 6)));
  } catch { /* Ignorar si localStorage no está disponible */ }
}

function mostrarSalasRecientes() {
  const box = document.getElementById('boxSalasRecientes');
  const badgeTab = document.getElementById('badgeRecientesTab');
  if (!box) return;
  let lista = [];
  try {
    lista = JSON.parse(localStorage.getItem('papelito_salas_recientes') || '[]')
      .filter((s) => s && typeof s.id === 'string' && /^[a-z0-9-]{4,50}$/.test(s.id));
  } catch { return; }

  if (lista.length === 0) return;
  if (badgeTab) {
    badgeTab.textContent = String(lista.length);
    badgeTab.classList.remove('oculto');
  }

  box.innerHTML = `<div class="bloque-label">🕒 Tus salas recientes en este dispositivo:</div>` +
    lista.map((s) =>
      `<button type="button" class="chip-sala" data-sala-id="${escapeHTML(s.id)}">🎁 ${escapeHTML(s.nombre)}</button>`
    ).join('');
  box.classList.remove('oculto');
}

// ==========================================
// 4. ANIMACIÓN DE SUSPENSO (paper-unfold.json) + CONFETI
// ==========================================
async function precargarAnimacionPapel() {
  try {
    const resp = await fetch('assets/paper-unfold.json');
    if (resp.ok) {
      dataPaperUnfold = await resp.json();
    }
  } catch {
    dataPaperUnfold = null;
  }
}

function lanzarConfeti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.remove('oculto');
  const ctx = canvas.getContext('2d');

  const css = getComputedStyle(document.body);
  const paleta = [
    css.getPropertyValue('--color-primario').trim() || '#C88A2E',
    css.getPropertyValue('--dorado').trim() || '#C88A2E',
    css.getPropertyValue('--dorado-suave').trim() || '#F6F2E9',
    css.getPropertyValue('--fondo-2').trim() || '#1F242D',
    '#FFFFFF'
  ];

  const particulas = Array.from({ length: 90 }, () => ({
    x: canvas.width * (0.2 + Math.random() * 0.6),
    y: canvas.height * 0.35 + (Math.random() - 0.5) * 60,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 14 - 4,
    w: Math.random() * 8 + 5,
    h: Math.random() * 5 + 4,
    rot: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 12,
    color: paleta[Math.floor(Math.random() * paleta.length)],
    alpha: 1
  }));

  let frames = 0;
  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let activas = false;

    particulas.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.38;
      p.vx *= 0.99;
      p.rot += p.vRot;
      if (frames > 95) p.alpha -= 0.025;

      if (p.alpha > 0 && p.y < canvas.height + 30) {
        activas = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });

    frames++;
    if (activas && frames < 160) {
      requestAnimationFrame(animar);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.classList.add('oculto');
    }
  }
  requestAnimationFrame(animar);
}

function ejecutarSecuenciaSuspenso(idContenedorAnimacion, onTerminar) {
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animBox = document.getElementById(idContenedorAnimacion);

  if (sinMovimiento || !animBox) {
    onTerminar();
    return;
  }

  if (instanciaUnfoldActiva) {
    try { instanciaUnfoldActiva.destroy(); } catch {}
    instanciaUnfoldActiva = null;
  }

  const contenedorLottie = animBox.querySelector('.lottie-unfold');
  if (!contenedorLottie) {
    onTerminar();
    return;
  }

  contenedorLottie.innerHTML = '';
  animBox.classList.remove('oculto');

  let yaFinalizo = false;
  let timerRespaldo = null;

  const finalizar = () => {
    if (yaFinalizo) return;
    yaFinalizo = true;
    clearTimeout(timerRespaldo);
    animBox.classList.add('oculto');

    if (instanciaUnfoldActiva) {
      try { instanciaUnfoldActiva.destroy(); } catch {}
      instanciaUnfoldActiva = null;
    }

    onTerminar();
    lanzarConfeti();
  };

  if (typeof lottie !== 'undefined') {
    const opcionesLottie = {
      container: contenedorLottie,
      renderer: 'svg',
      loop: false,
      autoplay: true
    };

    if (dataPaperUnfold) {
      opcionesLottie.animationData = JSON.parse(JSON.stringify(dataPaperUnfold));
    } else {
      opcionesLottie.path = 'assets/paper-unfold.json';
    }

    instanciaUnfoldActiva = lottie.loadAnimation(opcionesLottie);
    instanciaUnfoldActiva.addEventListener('complete', finalizar);
    instanciaUnfoldActiva.addEventListener('data_failed', () => {
      contenedorLottie.innerHTML = '<div class="fallback-papelito">🎁</div>';
      timerRespaldo = setTimeout(finalizar, 1600);
    });

    timerRespaldo = setTimeout(finalizar, 5000);
  } else {
    contenedorLottie.innerHTML = '<div class="fallback-papelito">🎁</div>';
    timerRespaldo = setTimeout(finalizar, 1600);
  }
}

// ==========================================
// 5. SUBIDA DE LOGO (SOLO CORPORATIVO), LIMPIEZA Y COLOR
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

      let dataUrl = canvas.toDataURL('image/webp', 0.85);
      if (dataUrl.length > MAX_LOGO_CHARS) {
        dataUrl = canvas.toDataURL('image/webp', 0.6);
      }
      if (!esLogoSeguro(dataUrl)) {
        mostrarToast('⚠️ El logotipo pesa demasiado incluso comprimido. Usa una imagen más sencilla.');
        return;
      }

      const colorDetectado = extraerColorDominante(ctx, width, height);

      if (esEdicion) {
        logoEditBase64 = dataUrl;
        if (colorDetectado && esColorHexValido(colorDetectado)) {
          const inpEditColor = document.getElementById('editColor');
          if (inpEditColor) inpEditColor.value = colorDetectado;
        }
        mostrarToast('🖼️ Nuevo logo cargado. Pulsa "Guardar cambios" para aplicarlo.');
      } else {
        logoBase64Temporal = dataUrl;
        document.getElementById('previewLogoImg').src = dataUrl;
        document.getElementById('previewLogoBox').classList.remove('oculto');
        if (colorDetectado && esColorHexValido(colorDetectado)) {
          const inpColor = document.getElementById('newColor');
          if (inpColor) inpColor.value = colorDetectado;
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
// 6. MODO DEMO INTERACTIVO
// ==========================================
function iniciarModoDemo() {
  esModoDemo = true;
  const temaElegido = document.getElementById('newTema')?.value || 'NAVIDAD';
  const modoClavesDemo = document.getElementById('newModoClaves')?.value || 'NOMBRES_REALES';
  const cfg = getConfigTema(temaElegido);
  const colorInput = document.getElementById('newColor')?.value;
  const colorDemo = cfg.permiteColor && esColorHexValido(colorInput)
    ? colorInput.trim()
    : cfg.colorSugerido;

  salaActual = {
    id: 'demo-papelito',
    nombre_evento: `Demo ${cfg.nombreCorto}`,
    modo: 'INDIVIDUAL',
    modo_claves: modoClavesDemo,
    usa_apodos: modoClavesDemo !== 'NOMBRES_REALES',
    tema: temaElegido,
    color_primario: colorDemo,
    monto_regalo: '$50.000 COP',
    reglas: 'Entrega el viernes a las 4 PM. ¡Mantén el secreto!',
    fase: 'SORTEO',
    total_participantes: 3,
    regalos_listos: 1
  };
  participantesPublicos = [
    { id: 'demo-1', nombre_real: 'Camila Gómez', ya_saco: false, tiene_pin: true },
    { id: 'demo-2', nombre_real: 'Andrés Ruiz', ya_saco: false, tiene_pin: true },
    { id: 'demo-3', nombre_real: 'Laura Torres', ya_saco: false, tiene_pin: true }
  ];

  document.getElementById('vistaCrearSala').classList.add('oculto');
  aplicarEncabezadoSala(salaActual);
  renderizarVistaFaseActual();
  document.getElementById('sorteoPin').value = '1234';
  mostrarToast(`👀 Modo Demo (${cfg.nombreCorto}): elige tu nombre (PIN de prueba: 1234) y toca Sacar mi Papelito.`);
}

// ==========================================
// 7. ACCESO ORGANIZADOR DESDE PORTADA
// ==========================================
function abrirModalAccesoInicio() {
  cambiarTabPortada('entrar');
}

async function ingresarComoOrganizadorInicio() {
  limpiarErrorFormulario('errorAccesoInicio', ['loginSalaId', 'loginSalaPass']);
  const salaId = document.getElementById('loginSalaId').value.trim().toLowerCase();
  const pass = document.getElementById('loginSalaPass').value.trim();

  if (!salaId) {
    return mostrarErrorFormulario('errorAccesoInicio', 'loginSalaId', 'Escribe el código de tu sala.');
  }
  if (!pass) {
    return mostrarErrorFormulario('errorAccesoInicio', 'loginSalaPass', 'Escribe tu contraseña de organizador.');
  }

  const btn = document.getElementById('btnEntrarSalaInicio');
  btn.disabled = true;
  btn.innerText = 'Verificando...';

  const { data, error } = await db.rpc('obtener_panel_admin', {
    p_sala_id: salaId,
    p_password: pass
  });

  btn.disabled = false;
  btn.innerText = 'Entrar al panel';

  if (error || data?.error) {
    return mostrarErrorFormulario('errorAccesoInicio', 'loginSalaPass', data?.error || 'No se pudo verificar la sala. Revisa el código y la contraseña.');
  }

  guardarSalaReciente(data.sala.id, data.sala.nombre_evento);
  guardarAdminToken(data.sala.id, data.session_token);
  window.location.href = `?sala=${encodeURIComponent(data.sala.id)}&panel=1`;
}

// ==========================================
// 8. CREAR Y CARGAR SALA (VÍA RPC)
// ==========================================
async function crearSala() {
  limpiarErrorFormulario('errorCrearSala', ['newTema', 'newNombre', 'newPass']);

  const tema = document.getElementById('newTema').value;
  const nombre = document.getElementById('newNombre').value.trim();
  const modo = document.getElementById('newModo').value;
  const modoClaves = document.getElementById('newModoClaves').value;
  const monto = document.getElementById('newMonto').value.trim();
  const reglas = document.getElementById('newReglas').value.trim();
  const pass = document.getElementById('newPass').value.trim();

  if (!tema) {
    return mostrarErrorFormulario('errorCrearSala', 'newTema', 'Elige primero la modalidad de tu evento (Navideño, Secreto o Corporativo).');
  }
  if (!nombre) {
    return mostrarErrorFormulario('errorCrearSala', 'newNombre', 'Escribe un nombre para identificar tu evento.');
  }
  if (!pass) {
    return mostrarErrorFormulario('errorCrearSala', 'newPass', 'Crea una contraseña de organizador para entrar a tu panel.');
  }

  const cfg = getConfigTema(tema);
  const colorInput = document.getElementById('newColor')?.value;
  const colorFinal = cfg.permiteColor && esColorHexValido(colorInput)
    ? colorInput.trim()
    : cfg.colorSugerido;
  const logoFinal = cfg.permiteLogo && esLogoSeguro(logoBase64Temporal)
    ? logoBase64Temporal
    : null;

  const baseSlug = nombre
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30) || 'sala';
  const slug = `${baseSlug}-${generarSufijoSeguro(6)}`;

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
    p_logo_url: logoFinal,
    p_color_primario: colorFinal,
    p_password_admin: pass
  });

  if (error || data?.error) {
    mostrarErrorFormulario('errorCrearSala', null, `Error al crear la sala: ${data?.error || error.message}`);
    btn.disabled = false;
    btn.innerText = '🚀 Crear sala gratis';
    return;
  }

  guardarSalaReciente(slug, nombre);
  guardarAdminToken(slug, data.session_token);
  window.location.href = `?sala=${encodeURIComponent(slug)}&panel=1`;
}

function aplicarEncabezadoSala(sala) {
  const temaSala = sala.tema || 'NAVIDAD';
  const cfg = getConfigTema(temaSala);
  const colorEfectivo = getColorEfectivoSala(sala);
  const usaApodos = salaUsaApodos(sala);

  aplicarTemaVisual(temaSala, false);
  if (cfg.permiteColor && esColorHexValido(colorEfectivo) && colorEfectivo !== cfg.colorSugerido) {
    aplicarColorEnVivo(colorEfectivo);
  }

  document.title = `${sala.nombre_evento} | ${cfg.nombreCorto}`;
  document.getElementById('tituloEvento').innerText = sala.nombre_evento;
  document.getElementById('headerSala').classList.remove('oculto');

  const img = document.getElementById('logoEvento');
  if (cfg.permiteLogo && esLogoSeguro(sala.logo_url)) {
    img.src = sala.logo_url;
    img.classList.remove('oculto');
  } else {
    img.removeAttribute('src');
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
    ? '🏠 Nombre de tu familia o grupo *'
    : '👤 Tu nombre *';
  document.getElementById('regNombre').placeholder = esFamiliar ? 'Ej: Familia Forero' : 'Ej: María Gómez';

  const lblManNombre = document.getElementById('lblManNombre');
  if (lblManNombre) {
    lblManNombre.innerText = esFamiliar ? 'Nombre de la familia o grupo *' : 'Nombre del participante *';
  }
  document.getElementById('manNombre').placeholder = esFamiliar ? 'Ej: Familia Forero' : 'Ej: Ana García';
  document.getElementById('regClave').placeholder = cfg.placeholderClave;

  const mostrarClavePublica = sala.modo_claves === 'JUGADORES';
  document.getElementById('grupoClaveRegistro').classList.toggle('oculto', !mostrarClavePublica);
  document.getElementById('grupoManClave')?.classList.toggle('oculto', !usaApodos);
  document.getElementById('grupoEditPartClave')?.classList.toggle('oculto', !usaApodos);

  const descConsulta = document.getElementById('descConsultaPublica');
  if (descConsulta) {
    descConsulta.innerHTML = usaApodos
      ? 'Selecciona el <b>apodo secreto</b> que te salió en el sorteo para recordar sus ideas de regalo:'
      : 'Selecciona el <b>nombre</b> que te salió en el sorteo para recordar sus ideas de regalo:';
  }
}

async function cargarSala(salaId, abrirPanelAuto = false) {
  const { data, error } = await db.rpc('obtener_sala_publica', { p_sala_id: salaId });

  if (error || data?.error || !data?.sala) {
    mostrarToast('⚠️ Sala no encontrada. Redirigiendo al inicio...');
    setTimeout(() => { window.location.href = window.location.pathname; }, 1600);
    return false;
  }

  salaActual = data.sala;
  participantesPublicos = data.participantes || [];
  clavesUsadasPublicas = data.claves_usadas || [];
  checklistJugadores = data.jugadores_checklist || [];

  document.getElementById('btnAbrirAdmin').classList.remove('oculto');
  aplicarEncabezadoSala(salaActual);
  renderizarVistaFaseActual();
  actualizarBannerOrganizador();

  if (abrirPanelAuto && getAdminToken()) {
    history.replaceState(null, '', `?sala=${encodeURIComponent(salaActual.id)}`);
    abrirModalAdmin();
  }
  return true;
}

function renderizarVistaFaseActual() {
  ['vistaRegistro', 'vistaSorteo', 'vistaConsulta'].forEach((id) => {
    document.getElementById(id).classList.add('oculto');
  });

  const cfg = getConfigTema(salaActual.tema || 'NAVIDAD');
  const badge = document.getElementById('badgeFase');
  if (salaActual.fase === 'REGISTRO') {
    badge.innerText = `${cfg.icono} ${cfg.nombreCorto} • Fase 1: Inscripción`;
    document.getElementById('vistaRegistro').classList.remove('oculto');
  } else if (salaActual.fase === 'SORTEO') {
    badge.innerText = `🎲 ${cfg.nombreCorto} • Fase 2: Sorteo`;
    prepararVistaSorteo();
    document.getElementById('vistaSorteo').classList.remove('oculto');
  } else {
    badge.innerText = `🎁 ${cfg.nombreCorto} • Fase 3: Regalos`;
    prepararVistaConsulta();
    document.getElementById('vistaConsulta').classList.remove('oculto');
  }
}

// ==========================================
// 9. FASE 1: REGISTRO PÚBLICO (REGALOS OPCIONALES + PIN)
// ==========================================
function obtenerNombreClaveDisponible() {
  const cfg = getConfigTema(salaActual?.tema || 'NAVIDAD');
  const banco = cfg.nombresClave;

  const listaUsadas = participantesAdmin.length > 0
    ? participantesAdmin.map((p) => p.nombre_clave.toLowerCase())
    : clavesUsadasPublicas.map((c) => String(c).toLowerCase());

  const usados = new Set(listaUsadas);
  const disponibles = banco.filter((n) => !usados.has(n.toLowerCase()));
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
  limpiarErrorFormulario('errorRegistroPublico', ['regNombre', 'regClave', 'regPin']);

  const nombre = document.getElementById('regNombre').value.trim();
  const usaApodos = salaUsaApodos(salaActual);
  const clave = !usaApodos
    ? nombre
    : salaActual.modo_claves === 'SOLO_ORGANIZADOR'
      ? obtenerNombreClaveDisponible()
      : document.getElementById('regClave').value.trim();

  const op1 = document.getElementById('regOp1').value.trim();
  const op2 = document.getElementById('regOp2').value.trim();
  const op3 = document.getElementById('regOp3').value.trim();
  const pin = soloDigitos(document.getElementById('regPin').value);

  if (!nombre) {
    return mostrarErrorFormulario('errorRegistroPublico', 'regNombre', 'Escribe tu nombre para inscribirte.');
  }
  if (usaApodos && salaActual.modo_claves === 'JUGADORES' && !clave) {
    return mostrarErrorFormulario('errorRegistroPublico', 'regClave', 'Escribe un apodo secreto o toca el dado 🎲 para generar uno.');
  }
  if (pin.length !== 4) {
    return mostrarErrorFormulario('errorRegistroPublico', 'regPin', 'Crea un PIN personal de exactamente 4 números (ej: 2026).');
  }

  const btn = document.getElementById('btnRegistrar');
  btn.disabled = true;
  btn.innerText = 'Guardando...';

  const { data, error } = await db.rpc('registrar_participante', {
    p_sala_id: salaActual.id,
    p_nombre_real: nombre,
    p_nombre_clave: clave,
    p_op1: op1 || null,
    p_op2: op2 || null,
    p_op3: op3 || null,
    p_pin: pin
  });

  if (error || data?.error) {
    mostrarErrorFormulario('errorRegistroPublico', 'regNombre', data?.error || 'Error al registrar. Intenta de nuevo.');
    btn.disabled = false;
    btn.innerText = '✨ Completar inscripción';
    return;
  }

  document.getElementById('formRegistro').classList.add('oculto');
  document.getElementById('exitoRegistro').classList.remove('oculto');
  mostrarToast('🎉 ¡Listo! Recuerda tu PIN de 4 números para abrir tu papelito.');
}

// ==========================================
// 10. FASE 2: SORTEO CON PIN, ENLACE MÁGICO Y TARJETA PNG
// ==========================================
function prepararVistaSorteo() {
  const select = document.getElementById('selectParticipante');
  const btn = document.getElementById('btnSacar');
  const pinInput = document.getElementById('sorteoPin');

  limpiarErrorFormulario('errorSorteoPublico', ['selectParticipante', 'sorteoPin']);
  document.getElementById('formSorteo').classList.remove('oculto');
  document.getElementById('animacionPapelito').classList.add('oculto');
  document.getElementById('resultadoSorteo').classList.add('oculto');
  document.getElementById('bannerMagico').classList.add('oculto');
  if (pinInput) pinInput.value = '';
  btn.innerText = '🎁 Sacar mi Papelito';

  if (participantesPublicos.length < 2) {
    select.innerHTML = '<option value="">Se necesitan al menos 2 inscritos para sortear</option>';
    btn.disabled = true;
    return;
  }

  const mostrables = participantesPublicos.filter((p) => !p.ya_saco || p.tiene_pin);
  if (mostrables.length === 0) {
    select.innerHTML = '<option value="">¡Todos ya sacaron su papelito!</option>';
    btn.disabled = true;
    return;
  }

  btn.disabled = false;
  select.innerHTML = '<option value="">-- Selecciona tu nombre --</option>';
  mostrables.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.ya_saco ? `${p.nombre_real} (Ya sacó — volver a ver con PIN)` : p.nombre_real;
    select.appendChild(opt);
  });
  actualizarEstadoPinSorteo();
}

function actualizarEstadoPinSorteo() {
  const miId = document.getElementById('selectParticipante').value;
  const p = participantesPublicos.find((x) => x.id === miId);
  const grupoPin = document.getElementById('grupoPinSorteo');
  const hint = document.getElementById('hintReapertura');
  const btn = document.getElementById('btnSacar');

  if (!p) {
    grupoPin.classList.remove('oculto');
    hint.innerText = '¿No tienes PIN? Pídele tus 4 números al organizador.';
    btn.innerText = '🎁 Sacar mi Papelito';
    return;
  }

  grupoPin.classList.toggle('oculto', !p.tiene_pin);
  if (p.ya_saco && p.tiene_pin) {
    hint.innerText = '🔄 Ya abriste tu papelito antes. Escribe tu PIN para volver a verlo o descargar la tarjeta.';
    btn.innerText = '🔓 Volver a ver mi Papelito';
  } else {
    hint.innerText = '¿No tienes PIN? Pídele tus 4 números al organizador.';
    btn.innerText = '🎁 Sacar mi Papelito';
  }
}

async function sacarPapelito() {
  limpiarErrorFormulario('errorSorteoPublico', ['selectParticipante', 'sorteoPin']);

  const miId = document.getElementById('selectParticipante').value;
  if (!miId) {
    return mostrarErrorFormulario('errorSorteoPublico', 'selectParticipante', 'Selecciona tu nombre primero.');
  }

  const p = participantesPublicos.find((x) => x.id === miId);
  const pin = soloDigitos(document.getElementById('sorteoPin').value);

  if (esModoDemo) {
    const cfg = getConfigTema(salaActual.tema || 'NAVIDAD');
    const usaApodos = salaUsaApodos(salaActual);
    const nombresDemo = ['Sofía Morales', 'Mateo Vargas', 'Valentina Cruz'];
    const elegidoDemo = usaApodos
      ? cfg.nombresClave[Math.floor(Math.random() * cfg.nombresClave.length)]
      : nombresDemo[Math.floor(Math.random() * nombresDemo.length)];

    ultimoPapelitoRevelado = {
      es_apodo: usaApodos,
      nombre_mostrado: elegidoDemo,
      nombre_clave: elegidoDemo,
      opcion_1: 'Café colombiano de origen',
      opcion_2: 'Libreta de puntos minimalista',
      opcion_3: 'Termo térmico en acero'
    };
    contextoJugadorActivo = null;
    document.getElementById('formSorteo').classList.add('oculto');
    ejecutarSecuenciaSuspenso('animacionPapelito', () => mostrarResultadoSorteo(ultimoPapelitoRevelado));
    return;
  }

  if (p?.tiene_pin && pin.length !== 4) {
    return mostrarErrorFormulario('errorSorteoPublico', 'sorteoPin', 'Escribe tu PIN personal de 4 números.');
  }

  const btn = document.getElementById('btnSacar');
  btn.disabled = true;
  btn.innerText = 'Verificando...';

  const { data, error } = await db.rpc('revelar_papelito', {
    p_sala_id: salaActual.id,
    p_participante_id: miId,
    p_pin: p?.tiene_pin ? pin : null
  });

  if (error || data?.error) {
    mostrarErrorFormulario('errorSorteoPublico', 'sorteoPin', data?.error || 'Error al abrir el papelito.');
    btn.disabled = false;
    actualizarEstadoPinSorteo();
    return;
  }

  ultimoPapelitoRevelado = data;
  contextoJugadorActivo = {
    id: data.mi_id,
    pin: p?.tiene_pin ? pin : null,
    token: null,
    regalo_listo: Boolean(data.regalo_listo)
  };

  document.getElementById('formSorteo').classList.add('oculto');
  ejecutarSecuenciaSuspenso('animacionPapelito', () => {
    mostrarResultadoSorteo(data);
    if (data.es_reapertura) mostrarToast('🔓 Papelito recuperado correctamente.');
  });
}

async function abrirDesdeEnlaceMagico(salaId, token) {
  ['vistaRegistro', 'vistaConsulta'].forEach((id) => document.getElementById(id).classList.add('oculto'));
  document.getElementById('vistaSorteo').classList.remove('oculto');
  document.getElementById('formSorteo').classList.add('oculto');
  document.getElementById('resultadoSorteo').classList.add('oculto');
  document.getElementById('badgeFase').innerText = '💌 Tu Papelito Privado';

  const { data, error } = await db.rpc('abrir_enlace_magico', {
    p_sala_id: salaId,
    p_token: token
  });

  if (error || data?.error) {
    mostrarToast(`⚠️ ${data?.error || 'No se pudo abrir el enlace privado.'}`);
    renderizarVistaFaseActual();
    return;
  }

  ultimoPapelitoRevelado = data;
  contextoJugadorActivo = {
    id: data.mi_id,
    pin: null,
    token,
    regalo_listo: Boolean(data.regalo_listo)
  };

  ejecutarSecuenciaSuspenso('animacionPapelito', () => {
    mostrarResultadoSorteo(data, `💌 Papelito privado de ${data.mi_nombre}`);
  });
}

function mostrarResultadoSorteo(res, textoBanner = '') {
  document.getElementById('formSorteo').classList.add('oculto');
  document.getElementById('resultadoSorteo').classList.remove('oculto');

  const banner = document.getElementById('bannerMagico');
  if (textoBanner) {
    banner.innerText = textoBanner;
    banner.classList.remove('oculto');
  } else {
    banner.classList.add('oculto');
  }

  const esApodo = typeof res.es_apodo === 'boolean' ? res.es_apodo : salaUsaApodos(salaActual);
  const nombreFinal = res.nombre_mostrado || res.nombre_clave || '';

  document.getElementById('etiquetaResultadoSorteo').innerText = esApodo
    ? '🎭 Apodo secreto asignado:'
    : '🎁 Te tocó regalarle a:';
  document.getElementById('sorteoNombreClave').innerText = nombreFinal;
  document.getElementById('notaApodoSorteo').classList.toggle('oculto', !esApodo);

  const opciones = obtenerOpcionesLimpias(res);
  renderizarListaRegalos('sorteoListaOpciones', 'sinOpcionesSorteo', 'tituloOpcionesSorteo', opciones);

  const boxCheck = document.getElementById('boxCheckRegaloResultado');
  if (contextoJugadorActivo && !esModoDemo) {
    boxCheck.classList.remove('oculto');
    actualizarBotonCheckResultado();
  } else {
    boxCheck.classList.add('oculto');
  }
}

function actualizarBotonCheckResultado() {
  const btn = document.getElementById('btnCheckRegaloResultado');
  if (!btn || !contextoJugadorActivo) return;
  if (contextoJugadorActivo.regalo_listo) {
    btn.innerText = '✅ ¡Regalo marcado como listo! (Toca para desmarcar)';
    btn.classList.add('listo');
  } else {
    btn.innerText = '🛍️ Marcar "Ya tengo mi regalo listo"';
    btn.classList.remove('listo');
  }
}

async function alternarRegaloDesdeResultado() {
  if (!contextoJugadorActivo) return;
  const nuevoEstado = !contextoJugadorActivo.regalo_listo;
  const btn = document.getElementById('btnCheckRegaloResultado');
  btn.disabled = true;

  const { data, error } = await db.rpc('marcar_regalo_listo', {
    p_sala_id: salaActual.id,
    p_participante_id: contextoJugadorActivo.id,
    p_pin: contextoJugadorActivo.pin,
    p_token: contextoJugadorActivo.token,
    p_listo: nuevoEstado
  });

  btn.disabled = false;
  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  contextoJugadorActivo.regalo_listo = nuevoEstado;
  actualizarBotonCheckResultado();
  mostrarToast(nuevoEstado
    ? `🎉 ¡Súper! Ya van ${data.regalos_listos} de ${data.total_participantes} regalos listos.`
    : '↩️ Estado de regalo actualizado.');
}

async function descargarTarjetaPapelito() {
  if (!ultimoPapelitoRevelado) return mostrarToast('⚠️ Primero saca tu papelito.');

  const cfg = getConfigTema(salaActual.tema || 'NAVIDAD');
  const primario = getColorEfectivoSala(salaActual);
  const esApodo = typeof ultimoPapelitoRevelado.es_apodo === 'boolean'
    ? ultimoPapelitoRevelado.es_apodo
    : salaUsaApodos(salaActual);
  const nombreFinal = ultimoPapelitoRevelado.nombre_mostrado || ultimoPapelitoRevelado.nombre_clave || '';

  const c = document.createElement('canvas');
  c.width = 900;
  c.height = 1120;
  const ctx = c.getContext('2d');

  const styles = getComputedStyle(document.body);
  const fondo2 = styles.getPropertyValue('--fondo-2').trim() || '#1F242D';
  const dorado = styles.getPropertyValue('--dorado').trim() || '#C88A2E';

  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, primario);
  grad.addColorStop(1, fondo2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = '#F6F2E9';
  ctx.strokeStyle = dorado;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(60, 70, 780, 960, 36);
  ctx.fill();
  ctx.stroke();

  let yCursor = 150;
  const logoImg = (cfg.permiteLogo && esLogoSeguro(salaActual.logo_url))
    ? await cargarImagenAsync(salaActual.logo_url)
    : null;
  if (logoImg) {
    const ratio = Math.min(180 / logoImg.width, 85 / logoImg.height);
    const w = logoImg.width * ratio;
    const h = logoImg.height * ratio;
    ctx.drawImage(logoImg, (900 - w) / 2, 100, w, h);
    yCursor = 225;
  } else {
    ctx.font = '56px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.icono, 450, 155);
    yCursor = 215;
  }

  ctx.fillStyle = fondo2;
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(salaActual.nombre_evento.toUpperCase().slice(0, 34), 450, yCursor);

  ctx.fillStyle = '#4B5563';
  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillText(esApodo ? '🎭 APODO SECRETO ASIGNADO:' : '🎁 TE TOCÓ REGALARLE A:', 450, yCursor + 60);

  ctx.fillStyle = primario;
  ctx.font = 'bold 50px Anton, Georgia, serif';
  ctx.fillText(nombreFinal, 450, yCursor + 140);

  const ops = obtenerOpcionesLimpias(ultimoPapelitoRevelado);
  ctx.textAlign = 'left';
  ctx.fillStyle = fondo2;
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.fillText('🎁 Ideas de regalo:', 120, yCursor + 235);

  ctx.fillStyle = '#1F242D';
  ctx.font = '25px Inter, sans-serif';
  let yOp = yCursor + 295;
  if (ops.length > 0) {
    ops.forEach((op, idx) => {
      yOp = dibujarTextoMultilinea(ctx, `${idx + 1}. ${op}`, 125, yOp, 650, 34, 2) + 18;
    });
  } else {
    ctx.fillStyle = '#4B5563';
    dibujarTextoMultilinea(ctx, 'No registró ideas de regalo. ¡Sorpréndelo(a) siguiendo el presupuesto del evento!', 125, yOp, 650, 36, 3);
  }

  if (salaActual.monto_regalo) {
    ctx.textAlign = 'center';
    ctx.fillStyle = fondo2;
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText(`💰 Presupuesto sugerido: ${salaActual.monto_regalo}`, 450, 885);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#6B7280';
  ctx.font = '20px Inter, sans-serif';
  ctx.fillText('Creado gratis con Papelito • Desarrollado por Niko Freelance', 450, 970);

  const link = document.createElement('a');
  link.download = `Papelito-${nombreFinal.replace(/\s+/g, '-')}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  mostrarToast('🖼️ ¡Tarjeta PNG descargada en tu dispositivo!');
}

// ==========================================
// 11. FASE 3: CONSULTA Y CHECKLIST ANÓNIMO
// ==========================================
function prepararVistaConsulta() {
  const select = document.getElementById('selectConsulta');
  const usaApodos = salaUsaApodos(salaActual);
  document.getElementById('resultadoConsulta').classList.add('oculto');
  select.innerHTML = usaApodos
    ? '<option value="">-- Elige un apodo secreto --</option>'
    : '<option value="">-- Elige un participante --</option>';

  participantesPublicos.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    const etiqueta = p.nombre_mostrado || p.nombre_clave;
    opt.textContent = usaApodos ? `🎭 ${etiqueta}` : `🎁 ${etiqueta}`;
    select.appendChild(opt);
  });

  const selCheck = document.getElementById('selectCheckJugador');
  if (selCheck) {
    selCheck.innerHTML = '<option value="">-- Selecciona tu nombre --</option>';
    checklistJugadores.forEach((j) => {
      const opt = document.createElement('option');
      opt.value = j.id;
      opt.textContent = j.nombre_real;
      selCheck.appendChild(opt);
    });
  }
  actualizarBarraProgresoPublica(salaActual.regalos_listos || 0, salaActual.total_participantes || 0);
}

function actualizarBarraProgresoPublica(listos, total) {
  const pct = total > 0 ? Math.round((listos / total) * 100) : 0;
  const fill = document.getElementById('progresoFillPublico');
  const txt = document.getElementById('textoProgresoPublico');
  if (fill) fill.style.width = `${pct}%`;
  if (txt) txt.innerText = `${listos} de ${total} regalos listos (${pct}%)`;
}

async function marcarRegaloDesdeFase3() {
  const id = document.getElementById('selectCheckJugador').value;
  const pin = soloDigitos(document.getElementById('pinCheckJugador').value);
  if (!id) return mostrarToast('⚠️ Selecciona tu nombre primero.');

  const jugador = checklistJugadores.find((j) => j.id === id);
  if (jugador?.tiene_pin && pin.length !== 4) {
    return mostrarToast('⚠️ Escribe tu PIN de 4 números para confirmar.');
  }

  const btn = document.getElementById('btnMarcarRegaloFase3');
  btn.disabled = true;
  btn.innerText = 'Guardando...';

  const { data, error } = await db.rpc('marcar_regalo_listo', {
    p_sala_id: salaActual.id,
    p_participante_id: id,
    p_pin: jugador?.tiene_pin ? pin : null,
    p_token: null,
    p_listo: true
  });

  btn.disabled = false;
  btn.innerText = '✅ ¡Ya tengo mi regalo listo!';

  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  document.getElementById('pinCheckJugador').value = '';
  salaActual.regalos_listos = data.regalos_listos;
  actualizarBarraProgresoPublica(data.regalos_listos, data.total_participantes);
  mostrarToast(`🎉 ¡Confirmado! Ya van ${data.regalos_listos} de ${data.total_participantes} regalos listos.`);
}

function mostrarOpcionesConsulta() {
  const id = document.getElementById('selectConsulta').value;
  const caja = document.getElementById('resultadoConsulta');
  if (!id) return caja.classList.add('oculto');

  const p = participantesPublicos.find((x) => x.id === id);
  if (!p) return;

  const usaApodos = salaUsaApodos(salaActual);
  document.getElementById('etiquetaConsulta').innerText = usaApodos
    ? '🎭 Ideas de regalo del apodo:'
    : '🎁 Ideas de regalo de:';
  document.getElementById('consultaTitulo').innerText = p.nombre_mostrado || p.nombre_clave;

  const opciones = obtenerOpcionesLimpias(p);
  renderizarListaRegalos('consultaListaOpciones', 'sinOpcionesConsulta', null, opciones);
  caja.classList.remove('oculto');
}

// ==========================================
// 12. PANEL DE ORGANIZADOR (TOKEN 24H) Y PRIVACIDAD DE PINS
// ==========================================
function getAdminToken() {
  if (!salaActual) return null;
  sessionStorage.removeItem(`admin_auth_${salaActual.id}`);
  return sessionStorage.getItem(`admin_token_${salaActual.id}`);
}

function guardarAdminToken(salaId, token) {
  if (!salaId || !token) return;
  sessionStorage.removeItem(`admin_auth_${salaId}`);
  sessionStorage.setItem(`admin_token_${salaId}`, token);
}

function limpiarAdminToken(salaId = salaActual?.id) {
  if (!salaId) return;
  sessionStorage.removeItem(`admin_token_${salaId}`);
  sessionStorage.removeItem(`admin_auth_${salaId}`);
}

function getAdminPass() {
  return getAdminToken();
}

function manejarSesionAdminExpirada(data) {
  if (!data?.sesion_invalida) return false;
  limpiarAdminToken();
  document.getElementById('adminLogin')?.classList.remove('oculto');
  document.getElementById('adminControles')?.classList.add('oculto');
  document.getElementById('inputPassAdmin')?.focus();
  mostrarToast(`⚠️ ${data.error || 'Tu sesión de organizador expiró. Inicia sesión de nuevo.'}`);
  return true;
}

function actualizarBannerOrganizador() {
  const banner = document.getElementById('bannerModoOrganizador');
  if (!banner) return;
  const modalAdmin = document.getElementById('modalAdmin');
  const modalPresencial = document.getElementById('modalPresencial');
  const estaEnVistaPublica = Boolean(
    salaActual &&
    !esModoDemo &&
    getAdminToken() &&
    modalAdmin?.classList.contains('oculto') &&
    (!modalPresencial || modalPresencial.classList.contains('oculto'))
  );
  banner.classList.toggle('oculto', !estaEnVistaPublica);
}

async function abrirModalAdmin() {
  document.getElementById('modalAdmin').classList.remove('oculto');
  actualizarBannerOrganizador();

  const token = getAdminToken();
  if (token) {
    const ok = await cargarDatosPanelAdmin(token, true);
    if (ok) return;
  }
  document.getElementById('adminLogin').classList.remove('oculto');
  document.getElementById('adminControles').classList.add('oculto');
  document.getElementById('inputPassAdmin').value = '';
  document.getElementById('inputPassAdmin').focus();
}

function cerrarModalAdmin() {
  descartarAvisoCafe();
  accesosVisiblesAdmin.clear();
  document.getElementById('modalAdmin')?.classList.add('oculto');
  actualizarBannerOrganizador();
}

async function validarAdmin() {
  const pass = document.getElementById('inputPassAdmin').value.trim();
  if (!pass) return mostrarToast('⚠️ Escribe tu contraseña.');

  const btn = document.getElementById('btnValidarAdmin');
  btn.disabled = true;
  btn.innerText = 'Verificando...';

  const ok = await cargarDatosPanelAdmin(pass, false);
  btn.disabled = false;
  btn.innerText = 'Ingresar';

  if (ok) {
    document.getElementById('inputPassAdmin').value = '';
    guardarSalaReciente(salaActual.id, salaActual.nombre_evento);
  }
}

async function cargarDatosPanelAdmin(credencial, silencioso = false) {
  const { data, error } = await db.rpc('obtener_panel_admin', {
    p_sala_id: salaActual.id,
    p_password: credencial
  });

  if (error || data?.error) {
    if (data?.sesion_invalida || silencioso) {
      limpiarAdminToken(salaActual.id);
    }
    if (!silencioso) mostrarToast(`⚠️ ${data?.error || 'Error de conexión.'}`);
    return false;
  }

  if (data.session_token) {
    guardarAdminToken(salaActual.id, data.session_token);
  }

  salaActual = { ...salaActual, ...data.sala };
  participantesAdmin = data.participantes || [];
  aplicarEncabezadoSala(salaActual);
  mostrarControlesAdmin();
  return true;
}

function irAListaParticipantesAdmin() {
  document.getElementById('seccionListaAdmin')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleAccesoParticipante(id) {
  if (accesosVisiblesAdmin.has(id)) {
    accesosVisiblesAdmin.delete(id);
  } else {
    accesosVisiblesAdmin.add(id);
  }
  renderizarResumenAdmin();
}

async function copiarAccesoParticipante(id) {
  const p = participantesAdmin.find((x) => x.id === id);
  if (!p) return;

  const base = `${window.location.origin}${window.location.pathname}`;
  const enSorteoOConsulta = (salaActual.fase === 'SORTEO' || salaActual.fase === 'CONSULTA') && p.le_toca_a_id && p.token_magico;
  let texto = '';

  if (enSorteoOConsulta) {
    const urlMagica = `${base}?sala=${encodeURIComponent(salaActual.id)}&ticket=${encodeURIComponent(p.token_magico)}`;
    const pinLinea = p.pin ? `\n🔢 Tu PIN personal: ${p.pin}` : '';
    texto = `🎁 Hola ${p.nombre_real}, este es tu acceso privado para *${salaActual.nombre_evento}* (no lo compartas):\n${urlMagica}${pinLinea}`;
  } else {
    const urlSala = `${base}?sala=${encodeURIComponent(salaActual.id)}`;
    const pinLinea = p.pin ? `\n🔢 Tu PIN de 4 números: ${p.pin}` : '';
    texto = `🎁 Hola ${p.nombre_real}, tu acceso para *${salaActual.nombre_evento}*:${pinLinea}\n🔗 Enlace de la sala: ${urlSala}`;
  }

  const copiado = await copiarTextoPortapapeles(texto);
  if (copiado) {
    mostrarToast(`📋 Acceso privado de ${p.nombre_real} copiado. Pégalo en su chat.`);
  } else {
    mostrarToast('⚠️ No se pudo copiar automáticamente. Toca 👁️ para ver el PIN.');
  }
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

  const subCompartir = document.getElementById('subtituloCompartir');
  if (subCompartir) {
    if (salaActual.fase === 'REGISTRO') {
      subCompartir.innerText = 'Comparte este enlace en el grupo para que cada persona se anote sola.';
    } else if (salaActual.fase === 'SORTEO') {
      subCompartir.innerText = 'Comparte este enlace para que entren con su PIN, o envía el enlace privado 💬 de cada persona abajo.';
    } else {
      subCompartir.innerText = 'Comparte este enlace para que consulten ideas de regalo y confirmen si ya tienen el suyo.';
    }
  }

  const esFaseSorteo = salaActual.fase === 'SORTEO';
  document.getElementById('tarjetaRutasSorteo')?.classList.toggle('oculto', !esFaseSorteo);

  const acordeonManual = document.getElementById('acordeonManual');
  const summaryManual = document.getElementById('summaryManual');
  if (acordeonManual) {
    if (salaActual.fase === 'REGISTRO') {
      if (summaryManual) summaryManual.innerText = '➕ Agregar participante manualmente';
    } else {
      acordeonManual.open = false;
      if (summaryManual) summaryManual.innerText = '➕ Agregar alguien que faltó (opcional)';
    }
  }
  const subOpcional = document.getElementById('subAcordeonManualOpcional');
  if (subOpcional) subOpcional.open = false;

  const temaActual = salaActual.tema || 'NAVIDAD';
  document.getElementById('editNombre').value = salaActual.nombre_evento || '';
  document.getElementById('editTema').value = temaActual;
  document.getElementById('editColor').value = getColorEfectivoSala(salaActual);
  document.getElementById('editMonto').value = salaActual.monto_regalo || '';
  document.getElementById('editReglas').value = salaActual.reglas || '';
  logoEditBase64 = null;
  actualizarVisibilidadCorpEdit(temaActual);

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
      guia.innerHTML = `💡 <b>Paso 1 (Registro):</b> Comparte el enlace arriba o anota a los participantes abajo. Necesitas mínimo <b>2 personas</b> para activar el sorteo.`;
    } else {
      guia.innerHTML = `💡 <b>Paso 1 (Registro — ${total} inscritos):</b> Cuando estén todos anotados, pulsa <b>"2. Sorteo"</b> para repartir los papelitos.`;
    }
  } else if (salaActual.fase === 'SORTEO') {
    if (total > 0 && listos === total) {
      guia.innerHTML = `✅ <b>¡Todos vieron su papelito (${listos}/${total})!</b> Ya puedes pasar a <b>"3. Consulta"</b> para que revisen regalos y marquen su avance.`;
    } else {
      guia.innerHTML = `💡 <b>Paso 2 (Sorteo — ${listos}/${total} ya abrieron su papelito):</b> Elige abajo cómo quieres entregar los papelitos.`;
    }
  } else {
    guia.innerHTML = `💡 <b>Paso 3 (Consulta):</b> Los jugadores consultan ideas de regalo y confirman si ya tienen el suyo. Guarda tu respaldo CSV antes de la entrega.`;
  }
}

function renderizarResumenAdmin() {
  const contenedor = document.getElementById('resumenAdmin');
  const avisoPriv = document.getElementById('avisoPrivacidadLista');
  const enSorteoOConsulta = salaActual.fase === 'SORTEO' || salaActual.fase === 'CONSULTA';
  const usaApodos = salaUsaApodos(salaActual);

  const boxProgreso = document.getElementById('progresoRegalosAdmin');
  if (enSorteoOConsulta && participantesAdmin.length > 0) {
    const regalosOk = participantesAdmin.filter((p) => p.regalo_listo).length;
    const total = participantesAdmin.length;
    const pct = Math.round((regalosOk / total) * 100);
    document.getElementById('progresoTextoAdmin').innerText = `${regalosOk} / ${total} (${pct}%)`;
    document.getElementById('progresoBarAdmin').style.width = `${pct}%`;
    boxProgreso.classList.remove('oculto');
  } else {
    boxProgreso.classList.add('oculto');
  }

  if (avisoPriv) {
    avisoPriv.classList.toggle('oculto', participantesAdmin.length === 0);
  }

  if (participantesAdmin.length === 0) {
    contenedor.innerHTML = `
      <div style="margin-bottom:6px;"><b>Total inscritos: 0</b></div>
      <small style="color:#666;">Aún no hay participantes. Comparte el enlace arriba o agrega personas manualmente abajo.</small>
    `;
  } else {
    let html = `<div style="margin-bottom:8px;"><b>Total inscritos: ${participantesAdmin.length}</b></div>`;
    participantesAdmin.forEach((p) => {
      const idEsc = escapeHTML(p.id);
      const revelado = accesosVisiblesAdmin.has(p.id);
      const estado = p.ya_saco ? '✅ Ya abrió su papelito' : '⏳ Pendiente';
      const estadoRegalo = p.regalo_listo ? ' • 🛍️ Regalo listo' : '';

      const apodoTag = usaApodos
        ? (revelado
          ? `<span class="tag-apodo">🎭 ${escapeHTML(p.nombre_clave)}</span>`
          : `<span class="tag-pin tag-pin-oculto">🎭 ••••••</span>`)
        : '';

      const pinTag = p.pin
        ? (revelado
          ? `<span class="tag-pin tag-pin-visible">PIN: ${escapeHTML(p.pin)}</span>`
          : `<span class="tag-pin tag-pin-oculto">PIN: ••••</span>`)
        : '';

      const btnOjo = (p.pin || usaApodos)
        ? `<button type="button" class="btn-ojo-mini ${revelado ? 'activo' : ''}" data-action="toggle" data-id="${idEsc}" title="${revelado ? 'Ocultar acceso' : 'Mostrar PIN/apodo'}" aria-label="${revelado ? 'Ocultar acceso' : 'Mostrar acceso'}">${revelado ? '🙈' : '👁️'}</button>`
        : '';

      const btnCopiarAcceso = `<button type="button" class="btn-copiar-mini" data-action="copy" data-id="${idEsc}" title="Copiar acceso privado" aria-label="Copiar acceso privado">📋</button>`;

      const btnWa = (enSorteoOConsulta && p.le_toca_a_id && p.token_magico)
        ? `<button type="button" class="btn-wa-mini" data-action="wa" data-id="${idEsc}" title="Enviar enlace privado por WhatsApp" aria-label="Enviar por WhatsApp">💬</button>`
        : '';

      html += `
        <div class="fila-admin">
          <div class="fila-admin-info">
            <div class="fila-admin-linea">
              <b>${escapeHTML(p.nombre_real)}</b>
              ${apodoTag}
              ${pinTag}
            </div>
            <small>${estado}${estadoRegalo}</small>
          </div>
          <div class="acciones-fila">
            ${btnOjo}
            ${btnCopiarAcceso}
            ${btnWa}
            <button type="button" class="btn-editar-mini" data-action="edit" data-id="${idEsc}" title="Editar participante" aria-label="Editar">✏️</button>
            <button type="button" class="btn-borrar-mini" data-action="delete" data-id="${idEsc}" title="Eliminar participante" aria-label="Eliminar">🗑️</button>
          </div>
        </div>
      `;
    });
    contenedor.innerHTML = html;
  }

  actualizarGuiaOrganizador();

  const cajaParejas = document.getElementById('seccionEmparejamientos');
  if (enSorteoOConsulta) {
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
        const regalo = p.regalo_listo ? ' 🛍️' : '';
        const lineaApodo = usaApodos
          ? `<br><small style="color:#555;">🎭 Apodo en papelito: <i>${escapeHTML(dest.nombre_clave)}</i></small>`
          : '';
        return `
          <div class="fila-pareja">
            ${icono}${regalo} <b>${escapeHTML(p.nombre_real)}</b> ➡️ le regala a <b>${escapeHTML(dest.nombre_real)}</b>${lineaApodo}
          </div>
        `;
      }).join('');
    }
  } else {
    cajaParejas.classList.add('oculto');
  }
}

// ==========================================
// 13. ENLACE MÁGICO WHATSAPP, AFICHE 1080×1920, QR Y CSV
// ==========================================
function enviarEnlaceMagicoWhatsApp(participanteId) {
  const p = participantesAdmin.find((x) => x.id === participanteId);
  if (!p || !p.token_magico) return mostrarToast('⚠️ No se encontró el enlace privado de este jugador.');

  const cfg = getConfigTema(salaActual.tema || 'NAVIDAD');
  const base = `${window.location.origin}${window.location.pathname}`;
  const urlMagica = `${base}?sala=${encodeURIComponent(salaActual.id)}&ticket=${encodeURIComponent(p.token_magico)}`;
  const montoTxt = salaActual.monto_regalo ? `\n💰 Presupuesto sugerido: ${salaActual.monto_regalo}` : '';
  const mensaje = `${cfg.icono} ¡Hola ${p.nombre_real}! Ya está listo tu papelito secreto de *${cfg.nombreCorto}* para *${salaActual.nombre_evento}*.${montoTxt}\n\n🔒 Abre tu enlace privado (no lo compartas con nadie):\n${urlMagica}`;

  window.open(`https://wa.me/?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener');
}

async function descargarAficheInvitacion() {
  if (typeof QRious === 'undefined') {
    return mostrarToast('⚠️ No se pudo cargar el generador de QR. Recarga la página.');
  }

  mostrarToast('🎨 Generando afiche 1080×1920...', 2500);

  const cfg = getConfigTema(salaActual.tema || 'NAVIDAD');
  const primario = getColorEfectivoSala(salaActual);
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1920;
  const ctx = c.getContext('2d');

  const css = getComputedStyle(document.body);
  const fondo1 = css.getPropertyValue('--fondo-1').trim() || '#2B323E';
  const fondo2 = css.getPropertyValue('--fondo-2').trim() || '#1F242D';
  const dorado = css.getPropertyValue('--dorado').trim() || '#C88A2E';
  const doradoSuave = css.getPropertyValue('--dorado-suave').trim() || '#F6F2E9';

  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0, fondo1);
  grad.addColorStop(1, fondo2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  for (let i = 0; i < 45; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 1080, Math.random() * 1920, Math.random() * 12 + 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#F6F2E9';
  ctx.strokeStyle = dorado;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(75, 110, 930, 1660, 48);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = fondo2;
  ctx.beginPath();
  ctx.roundRect(190, 165, 700, 68, 34);
  ctx.fill();
  ctx.fillStyle = doradoSuave;
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.etiquetaAfiche, 540, 209);

  let y = 275;
  const logoImg = (cfg.permiteLogo && esLogoSeguro(salaActual.logo_url))
    ? await cargarImagenAsync(salaActual.logo_url)
    : null;
  if (logoImg) {
    const ratio = Math.min(340 / logoImg.width, 160 / logoImg.height);
    const w = logoImg.width * ratio;
    const h = logoImg.height * ratio;
    ctx.drawImage(logoImg, (1080 - w) / 2, y, w, h);
    y += h + 65;
  } else {
    ctx.font = '92px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(cfg.icono, 540, y + 75);
    y += 145;
  }

  ctx.fillStyle = primario;
  ctx.font = 'bold 64px Anton, Georgia, serif';
  ctx.textAlign = 'center';
  y = dibujarTextoMultilinea(ctx, salaActual.nombre_evento.toUpperCase(), 540, y, 820, 76, 2) + 25;

  const tieneDetalles = salaActual.monto_regalo || salaActual.reglas;
  if (tieneDetalles) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = dorado;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(140, y, 800, salaActual.reglas ? 240 : 115, 24);
    ctx.fill();
    ctx.stroke();

    let yBox = y + 58;
    if (salaActual.monto_regalo) {
      ctx.fillStyle = fondo2;
      ctx.font = 'bold 34px Inter, sans-serif';
      ctx.fillText(`💰 Presupuesto sugerido: ${salaActual.monto_regalo}`, 540, yBox);
      yBox += 58;
    }
    if (salaActual.reglas) {
      ctx.fillStyle = '#1F242D';
      ctx.font = '28px Inter, sans-serif';
      dibujarTextoMultilinea(ctx, `📜 ${salaActual.reglas}`, 540, yBox, 730, 38, 3);
    }
    y += (salaActual.reglas ? 280 : 155);
  }

  const url = document.getElementById('urlCompartir').value;
  const qrCanvas = document.createElement('canvas');
  new QRious({
    element: qrCanvas,
    value: url,
    size: 460,
    padding: 20,
    background: '#FFFFFF',
    foreground: primario
  });

  const qrY = Math.max(y + 10, 990);
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = dorado;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(290, qrY, 500, 500, 32);
  ctx.fill();
  ctx.stroke();
  ctx.drawImage(qrCanvas, 310, qrY + 20, 460, 460);

  ctx.fillStyle = fondo2;
  ctx.font = 'bold 34px Inter, sans-serif';
  ctx.fillText('📱 Escanea el QR para inscribirte', 540, qrY + 565);

  ctx.fillStyle = '#4B5563';
  ctx.font = '26px Inter, sans-serif';
  ctx.fillText('Sin descargas • Sin registros • 100% virtual', 540, qrY + 612);

  ctx.fillStyle = doradoSuave;
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.fillText('Creado gratis con Papelito • Desarrollado por Niko Freelance', 540, 1855);

  const link = document.createElement('a');
  link.download = `Afiche-Papelito-${salaActual.id}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  mostrarToast('🎉 ¡Afiche 1080×1920 descargado! Listo para Estados o imprimir.');
  programarAvisoCafe('afiche');
}

async function copiarEnlace() {
  const input = document.getElementById('urlCompartir');
  const btn = document.getElementById('btnCopiarEnlace');
  const original = btn.innerText;

  await copiarTextoPortapapeles(input.value);

  btn.innerText = '✅ ¡Listo!';
  mostrarToast('📋 Enlace copiado al portapapeles.');
  setTimeout(() => { btn.innerText = original; }, 2000);
}

async function compartirWhatsApp() {
  const cfg = getConfigTema(salaActual.tema || 'NAVIDAD');
  const url = document.getElementById('urlCompartir').value;
  const montoTxt = salaActual.monto_regalo ? `\n💰 Presupuesto sugerido: ${salaActual.monto_regalo}` : '';
  const texto = `${cfg.icono} ¡Te invito a *${salaActual.nombre_evento}* (${cfg.nombreCorto})!${montoTxt}\n\nEntra aquí (sin descargas ni cuentas):\n${url}`;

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
    foreground: getColorEfectivoSala(salaActual)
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
  const usaApodos = salaUsaApodos(salaActual);
  const lineas = [`CONTROL DE ENTREGA - ${salaActual.nombre_evento}`, ''];
  participantesAdmin.forEach((p) => {
    const dest = participantesAdmin.find((x) => x.id === p.le_toca_a_id);
    if (dest) {
      const ok = p.regalo_listo ? ' [Regalo listo]' : '';
      const apodoTxt = usaApodos ? ` (Apodo: ${dest.nombre_clave})` : '';
      lineas.push(`• ${p.nombre_real} -> le regala a ${dest.nombre_real}${apodoTxt}${ok}`);
    }
  });
  const ok = await copiarTextoPortapapeles(lineas.join('\n'));
  mostrarToast(ok
    ? '📋 Lista de entrega copiada. ¡Pégala en tus notas para respaldo!'
    : '⚠️ No se pudo copiar. Usa el botón Descargar CSV.');
}

function descargarRespaldoCSV() {
  const usaApodos = salaUsaApodos(salaActual);
  const filas = usaApodos
    ? [['Participante', 'Su Apodo', 'PIN', 'Ya Saco', 'Regalo Listo', 'Le Regala A', 'Apodo Asignado']]
    : [['Participante', 'PIN', 'Ya Saco', 'Regalo Listo', 'Le Regala A']];

  participantesAdmin.forEach((p) => {
    const dest = participantesAdmin.find((x) => x.id === p.le_toca_a_id);
    if (usaApodos) {
      filas.push([
        p.nombre_real,
        p.nombre_clave,
        p.pin || '',
        p.ya_saco ? 'Si' : 'No',
        p.regalo_listo ? 'Si' : 'No',
        dest ? dest.nombre_real : '',
        dest ? dest.nombre_clave : ''
      ]);
    } else {
      filas.push([
        p.nombre_real,
        p.pin || '',
        p.ya_saco ? 'Si' : 'No',
        p.regalo_listo ? 'Si' : 'No',
        dest ? dest.nombre_real : ''
      ]);
    }
  });

  const csv = '\uFEFF' + filas.map((f) => f.map((v) => sanitizarCeldaCSV(v)).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Control-Entrega-${salaActual.id}.csv`;
  a.click();
  mostrarToast('⬇️ Respaldo CSV descargado para usar sin internet.');
}

// ==========================================
// 14. MODO PRESENCIAL: "PASA EL CELULAR" (ENTRADA Y SALIDA LIMPIA)
// ==========================================
function iniciarModoPresencial() {
  const pendientes = participantesAdmin.filter((p) => !p.ya_saco && p.le_toca_a_id);
  if (pendientes.length === 0) {
    return mostrarToast('✅ Todos los participantes ya vieron su papelito.');
  }

  descartarAvisoCafe();
  colaPresencial = [...pendientes];
  indicePresencial = 0;
  rondaPresencialCompletada = false;

  document.getElementById('modalPresencial').classList.remove('oculto');
  document.getElementById('modalAdmin').classList.add('oculto');
  actualizarBannerOrganizador();
  mostrarPantallaEsperaPresencial();
}

function mostrarPantallaEsperaPresencial() {
  ['presencialAnimacion', 'presencialResultado', 'presencialFin'].forEach((id) => {
    document.getElementById(id).classList.add('oculto');
  });

  if (indicePresencial >= colaPresencial.length) {
    rondaPresencialCompletada = true;
    document.getElementById('presencialEspera').classList.add('oculto');
    document.getElementById('presencialFin').classList.remove('oculto');
    return;
  }

  const jugador = colaPresencial[indicePresencial];
  document.getElementById('presencialProgresoBadge').innerText = `Turno ${indicePresencial + 1} de ${colaPresencial.length}`;
  document.getElementById('presencialNombreTurno').innerText = jugador.nombre_real;
  document.getElementById('presencialEspera').classList.remove('oculto');
}

async function revelarTurnoPresencial() {
  const jugador = colaPresencial[indicePresencial];
  const dest = participantesAdmin.find((x) => x.id === jugador.le_toca_a_id);
  if (!dest) return mostrarToast('⚠️ Error al buscar la pareja asignada.');

  document.getElementById('presencialEspera').classList.add('oculto');

  db.rpc('marcar_sacado_presencial', {
    p_sala_id: salaActual.id,
    p_password: getAdminToken(),
    p_participante_id: jugador.id
  });
  jugador.ya_saco = true;

  const usaApodos = salaUsaApodos(salaActual);
  const nombreMostrar = usaApodos ? dest.nombre_clave : dest.nombre_real;

  ejecutarSecuenciaSuspenso('presencialAnimacion', () => {
    document.getElementById('etiquetaResultadoPresencial').innerText = usaApodos
      ? '🎭 Apodo secreto asignado:'
      : '🎁 Te tocó regalarle a:';
    document.getElementById('presencialClave').innerText = nombreMostrar;
    document.getElementById('notaApodoPresencial').classList.toggle('oculto', !usaApodos);

    const opciones = obtenerOpcionesLimpias(dest);
    renderizarListaRegalos('presencialOpciones', 'sinOpcionesPresencial', 'tituloOpcionesPresencial', opciones);
    document.getElementById('presencialResultado').classList.remove('oculto');
  });
}

function saltarTurnoPresencial() {
  indicePresencial++;
  mostrarPantallaEsperaPresencial();
}

function siguienteTurnoPresencial() {
  indicePresencial++;
  mostrarPantallaEsperaPresencial();
}

async function cerrarModoPresencial() {
  const terminoRonda = rondaPresencialCompletada;
  rondaPresencialCompletada = false;

  if (getAdminToken()) {
    document.getElementById('modalAdmin').classList.remove('oculto');
    document.getElementById('modalPresencial').classList.add('oculto');
    actualizarBannerOrganizador();
    await refrescarPanelAdmin();
    if (terminoRonda) {
      programarAvisoCafe('presencial', 1200);
    }
  } else {
    document.getElementById('modalPresencial').classList.add('oculto');
    actualizarBannerOrganizador();
  }
}

// ==========================================
// 15. EDICIÓN DE SALA, EXCLUSIONES Y PARTICIPANTES
// ==========================================
async function guardarEdicionSala() {
  const temaEdit = document.getElementById('editTema').value;
  const cfg = getConfigTema(temaEdit);
  const colorInput = document.getElementById('editColor')?.value;
  const colorFinal = cfg.permiteColor && esColorHexValido(colorInput)
    ? colorInput.trim()
    : cfg.colorSugerido;
  const logoFinal = cfg.permiteLogo && esLogoSeguro(logoEditBase64)
    ? logoEditBase64
    : null;

  const btn = document.getElementById('btnGuardarSala');
  btn.disabled = true;
  btn.innerText = 'Guardando...';

  const { data, error } = await db.rpc('actualizar_sala_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminToken(),
    p_nombre_evento: document.getElementById('editNombre').value.trim(),
    p_tema: temaEdit,
    p_color_primario: colorFinal,
    p_monto_regalo: document.getElementById('editMonto').value.trim() || null,
    p_reglas: document.getElementById('editReglas').value.trim() || null,
    p_logo_url: logoFinal,
    p_exclusiones: salaActual.exclusiones || []
  });

  btn.disabled = false;
  btn.innerText = '💾 Guardar cambios del evento';

  if (manejarSesionAdminExpirada(data)) return;
  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  await cargarDatosPanelAdmin(getAdminToken(), true);
  guardarSalaReciente(salaActual.id, salaActual.nombre_evento);
  mostrarToast('✅ Configuración del evento actualizada.');
}

function renderizarExclusiones() {
  const selA = document.getElementById('excA');
  const selB = document.getElementById('excB');
  const lista = document.getElementById('listaExclusiones');

  const opts = '<option value="">-- Selecciona participante --</option>' +
    participantesAdmin.map((p) => `<option value="${escapeHTML(p.id)}">${escapeHTML(p.nombre_real)}</option>`).join('');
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
        <button type="button" class="btn-borrar-mini" data-action="delete-exclusion" data-index="${idx}" aria-label="Eliminar restricción">✕</button>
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
    p_password: getAdminToken(),
    p_nombre_evento: salaActual.nombre_evento,
    p_tema: salaActual.tema || 'NAVIDAD',
    p_color_primario: getColorEfectivoSala(salaActual),
    p_monto_regalo: salaActual.monto_regalo,
    p_reglas: salaActual.reglas,
    p_logo_url: null,
    p_exclusiones: nuevasExcs
  });

  if (manejarSesionAdminExpirada(data)) return;
  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);
  salaActual.exclusiones = nuevasExcs;
  renderizarExclusiones();
  mostrarToast('✅ Exclusiones actualizadas.');
}

async function agregarParticipanteManual() {
  limpiarErrorFormulario('errorRegistroManual', ['manNombre', 'manPin']);

  const nombre = document.getElementById('manNombre').value.trim();
  const usaApodos = salaUsaApodos(salaActual);
  const clave = usaApodos
    ? (document.getElementById('manClave').value.trim() || obtenerNombreClaveDisponible())
    : nombre;
  const op1 = document.getElementById('manOp1').value.trim();
  const op2 = document.getElementById('manOp2').value.trim();
  const op3 = document.getElementById('manOp3').value.trim();
  const pin = soloDigitos(document.getElementById('manPin').value);

  if (!nombre) {
    return mostrarErrorFormulario('errorRegistroManual', 'manNombre', 'Escribe el nombre del participante para guardarlo.');
  }
  if (pin && pin.length !== 4) {
    return mostrarErrorFormulario('errorRegistroManual', 'manPin', 'Si escribes un PIN manual, debe tener exactamente 4 números.');
  }

  const btn = document.getElementById('btnAgregarManual');
  btn.disabled = true;
  btn.innerText = 'Guardando...';

  const { data, error } = await db.rpc('gestionar_participante_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminToken(),
    p_accion: 'CREAR',
    p_nombre_real: nombre,
    p_nombre_clave: clave,
    p_op1: op1 || null,
    p_op2: op2 || null,
    p_op3: op3 || null,
    p_pin: pin || null
  });

  btn.disabled = false;
  btn.innerText = '➕ Guardar participante';

  if (manejarSesionAdminExpirada(data)) return;
  if (error || data?.error) {
    return mostrarErrorFormulario('errorRegistroManual', 'manNombre', data?.error || error.message);
  }

  ['manNombre', 'manClave', 'manOp1', 'manOp2', 'manOp3', 'manPin'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const subOpcional = document.getElementById('subAcordeonManualOpcional');
  if (subOpcional) subOpcional.open = false;

  await refrescarPanelAdmin();
  mostrarToast(`✅ ${nombre} agregado. Toca 👁️ en la lista para ver su PIN o 📋 para copiar su acceso.`);
}

function abrirModalEditarParticipante(id) {
  const p = participantesAdmin.find((x) => x.id === id);
  if (!p) return;
  document.getElementById('editPartId').value = p.id;
  document.getElementById('editPartNombre').value = p.nombre_real;
  document.getElementById('editPartClave').value = p.nombre_clave || '';
  document.getElementById('editPartOp1').value = p.opcion_1 || '';
  document.getElementById('editPartOp2').value = p.opcion_2 || '';
  document.getElementById('editPartOp3').value = p.opcion_3 || '';
  document.getElementById('editPartPin').value = p.pin || '';
  document.getElementById('grupoEditPartClave')?.classList.toggle('oculto', !salaUsaApodos(salaActual));
  document.getElementById('modalEditarParticipante').classList.remove('oculto');
}

function cerrarModalEditarParticipante() {
  document.getElementById('modalEditarParticipante').classList.add('oculto');
}

async function guardarEdicionParticipante() {
  const id = document.getElementById('editPartId').value;
  const nombre = document.getElementById('editPartNombre').value.trim();
  const usaApodos = salaUsaApodos(salaActual);
  const clave = usaApodos ? document.getElementById('editPartClave').value.trim() : nombre;
  const op1 = document.getElementById('editPartOp1').value.trim();
  const op2 = document.getElementById('editPartOp2').value.trim();
  const op3 = document.getElementById('editPartOp3').value.trim();
  const pin = soloDigitos(document.getElementById('editPartPin').value);

  if (!nombre) return mostrarToast('⚠️ El nombre no puede quedar vacío.');
  if (usaApodos && !clave) return mostrarToast('⚠️ El apodo secreto no puede quedar vacío.');
  if (pin && pin.length !== 4) return mostrarToast('⚠️ El PIN debe tener exactamente 4 números.');

  const btn = document.getElementById('btnGuardarPart');
  btn.disabled = true;

  const { data, error } = await db.rpc('gestionar_participante_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminToken(),
    p_accion: 'EDITAR',
    p_participante_id: id,
    p_nombre_real: nombre,
    p_nombre_clave: clave,
    p_op1: op1 || null,
    p_op2: op2 || null,
    p_op3: op3 || null,
    p_pin: pin || null
  });

  btn.disabled = false;
  if (manejarSesionAdminExpirada(data)) {
    cerrarModalEditarParticipante();
    return;
  }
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
    p_password: getAdminToken(),
    p_accion: 'ELIMINAR',
    p_participante_id: id
  });

  if (manejarSesionAdminExpirada(data)) return;
  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  accesosVisiblesAdmin.delete(id);
  await refrescarPanelAdmin();
  mostrarToast(`✅ ${p.nombre_real} fue eliminado.`);
}

async function refrescarPanelAdmin() {
  await cargarSala(salaActual.id, false);
  const token = getAdminToken();
  if (token) {
    await cargarDatosPanelAdmin(token, true);
  }
}

async function cambiarFase(nuevaFase) {
  if (nuevaFase === salaActual.fase) return;

  const { data, error } = await db.rpc('cambiar_fase_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminToken(),
    p_nueva_fase: nuevaFase
  });

  if (manejarSesionAdminExpirada(data)) return;
  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  await refrescarPanelAdmin();

  const avisos = {
    REGISTRO: '📝 Fase 1 activa: el enlace muestra el formulario de inscripción.',
    SORTEO: '🎲 Fase 2 activa: parejas listas. Elige cómo repartir los papelitos.',
    CONSULTA: '🎁 Fase 3 activa: consulta de ideas de regalo y avance de entregas.'
  };
  mostrarToast(avisos[nuevaFase]);

  if (nuevaFase === 'SORTEO') {
    document.getElementById('tarjetaRutasSorteo')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    programarAvisoCafe('sorteo');
  }
}

async function reiniciarSorteoAdmin() {
  const confirmado = await mostrarConfirmacion(
    '🔄 Reiniciar Sorteo',
    'Se borrarán las parejas y el avance de regalos, y la sala volverá a Fase 1 (los inscritos se conservan). ¿Continuar?'
  );
  if (!confirmado) return;

  const { data, error } = await db.rpc('gestionar_participante_admin', {
    p_sala_id: salaActual.id,
    p_password: getAdminToken(),
    p_accion: 'REINICIAR_SORTEO'
  });

  if (manejarSesionAdminExpirada(data)) return;
  if (error || data?.error) return mostrarToast(`⚠️ ${data?.error || error.message}`);

  await refrescarPanelAdmin();
  mostrarToast('🔄 Sorteo reiniciado correctamente.');
}

// ==========================================
// 16. FLUJO DE APOYO: INVÍTAME UN CAFÉ (SOLO EN PANEL ADMIN)
// ==========================================
const CONFIG_CAFE = {
  llaveBreB: 'dav_nick@hotmail.com',
  urlPayPal: 'https://www.paypal.me/nikofreelance'
};

const MENSAJES_AVISO_CAFE = {
  afiche: {
    titulo: '🎨 ¡Afiche con QR listo para compartir!',
    msg: 'Si Papelito te ahorró tiempo de diseño hoy, puedes invitarme un café para mantenerlo gratis.'
  },
  sorteo: {
    titulo: '🎲 ¡Sorteo activado y sin bloqueos!',
    msg: 'Tus parejas quedaron listas en segundos. Si te gustó la herramienta, apóyala con un café.'
  },
  presencial: {
    titulo: '🎉 ¡Ronda presencial completada!',
    msg: 'Si Papelito les hizo pasar un buen momento en grupo, puedes invitarme un café.'
  }
};

let avisoCafeTimer = null;
let animacionLottieCafe = null;

function esPanelAdminVisible() {
  const modalAdmin = document.getElementById('modalAdmin');
  const controles = document.getElementById('adminControles');
  const modalPresencial = document.getElementById('modalPresencial');
  const modalCafe = document.getElementById('modalCafe');
  const modalGuia = document.getElementById('modalGuiaAdmin');
  return Boolean(
    modalAdmin && !modalAdmin.classList.contains('oculto') &&
    controles && !controles.classList.contains('oculto') &&
    (!modalPresencial || modalPresencial.classList.contains('oculto')) &&
    (!modalCafe || modalCafe.classList.contains('oculto')) &&
    (!modalGuia || modalGuia.classList.contains('oculto'))
  );
}

function programarAvisoCafe(motivo, retrasoMs = 1500) {
  if (esModoDemo) return;
  const info = MENSAJES_AVISO_CAFE[motivo];
  if (!info) return;

  clearTimeout(avisoCafeTimer);
  avisoCafeTimer = setTimeout(() => {
    if (!esPanelAdminVisible()) return;

    const aviso = document.getElementById('avisoCafe');
    if (!aviso) return;

    document.getElementById('toastAviso')?.classList.add('oculto');
    document.getElementById('avisoCafeTitulo').innerText = info.titulo;
    document.getElementById('avisoCafeMsg').innerText = info.msg;
    aviso.classList.remove('oculto');
  }, retrasoMs);
}

function descartarAvisoCafe() {
  clearTimeout(avisoCafeTimer);
  document.getElementById('avisoCafe')?.classList.add('oculto');
}

function abrirModalCafeDesdeAviso() {
  descartarAvisoCafe();
  abrirModalCafe();
}

async function abrirModalCafe() {
  descartarAvisoCafe();

  const codeBreB = document.getElementById('brebLlaveTexto');
  const linkPaypal = document.getElementById('btnPaypalCafe');
  if (codeBreB) codeBreB.innerText = CONFIG_CAFE.llaveBreB;
  if (linkPaypal) linkPaypal.href = CONFIG_CAFE.urlPayPal;

  const modal = document.getElementById('modalCafe');
  if (!modal) return;
  modal.classList.remove('oculto');

  const lottieBox = document.getElementById('lottieCafe');
  const fallback = document.getElementById('cafeLogoFallback');
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (animacionLottieCafe) {
    try { animacionLottieCafe.destroy(); } catch {}
    animacionLottieCafe = null;
  }

  if (sinMovimiento || typeof lottie === 'undefined' || !lottieBox) {
    lottieBox?.classList.add('oculto');
    fallback?.classList.remove('oculto');
    return;
  }

  try {
    const rutaIso = 'assets/isotipo-animacion.json';
    let jsonData = cacheLottieHeader[rutaIso];
    if (!jsonData) {
      const resp = await fetch(rutaIso);
      if (!resp.ok) throw new Error('Sin JSON');
      jsonData = await resp.json();
      cacheLottieHeader[rutaIso] = jsonData;
    }

    if (modal.classList.contains('oculto')) return;

    lottieBox.innerHTML = '';
    fallback?.classList.add('oculto');
    lottieBox.classList.remove('oculto');

    animacionLottieCafe = lottie.loadAnimation({
      container: lottieBox,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: JSON.parse(JSON.stringify(jsonData))
    });
  } catch {
    lottieBox.classList.add('oculto');
    fallback?.classList.remove('oculto');
  }
}

function cerrarModalCafe() {
  document.getElementById('modalCafe')?.classList.add('oculto');
  if (animacionLottieCafe) {
    try { animacionLottieCafe.destroy(); } catch {}
    animacionLottieCafe = null;
  }
}

async function copiarLlaveBreB() {
  const llave = CONFIG_CAFE.llaveBreB;
  const btn = document.getElementById('btnCopiarBreb');
  const textoOriginal = btn ? btn.innerText : '📋 Copiar llave';

  await copiarTextoPortapapeles(llave);

  if (btn) {
    btn.innerText = '✅ ¡Copiada!';
    setTimeout(() => { btn.innerText = textoOriginal; }, 2200);
  }
  mostrarToast('☕ ¡Llave Bre-B copiada! Gracias por apoyar a Papelito.');
}

// ==========================================
// 17. MINI-GUÍA INTERACTIVA DEL ORGANIZADOR (3 PASOS)
// ==========================================
let pasoGuiaActual = 0;
let guiaSwipeInicializado = false;

function abrirModalGuia() {
  descartarAvisoCafe();

  const pasoInicial = salaActual?.fase === 'CONSULTA' ? 2 : 0;
  irAPasoGuia(pasoInicial);

  document.getElementById('modalGuiaAdmin')?.classList.remove('oculto');
  inicializarSwipeGuia();
}

function cerrarModalGuia() {
  document.getElementById('modalGuiaAdmin')?.classList.add('oculto');
}

function irAPasoGuia(indice) {
  const slides = document.querySelectorAll('#guiaEscenario .guia-slide');
  if (slides.length === 0) return;

  pasoGuiaActual = Math.max(0, Math.min(slides.length - 1, indice));

  slides.forEach((slide, i) => {
    slide.classList.toggle('oculto', i !== pasoGuiaActual);
  });

  document.querySelectorAll('.guia-pill').forEach((pill, i) => {
    pill.classList.toggle('activa', i === pasoGuiaActual);
  });

  const badge = document.getElementById('guiaBadgePaso');
  if (badge) badge.innerText = `Paso ${pasoGuiaActual + 1} de ${slides.length}`;

  const btnAnt = document.getElementById('btnGuiaAnterior');
  const btnSig = document.getElementById('btnGuiaSiguiente');
  if (btnAnt) btnAnt.disabled = pasoGuiaActual === 0;
  if (btnSig) {
    btnSig.innerText = pasoGuiaActual === slides.length - 1 ? '✅ ¡Entendido!' : 'Siguiente →';
  }
}

function moverPasoGuia(delta) {
  const total = document.querySelectorAll('#guiaEscenario .guia-slide').length;
  const siguiente = pasoGuiaActual + delta;
  if (siguiente >= total) {
    cerrarModalGuia();
    return;
  }
  irAPasoGuia(siguiente);
}

function inicializarSwipeGuia() {
  if (guiaSwipeInicializado) return;
  const escenario = document.getElementById('guiaEscenario');
  if (!escenario) return;
  guiaSwipeInicializado = true;

  let inicioX = 0;
  escenario.addEventListener('touchstart', (e) => {
    inicioX = e.changedTouches[0].clientX;
  }, { passive: true });

  escenario.addEventListener('touchend', (e) => {
    const finX = e.changedTouches[0].clientX;
    const diferencia = finX - inicioX;
    if (Math.abs(diferencia) < 42) return;
    if (diferencia < 0 && pasoGuiaActual < 2) {
      irAPasoGuia(pasoGuiaActual + 1);
    } else if (diferencia > 0 && pasoGuiaActual > 0) {
      irAPasoGuia(pasoGuiaActual - 1);
    }
  }, { passive: true });
}
