/* ==========================================================================
   AULA CRÍTICA — Asesorías en Evaluación Docente
   Lógica Interactiva: Precios (4 Servicios), Hub de Ebooks estilo Bajo Deslinde,
   Galería de Fotos con Visor, Reseñas y Contratación Inmediata
   ========================================================================== */

const PRICING_PLANS = [
  {
    id: 'portafolio-sesion',
    category: 'individual',
    modality: '💻 Virtual 1 a 1 (o Presencial según zona)',
    name: 'Asesoría Individual Puntual en Portafolio',
    summary: 'Sesión personalizada de 60 minutos para destrabar un módulo específico, revisar redacción reflexiva o validar coherencia curricular.',
    price: '$32.000',
    unit: 'CLP / sesión individual',
    featured: false,
    slotNote: 'Incluye minuta escrita de mejoras + grabación',
    features: [
      'Revisión diagnóstica previa de tu avance de Portafolio',
      'Trabajo en vivo sobre rúbricas oficiales de Evaluación Docente',
      'Orientación para Módulo 1, Clase Grabada o Trabajo Colaborativo',
      'Modalidad Virtual a todo Chile o Presencial acordada'
    ]
  },
  {
    id: 'portafolio-completo',
    category: 'individual',
    modality: '⭐ Más Solicitado · Virtual y/o Presencial',
    name: 'Programa Integral Portafolio Docente',
    summary: 'Acompañamiento personalizado de principio a fin en Módulos 1, 2 y 3 junto a las dos profesoras especialistas.',
    price: '$145.000',
    unit: 'CLP / programa completo (facilidades de pago)',
    featured: true,
    slotNote: 'Cupos personalizados limitados por temporada',
    features: [
      '4 sesiones individuales 1 a 1 de acompañamiento profundo',
      'Revisión detallada línea por línea de todas las tareas del Portafolio',
      'Preparación de guion y preguntas metacognitivas de Clase Grabada',
      'Acceso a material descargable, plantillas y seguimiento continuo'
    ]
  },
  {
    id: 'taller-grupal',
    category: 'talleres',
    modality: '👥 Grupos Reducidos · Virtual o Presencial',
    name: 'Talleres Grupales Prácticos',
    summary: 'Jornadas colaborativas entre docentes para trabajar módulos del Portafolio, reflexión pedagógica, DUA y evaluación.',
    price: '$19.900',
    unit: 'CLP / participante por taller',
    featured: false,
    slotNote: 'Valores preferenciales para grupos de colegas',
    features: [
      'Taller práctico de 2 horas con ejercicios aplicados a tu nivel',
      'Análisis de ejemplos reales de desempeño Competente y Destacado',
      'Cuadernillo digital editable y pauta de autochequeo',
      'Disponible en formato Online en Vivo o Presencial'
    ]
  },
  {
    id: 'capacitacion-docente',
    category: 'capacitaciones',
    modality: '🎓 Certificable · Virtual y/o Presencial',
    name: 'Capacitaciones Docentes Especializadas',
    summary: 'Ciclos formativos de actualización pedagógica en Decreto 67, Diseño Universal (DUA), pensamiento crítico e instrumentos.',
    price: '$45.000',
    unit: 'CLP / docente (o convenio institucional)',
    featured: false,
    slotNote: 'Incluye constancia de participación y dossier técnico',
    features: [
      'Módulos teórico-prácticos diseñados por profesoras de aula',
      'Construcción de rúbricas, planificaciones e instrumentos reales',
      'Ejecución Virtual sincrónica o Presencial en tu comuna',
      'Material bibliográfico y plantillas listas para implementar'
    ]
  },
  {
    id: 'asesoria-establecimientos',
    category: 'establecimientos',
    modality: '🏫 Colegios, Liceos, Jardines y SLEP / DAEM',
    name: 'Asesorías a Establecimientos Educacionales',
    summary: 'Programa institucional a medida junto a Equipos Directivos y UTP para acompañar a toda la cohorte docente evaluada.',
    price: 'Cotización',
    unit: 'Plan institucional Virtual, Presencial o Mixto',
    featured: true,
    slotNote: 'Propuesta técnica y económica en menos de 24 hrs',
    features: [
      'Diagnóstico inicial de necesidades del equipo docente y UTP',
      'Jornadas presenciales en el establecimiento y/o clínicas online',
      'Acompañamiento en Trabajo Colaborativo (Módulo 3) institucional',
      'Informe de avance ejecutivo para Dirección y Jefatura UTP'
    ]
  }
];

/* ==========================================================================
   BASE DE DATOS DEL HUB DE EBOOKS DE REGALO (ESTILO BAJO DESLINDE)
   ========================================================================== */
const EBOOK_CATEGORIES = [
  {
    slug: 'portafolio',
    icon: '📘',
    title: 'Portafolio Individual',
    docIds: ['01', '02']
  },
  {
    slug: 'talleres',
    icon: '👥',
    title: 'Talleres Grupales',
    docIds: ['03', '05']
  },
  {
    slug: 'capacitaciones',
    icon: '🎓',
    title: 'Capacitaciones',
    docIds: ['04', '05']
  },
  {
    slug: 'establecimientos',
    icon: '🏫',
    title: 'Asesorías a Establecimientos',
    docIds: ['06', '03']
  }
];

const EBOOK_DOCS = {
  '01': {
    id: '01',
    docNum: '01',
    shortLabel: 'Portafolio Nivel Destacado',
    situation: 'Quiero lograr Competente o Destacado en mi Portafolio Docente',
    badge: 'EBOOK GRATUITO · PORTAFOLIO DOCENTE',
    title: 'Ruta Práctica al Nivel Destacado en tu Portafolio Docente',
    subtitle: 'Guía paso a paso para articular Planificación, Evaluación y Reflexión Pedagógica sin agobio.',
    pdfUrl: 'assets/docs/01_Ebook_Portafolio_Docente_Nivel_Destacado.pdf',
    pdfFilename: '01_Ebook_Portafolio_Docente_Nivel_Destacado.pdf',
    keyword: 'PORTAFOLIO',
    alert: 'El error más frecuente en Evaluación Docente no es la actividad diseñada, sino describir lo que ocurrió en la sala en lugar de analizar pedagógicamente por qué impactó (o no) en el aprendizaje.',
    checkpoints: [
      { title: 'Coherencia Curricular', description: 'Alinea cada objetivo específico con el OA basal y la experiencia central de aprendizaje.' },
      { title: 'Uso Pedagógico del Error', description: 'Evidencia cómo retroalimentaste para que el estudiante descubra cómo mejorar.' },
      { title: 'Análisis con Evidencias', description: 'Sustenta tus reflexiones en respuestas y desempeños concretos de tu curso.' },
      { title: 'Decisiones de Mejora', description: 'Proyecta ajustes metodológicos pertinentes a la diversidad real de tu aula.' }
    ],
    ctaQuestion: '¿Quieres que revisemos tu avance de Portafolio en una asesoría individual?'
  },
  '02': {
    id: '02',
    docNum: '02',
    shortLabel: 'Clase Grabada 40 Min',
    situation: 'Debo preparar mi Clase Grabada y preguntas metacognitivas',
    badge: 'EBOOK GRATUITO · MÓDULO 2 CLASE GRABADA',
    title: 'Guía Maestra para tu Clase Grabada: Interacción y Metacognición',
    subtitle: 'Estructura minuto a minuto para demostrar desafío cognitivo, inclusión y cierre pedagógico efectivo.',
    pdfUrl: 'assets/docs/02_Ebook_Clase_Grabada_40_Minutos_Exitosos.pdf',
    pdfFilename: '02_Ebook_Clase_Grabada_40_Minutos_Exitosos.pdf',
    keyword: 'CLASE GRABADA',
    alert: 'Un cierre efectivo nunca es un resumen dictado por el profesor: deben ser los propios estudiantes quienes verbalicen qué aprendieron, cómo lo lograron y qué dificultades superaron.',
    checkpoints: [
      { title: 'Inicio Problematizador', description: 'Activa conocimientos previos con un desafío breve en los primeros 7 minutos.' },
      { title: 'Alta Demanda Cognitiva', description: 'Formula preguntas abiertas de argumentación y transferencia con contrapreguntas.' },
      { title: 'Monitoreo y Andamiaje', description: 'Acompaña a los grupos entregando pistas sin resolver la tarea por ellos.' },
      { title: 'Cierre Protegido (8 min)', description: 'Asegura tiempo real de metacognición y verificación del objetivo al finalizar.' }
    ],
    ctaQuestion: '¿Te gustaría ensayar el guion de tu Clase Grabada con nosotras?'
  },
  '03': {
    id: '03',
    docNum: '03',
    shortLabel: 'Trabajo Colaborativo Mód. 3',
    situation: 'Necesito estructurar y redactar el Módulo 3 de Trabajo Colaborativo',
    badge: 'EBOOK GRATUITO · MÓDULO 3 COLABORATIVO',
    title: 'Módulo 3 sin Secretos: Cómo Narrar un Trabajo Colaborativo Sólido',
    subtitle: 'Claves para distinguir coordinación administrativa de diálogo pedagógico auténtico entre colegas.',
    pdfUrl: 'assets/docs/03_Ebook_Trabajo_Colaborativo_Modulo_3.pdf',
    pdfFilename: '03_Ebook_Trabajo_Colaborativo_Modulo_3.pdf',
    keyword: 'MÓDULO 3',
    alert: 'Repartirse materiales o actos escolares no puntúa como trabajo colaborativo: la rúbrica exige evidenciar reflexión conjunta sobre una necesidad de aprendizaje de los estudiantes.',
    checkpoints: [
      { title: 'Problema de Aprendizaje', description: 'Parte siempre desde una brecha o desafío pedagógico real del estudiantado.' },
      { title: 'Diálogo entre Pares', description: 'Explicita qué perspectivas aportaron los colegas y cómo enriquecieron la decisión.' },
      { title: 'Seguimiento en Aula', description: 'Muestra cómo evaluaron en conjunto el impacto de lo implementado.' },
      { title: 'Aprendizaje Profesional', description: 'Reflexiona sobre qué transformó esta experiencia en tu propia práctica docente.' }
    ],
    ctaQuestion: '¿Quieres trabajar el Módulo 3 en un taller grupal o asesoría?'
  },
  '04': {
    id: '04',
    docNum: '04',
    shortLabel: 'Decreto 67 y Rúbricas',
    situation: 'Quiero mejorar mis rúbricas e instrumentos de Evaluación Formativa',
    badge: 'EBOOK GRATUITO · CAPACITACIÓN DECRETO 67',
    title: 'Evaluación Formativa y Rúbricas Auténticas bajo el Decreto 67',
    subtitle: 'Criterios prácticos para construir instrumentos claros, justos y orientados a la toma de decisiones.',
    pdfUrl: 'assets/docs/04_Ebook_Evaluacion_Formativa_Decreto_67.pdf',
    pdfFilename: '04_Ebook_Evaluacion_Formativa_Decreto_67.pdf',
    keyword: 'DECRETO 67',
    alert: 'Una rúbrica pedagógica no cuenta cantidad de errores («tiene 2 errores»): describe cualitativamente la progresión de calidad en el desempeño del estudiante.',
    checkpoints: [
      { title: 'Criterios Transparentes', description: 'Socializa y modela los indicadores antes de iniciar la actividad evaluativa.' },
      { title: 'Descriptores Graduales', description: 'Redacta niveles claros centrados en lo que el estudiante logra evidenciar.' },
      { title: 'Feedback Descriptivo', description: 'Retroalimenta durante el proceso con preguntas que movilicen la mejora.' },
      { title: 'Decisiones con Datos', description: 'Usa los resultados para ajustar la enseñanza en la clase siguiente.' }
    ],
    ctaQuestion: '¿Buscas una capacitación práctica en Evaluación y Decreto 67?'
  },
  '05': {
    id: '05',
    docNum: '05',
    shortLabel: 'Planificación DUA',
    situation: 'Busco aplicar estrategias DUA e inclusión real en mis clases',
    badge: 'EBOOK GRATUITO · TALLERES & DUA',
    title: 'Planificación Diversificada y Estrategias DUA Aplicadas al Aula',
    subtitle: 'Cómo diseñar clases con múltiples formas de implicación, representación y expresión sin sobrecargarte.',
    pdfUrl: 'assets/docs/05_Ebook_Planificacion_Diversificada_DUA.pdf',
    pdfFilename: '05_Ebook_Planificacion_Diversificada_DUA.pdf',
    keyword: 'DUA',
    alert: 'Implementar DUA no es redactar 35 planificaciones individuales distintas, sino anticipar barreras y ofrecer opciones flexibles para todo el curso desde el diseño inicial.',
    checkpoints: [
      { title: 'Lectura de Barreras', description: 'Detecta barreras del formato o instrucción antes de rotular al estudiante.' },
      { title: 'Múltiples Representaciones', description: 'Combina apoyos visuales, modelaje concreto y organizadores gráficos.' },
      { title: 'Opciones de Expresión', description: 'Permite evidenciar el mismo OA por vía oral, escrita, visual o práctica.' },
      { title: 'Co-enseñanza Efectiva', description: 'Articula roles activos entre docente de aula y equipo PIE en toda la clase.' }
    ],
    ctaQuestion: '¿Te interesa un taller grupal o capacitación en planificación DUA?'
  },
  '06': {
    id: '06',
    docNum: '06',
    shortLabel: 'Guía Colegios y UTP',
    situation: 'Soy Director/a o Jefe/a UTP y quiero apoyar a mis docentes evaluados',
    badge: 'EBOOK GRATUITO · ESTABLECIMIENTOS & UTP',
    title: 'Guía para Establecimientos y UTP: Plan Anual en Evaluación Docente',
    subtitle: 'Hoja de ruta institucional para acompañar a tu equipo docente, reducir el agobio y elevar tramos.',
    pdfUrl: 'assets/docs/06_Ebook_Equipos_Directivos_UTP_Evaluacion_Docente.pdf',
    pdfFilename: '06_Ebook_Equipos_Directivos_UTP_Evaluacion_Docente.pdf',
    keyword: 'ESTABLECIMIENTOS',
    alert: 'Cuando el establecimiento acompaña formativamente desde el primer semestre —y no solo en las semanas previas al cierre—, disminuye el estrés docente y suben significativamente los resultados.',
    checkpoints: [
      { title: 'Diagnóstico de Cohorte', description: 'Identifica temprano quiénes se evalúan, niveles y nudos críticos prioritarios.' },
      { title: 'Tiempo Colaborativo Real', description: 'Protege espacios de diálogo pedagógico que fortalezcan el Módulo 3.' },
      { title: 'Observación Formativa', description: 'Acompaña el aula con pautas amigables orientadas a la reflexión, no al control.' },
      { title: 'Asesoría Especializada', description: 'Complementa el trabajo UTP con talleres presenciales o virtuales de Aula Crítica.' }
    ],
    ctaQuestion: '¿Coordinamos una reunión diagnóstica para tu establecimiento?'
  }
};

const PHOTOS_GALLERY = [
  {
    src: 'assets/images/foto-taller-presencial.jpg',
    tag: 'Presencial · Establecimientos',
    category: 'presencial',
    title: 'Taller presencial de Evaluación Docente y Trabajo Colaborativo junto a equipo docente'
  },
  {
    src: 'assets/images/hero-asesoras.jpg',
    tag: 'Equipo Fundador',
    category: 'virtual',
    title: 'Nuestras dos profesoras fundadoras preparando sesiones de acompañamiento personalizado'
  },
  {
    src: 'assets/images/logro-videollamada.jpg',
    tag: 'Modalidad Virtual · Todo Chile',
    category: 'virtual',
    title: 'Taller grupal en vivo conectando a docentes de distintas regiones del país'
  },
  {
    src: 'assets/images/logro-docente-feliz.jpg',
    tag: 'Logros Portafolio',
    category: 'logros',
    title: 'Docentes acompañados celebrando resultados destacados en su Evaluación Docente'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  const waFloatBtn = document.querySelector('.wa-float');
  const footerBottomBar = document.getElementById('footerBottomBar');

  function syncScrollUI() {
    header.classList.toggle('scrolled', window.scrollY > 16);
    if (waFloatBtn && footerBottomBar) {
      const rect = footerBottomBar.getBoundingClientRect();
      const visibleFooterBar = window.innerHeight - rect.top;
      if (visibleFooterBar > 0) {
        waFloatBtn.style.bottom = `${Math.max(22, Math.round(visibleFooterBar + 14))}px`;
      } else {
        waFloatBtn.style.bottom = '22px';
      }
    }
  }

  window.addEventListener('scroll', syncScrollUI, { passive: true });
  window.addEventListener('resize', syncScrollUI);
  syncScrollUI();

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     1. SECCIÓN PRECIOS (4 SERVICIOS OFICIALES)
     ======================================================================== */
  const plansContainer = document.getElementById('plansContainer');
  const filterButtons = document.querySelectorAll('[data-price-filter]');

  function renderPlans(filter = 'todos') {
    if (!plansContainer) return;
    let items = PRICING_PLANS;
    if (filter === 'principales') {
      items = [PRICING_PLANS[1], PRICING_PLANS[2], PRICING_PLANS[4]];
    } else if (filter !== 'todos') {
      items = PRICING_PLANS.filter(p => p.category === filter);
    }

    plansContainer.innerHTML = items.map(plan => `
      <article class="plan-card ${plan.featured ? 'featured' : ''}">
        ${plan.featured ? '<span class="plan-ribbon">Destacado</span>' : ''}
        <span class="plan-modality">${plan.modality}</span>
        <h3 class="plan-name">${plan.name}</h3>
        <p class="plan-summary">${plan.summary}</p>
        <div class="plan-price-box">
          <span class="plan-price">${plan.price}</span>
          <span class="plan-unit">${plan.unit}</span>
        </div>
        <ul class="plan-features">
          ${plan.features.map(f => `<li><span class="check">✓</span><span>${f}</span></li>`).join('')}
        </ul>
        <button type="button" class="btn ${plan.featured ? 'btn-primary' : 'btn-dark'} open-booking-btn" data-plan="${plan.name} (${plan.price})">
          Contratar Ahora
        </button>
        <p class="plan-slot-note">${plan.slotNote}</p>
      </article>
    `).join('');

    plansContainer.querySelectorAll('.open-booking-btn').forEach(btn => {
      btn.addEventListener('click', () => openBookingModal(btn.dataset.plan));
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPlans(btn.dataset.priceFilter);
    });
  });

  renderPlans('principales');

  /* ========================================================================
     2. CENTRO INTERACTIVO DE EBOOKS DE REGALO (ESTILO BAJO DESLINDE)
     ======================================================================== */
  let activeEbookCat = 'portafolio';
  let activeEbookId = '01';

  const catTabsEl = document.getElementById('ebookCatTabs');
  const docChipsEl = document.getElementById('ebookDocChips');
  const ebookLeftEl = document.getElementById('ebookLeftDetail');
  const ebookCoverHeaderEl = document.getElementById('ebookCoverHeader');
  const ebookFormEl = document.getElementById('ebookLeadForm');
  const ebookSuccessEl = document.getElementById('ebookSuccessState');

  function renderEbookHub() {
    if (!catTabsEl || !docChipsEl || !ebookLeftEl) return;
    const cat = EBOOK_CATEGORIES.find(c => c.slug === activeEbookCat) || EBOOK_CATEGORIES[0];
    if (!cat.docIds.includes(activeEbookId)) {
      activeEbookId = cat.docIds[0];
    }
    const doc = EBOOK_DOCS[activeEbookId];

    // Render Category Pills
    catTabsEl.innerHTML = EBOOK_CATEGORIES.map(c => `
      <button type="button" class="ebook-cat-btn ${c.slug === activeEbookCat ? 'active' : ''}" data-ecat="${c.slug}">
        <span>${c.icon}</span>
        <span>${c.title}</span>
      </button>
    `).join('');

    catTabsEl.querySelectorAll('[data-ecat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEbookCat = btn.dataset.ecat;
        const found = EBOOK_CATEGORIES.find(x => x.slug === activeEbookCat);
        if (found) activeEbookId = found.docIds[0];
        resetEbookFormView();
        renderEbookHub();
      });
    });

    // Render Sub-chips
    docChipsEl.innerHTML = cat.docIds.map(id => {
      const d = EBOOK_DOCS[id];
      return `
        <button type="button" class="ebook-doc-chip ${id === activeEbookId ? 'active' : ''}" data-edoc="${id}">
          <span class="chip-num">${d.docNum}.</span>
          <span>${d.situation}</span>
        </button>
      `;
    }).join('');

    docChipsEl.querySelectorAll('[data-edoc]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEbookId = btn.dataset.edoc;
        resetEbookFormView();
        renderEbookHub();
      });
    });

    const waText = encodeURIComponent(
      `Hola Aula Crítica, me interesa el Ebook N° ${doc.docNum} "${doc.shortLabel}" y quisiera consultar por asesoría (Palabra clave: ${doc.keyword}).`
    );

    // Render Left Column
    ebookLeftEl.innerHTML = `
      <div class="ebook-badge-row">
        <span class="ebook-pill">${doc.badge}</span>
        <span class="ebook-authority-tag">Aula Crítica · Asesorías en Evaluación Docente</span>
      </div>

      <h3 class="ebook-main-title">${doc.title}</h3>
      <p class="ebook-main-sub">${doc.subtitle}</p>

      <div class="ebook-alert-box">
        <h4>⚠️ Clave Pedagógica antes de avanzar</h4>
        <p>${doc.alert}</p>
      </div>

      <div class="ebook-checkpoints-title">4 Puntos Clave que encontrarás en este Ebook:</div>
      <div class="ebook-checkpoints-grid">
        ${doc.checkpoints.map((cp, idx) => `
          <div class="ebook-cp-card">
            <div class="ebook-cp-head">
              <span class="ebook-cp-num">${idx + 1}</span>
              <h5>${cp.title}</h5>
            </div>
            <p>${cp.description}</p>
          </div>
        `).join('')}
      </div>

      <div class="ebook-seal">
        <div class="ebook-seal-badge">AC</div>
        <div style="font-size:0.8rem;">
          <strong style="display:block; color:var(--white);">Material elaborado por Aula Crítica · Dos Profesoras Especialistas</strong>
          <span style="color:rgba(254,254,254,0.72);">Atención Virtual en todo Chile y/o Presencial en establecimientos</span>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.85rem;">
        <strong style="font-size:0.9rem; color:var(--white);">${doc.ctaQuestion}</strong>
        <a href="https://wa.me/56900000000?text=${waText}" target="_blank" rel="noreferrer" class="btn btn-campus btn-sm" style="background:var(--leaf); color:var(--white); border-color:transparent;">
          💬 Consultar este tema por WhatsApp
        </a>
      </div>
    `;

    // Render Right Cover Header
    if (ebookCoverHeaderEl) {
      ebookCoverHeaderEl.innerHTML = `
        <div class="ebook-mini-cover">
          <span class="cov-top">Aula Crítica</span>
          <strong class="cov-num">N° ${doc.docNum}</strong>
        </div>
        <div>
          <span style="font-size:0.7rem; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:var(--gold);">
            🎁 Ebook Gratuito de Regalo
          </span>
          <h4 style="font-family:var(--font-heading); font-size:0.95rem; color:var(--white); line-height:1.3; margin-top:2px;">
            ${doc.title}
          </h4>
          <p style="font-size:0.76rem; color:rgba(254,254,254,0.65); margin-top:3px;">
            Descarga inmediata · Formato PDF oficial
          </p>
        </div>
      `;
    }
  }

  function resetEbookFormView() {
    if (!ebookFormEl || !ebookSuccessEl) return;
    ebookFormEl.style.display = 'block';
    ebookSuccessEl.style.display = 'none';
  }

  if (ebookFormEl) {
    ebookFormEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const doc = EBOOK_DOCS[activeEbookId];
      const nombre = document.getElementById('ebNombre').value.trim();
      const email = document.getElementById('ebEmail').value.trim();
      const code = document.getElementById('ebCode').value;
      const fono = document.getElementById('ebFono').value.trim();
      const modalidad = document.getElementById('ebModalidad').value;
      const quiereAsesoria = document.getElementById('ebQuiereAsesoria').checked;

      if (!nombre || !email.includes('@') || fono.replace(/\D/g, '').length < 7) {
        showToast('Por favor verifica tu nombre, correo y número de teléfono.');
        return;
      }

      // 1. Trigger immediate real PDF download
      const a = document.createElement('a');
      a.href = doc.pdfUrl;
      a.download = doc.pdfFilename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      // 2. Show Bajo-Deslinde-style success panel
      const waDirect = encodeURIComponent(
        `Hola Aula Crítica, soy ${nombre} (${code} ${fono}). Acabo de descargar el Ebook "${doc.shortLabel}" y me interesa orientación en modalidad ${modalidad}.`
      );

      ebookFormEl.style.display = 'none';
      ebookSuccessEl.style.display = 'block';
      ebookSuccessEl.innerHTML = `
        <div style="text-align:center; padding:1rem 0.4rem;">
          <div style="width:54px; height:54px; border-radius:50%; background:rgba(80,125,102,0.28); color:#7CE0A8; display:grid; place-items:center; font-size:1.6rem; margin:0 auto 0.85rem;">✓</div>
          <h4 style="font-family:var(--font-heading); font-size:1.15rem; color:var(--white); margin-bottom:0.45rem;">
            ¡Tu Ebook gratuito ya se está descargando!
          </h4>
          <p style="font-size:0.83rem; color:rgba(254,254,254,0.78); margin-bottom:1rem;">
            Muchas gracias <strong>${nombre.replace(/</g, '&lt;')}</strong>. Tu guía <strong>«${doc.shortLabel}»</strong> está lista en PDF.
          </p>
          ${quiereAsesoria ? `
            <div style="background:rgba(80,125,102,0.2); border:1px solid rgba(80,125,102,0.45); border-radius:12px; padding:0.75rem; font-size:0.79rem; color:#D5F5E3; margin-bottom:1rem; text-align:left;">
              <strong>✓ Solicitud de orientación registrada:</strong> Nuestras profesoras revisarán tus datos (${modalidad}) para contactarte a ${email.replace(/</g, '&lt;')}.
            </div>
          ` : ''}
          <div style="display:flex; flex-direction:column; gap:0.6rem;">
            <a href="${doc.pdfUrl}" download="${doc.pdfFilename}" class="ebook-download-btn" style="display:inline-flex; align-items:center; justify-content:center; gap:0.45rem;">
              📥 Descargar PDF nuevamente
            </a>
            <a href="https://wa.me/56900000000?text=${waDirect}" target="_blank" rel="noreferrer" class="btn btn-campus" style="width:100%; background:var(--leaf); color:var(--white); border-color:transparent;">
              💬 Hablar ahora con las Profesoras por WhatsApp
            </a>
            <button type="button" id="ebAnotherBtn" style="background:none; border:none; color:rgba(254,254,254,0.68); text-decoration:underline; font-size:0.78rem; margin-top:0.4rem; cursor:pointer;">
              Explorar o descargar otro Ebook de regalo
            </button>
          </div>
        </div>
      `;

      document.getElementById('ebAnotherBtn')?.addEventListener('click', resetEbookFormView);
      showToast(`Descargando "${doc.pdfFilename}"...`);
    });
  }

  renderEbookHub();

  /* ========================================================================
     3. GALERÍA DE FOTOS DEDICADA (#fotos) + VISOR LIGHTBOX
     ======================================================================== */
  const photosGridEl = document.getElementById('photosGalleryGrid');
  const photoFilterBtns = document.querySelectorAll('[data-photo-filter]');
  const photoLightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function renderPhotos(filter = 'todas') {
    if (!photosGridEl) return;
    const list = filter === 'todas' ? PHOTOS_GALLERY : PHOTOS_GALLERY.filter(p => p.category === filter);
    photosGridEl.innerHTML = list.map((p, idx) => `
      <figure class="photo-card" data-photo-idx="${idx}" tabindex="0" role="button" aria-label="Ampliar foto: ${p.title}">
        <img src="${p.src}" alt="${p.title}" />
        <figcaption class="photo-caption">
          <span>${p.tag}</span>
          <strong>${p.title}</strong>
        </figcaption>
      </figure>
    `).join('');

    photosGridEl.querySelectorAll('.photo-card').forEach((card, i) => {
      card.addEventListener('click', () => {
        const item = list[i];
        if (photoLightbox && lightboxImg && lightboxCaption) {
          lightboxImg.src = item.src;
          lightboxImg.alt = item.title;
          lightboxCaption.textContent = `${item.tag} — ${item.title}`;
          photoLightbox.classList.add('open');
        }
      });
    });
  }

  photoFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      photoFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPhotos(btn.dataset.photoFilter);
    });
  });

  renderPhotos('todas');

  /* ========================================================================
     4. CAMPUS INTERACTIVO, MODALES DE CONTRATACIÓN Y RESEÑAS
     ======================================================================== */
  const campusTabs = document.querySelectorAll('.campus-tab');
  const campusPanels = document.querySelectorAll('.campus-panel');
  const roleBtns = document.querySelectorAll('.role-btn');
  const studentView = document.getElementById('campusStudentView');
  const teacherAdminView = document.getElementById('campusAdminView');

  campusTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      campusTabs.forEach(t => t.classList.remove('active'));
      campusPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.panel)?.classList.add('active');
    });
  });

  roleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      roleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.role === 'admin') {
        studentView.style.display = 'none';
        teacherAdminView.style.display = 'block';
      } else {
        studentView.style.display = 'grid';
        teacherAdminView.style.display = 'none';
      }
    });
  });

  const bookingModal = document.getElementById('bookingModal');
  const bookingPlanSelect = document.getElementById('bookingPlan');
  const bookingForm = document.getElementById('bookingForm');
  const directHireForm = document.getElementById('directHireForm');
  const reviewModal = document.getElementById('reviewModal');
  const reviewForm = document.getElementById('reviewForm');
  const reviewsWall = document.getElementById('reviewsWall');

  window.openBookingModal = function(preselectedPlan) {
    if (!bookingModal) return;
    if (preselectedPlan && bookingPlanSelect) {
      for (const opt of bookingPlanSelect.options) {
        if (opt.value === preselectedPlan || preselectedPlan.toLowerCase().includes(opt.text.split('—')[0].trim().toLowerCase())) {
          bookingPlanSelect.value = opt.value;
          break;
        }
      }
    }
    bookingModal.classList.add('open');
  };

  document.querySelectorAll('[data-open-booking]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal(el.dataset.openBooking || '');
    });
  });

  document.querySelectorAll('[data-open-review]').forEach(el => {
    el.addEventListener('click', () => reviewModal.classList.add('open'));
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      bookingModal?.classList.remove('open');
      reviewModal?.classList.remove('open');
      photoLightbox?.classList.remove('open');
    });
  });

  [bookingModal, reviewModal, photoLightbox].forEach(modal => {
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const docente = document.getElementById('bookingName').value.trim();
      const plan = document.getElementById('bookingPlan').value;
      const mod = document.getElementById('bookingModality').value;
      bookingModal.classList.remove('open');
      showToast(`¡Listo, ${docente}! Solicitud registrada para "${plan}" en modalidad ${mod}.`);
      bookingForm.reset();
    });
  }

  if (directHireForm) {
    directHireForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = document.getElementById('dhNombre').value.trim();
      const servicio = document.getElementById('dhServicio').value;
      const modalidad = document.getElementById('dhModalidad').value;
      showToast(`¡Gracias ${nombre}! Recibimos tu solicitud de "${servicio}" (${modalidad}). Te contactaremos a la brevedad.`);
      directHireForm.reset();
    });
  }

  if (reviewForm && reviewsWall) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('revName').value.trim();
      const role = document.getElementById('revRole').value.trim();
      const region = document.getElementById('revRegion').value.trim();
      const badge = document.getElementById('revGoal').value;
      const text = document.getElementById('revText').value.trim();

      const card = document.createElement('article');
      card.className = 'review-card';
      card.innerHTML = `
        <div>
          <div class="stars" aria-label="5 de 5 estrellas">★★★★★</div>
          <p class="review-quote" style="margin-top:0.65rem;">“${text.replace(/</g, '&lt;')}”</p>
        </div>
        <div class="review-author">
          <div class="author-meta">
            <strong>${name.replace(/</g, '&lt;')}</strong>
            <span>${role.replace(/</g, '&lt;')} · ${region.replace(/</g, '&lt;')}</span>
          </div>
          <span class="tramo-badge">${badge}</span>
        </div>
      `;
      reviewsWall.prepend(card);
      reviewModal.classList.remove('open');
      reviewForm.reset();
      showToast('¡Muchas gracias! Tu testimonio ya fue publicado en Aula Crítica.');
    });
  }

  document.querySelectorAll('[data-toast]').forEach(btn => {
    btn.addEventListener('click', () => showToast(btn.dataset.toast));
  });
});

function showToast(message) {
  const toast = document.getElementById('appToast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 4400);
}
