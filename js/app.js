/* ==========================================================================
   AULA CRÍTICA — Asesorías en Evaluación Docente
   Datos Oficiales: Paulina Ogalde Olivares & Karla Ramos Reyes
   Contactos Reales: contacto@aulacritica.cl | info@aulacritica.cl | +56 9 3767 3340 | +56 9 7964 5688
   ========================================================================== */

const OFFICIAL_WA_PHONE = '56937673340';

const PRICING_PLANS = [
  {
    id: 'modulo-1-mbe',
    category: 'talleres',
    modality: '👥 Mínimo 8 docentes · Virtual y/o Presencial',
    name: 'Módulo 1: Análisis del Marco para la Buena Enseñanza',
    summary: 'Módulo formativo práctico enfocado en estándares del MBE vigentes y su aplicación directa en las evidencias de Evaluación Docente.',
    price: '$25.000',
    unit: 'CLP por persona (mín. 8 participantes)',
    featured: false,
    slotNote: 'Incluye materiales digitales, físicos y certificado',
    features: [
      'Guía teórica actualizada al Marco para la Buena Enseñanza (MBE)',
      'Actividades prácticas aplicadas al contexto del establecimiento',
      'Asesoría personalizada por docentes en Tramo Experto I',
      'Certificado oficial de participación incluido'
    ]
  },
  {
    id: 'modulo-2-portafolio',
    category: 'talleres',
    modality: '⭐ Más Solicitado · Mínimo 8 docentes',
    name: 'Módulo 2: Portafolio Docente (Dimensiones y Construcción)',
    summary: 'Recorrido práctico por las dimensiones, ejemplos reales y construcción sólida de Planificación, Evaluación, Clase Grabada y Trabajo Colaborativo.',
    price: '$25.000',
    unit: 'CLP por persona (mín. 8 participantes)',
    featured: true,
    slotNote: 'Relatoras en ejercicio activo · Tramo Experto I y RMM',
    features: [
      'Análisis de estructura exigida y errores frecuentes en portafolios reales',
      'Trabajo práctico de congruencia entre OA, actividades e instrumentos',
      'Material digital y físico entregado a cada docente asistente',
      'Certificado de participación · Pago vía transferencia o cheque al día'
    ]
  },
  {
    id: 'modulo-3-entrevista',
    category: 'talleres',
    modality: '👥 Mínimo 8 docentes · Virtual y/o Presencial',
    name: 'Módulo 3: Preparación para Entrevista y Autoevaluación',
    summary: 'Preparación estratégica para enfrentar la entrevista del evaluador par, autoevaluación y reflexión profesional docente.',
    price: '$25.000',
    unit: 'CLP por persona (mín. 8 participantes)',
    featured: false,
    slotNote: 'Fechas y horarios coordinados según conveniencia',
    features: [
      'Guía teórica y pautas prácticas de reflexión argumentada',
      'Simulación y orientación personalizada de respuestas pedagógicas',
      'Materiales de apoyo y certificado de participación',
      'Ejecución presencial en el establecimiento o virtual sincrónica'
    ]
  },
  {
    id: 'programa-establecimientos',
    category: 'establecimientos',
    modality: '🏫 Colegios, Escuelas, Liceos y SLEP / DAEM',
    name: 'Programa Institucional Completo (3 Módulos + 3 Talleres)',
    summary: 'Ejecución integral de los 3 módulos formativos y talleres prácticos (2 hrs cronológicas c/u) para la cohorte docente de tu institución.',
    price: '$75.000',
    unit: 'CLP por docente (3 módulos · mín. 8 personas)',
    featured: true,
    slotNote: 'Cotización formal válida por 15 días hábiles',
    features: [
      'Cobertura completa: MBE + Portafolio (Módulos 1, 2 y 3) + Entrevista',
      'Talleres de 2 horas cronológicas con plenario y retroalimentación',
      'Material físico y digital individual + certificados para cada profesor',
      'Horarios flexibles acordados junto a Dirección y Jefatura UTP'
    ]
  },
  {
    id: 'portafolio-individual',
    category: 'individual',
    modality: '💻 Virtual 1 a 1 (Todo Chile) y/o Presencial',
    name: 'Asesorías Individuales en Portafolio Docente',
    summary: 'Acompañamiento personalizado paso a paso junto a Paulina Ogalde y Karla Ramos en Planificación, Clase Grabada y Trabajo Colaborativo.',
    price: 'A medida',
    unit: 'Consulta valor por sesión o acompañamiento completo',
    featured: false,
    slotNote: 'Atención directa por profesoras Experto I en ejercicio',
    features: [
      'Revisión detallada de cada tarea según estándares del MBE',
      'Estrategias prácticas, recomendaciones y ejemplos concretos',
      'Orientación en redacción reflexiva, rúbricas y microclase grabada',
      'Seguimiento cercano, riguroso y humano durante tu proceso'
    ]
  },
  {
    id: 'capacitaciones-areas',
    category: 'capacitaciones',
    modality: '🎓 Perfeccionamiento · Virtual y/o Presencial',
    name: 'Capacitaciones e Innovación Pedagógica',
    summary: 'Talleres y cursos especializados para comunidades educativas impartidos por docentes investigadoras y especialistas.',
    price: 'Cotización',
    unit: 'Programas adaptados a tu comunidad escolar',
    featured: false,
    slotNote: 'Incluye material pedagógico y certificación',
    features: [
      'Tecnología, Educación Digital e Inclusión en el aula',
      'Fomento Lector, Historia, Geografía y Formación Ciudadana',
      'Educación Patrimonial, Museología Escolar y Educación Medioambiental',
      'Metodología práctica diseñada por docentes de aula en ejercicio'
    ]
  }
];

/* ==========================================================================
   CENTRO DE EBOOKS DE REGALO (ESTILO BAJO DESLINDE)
   ========================================================================== */
const EBOOK_CATEGORIES = [
  { slug: 'portafolio', icon: '📘', title: 'Portafolio Individual', docIds: ['01', '02'] },
  { slug: 'talleres', icon: '👥', title: 'Talleres Grupales', docIds: ['03', '05'] },
  { slug: 'capacitaciones', icon: '🎓', title: 'Capacitaciones', docIds: ['04', '05'] },
  { slug: 'establecimientos', icon: '🏫', title: 'Asesorías a Establecimientos', docIds: ['06', '03'] }
];

const EBOOK_DOCS = {
  '01': {
    id: '01',
    docNum: '01',
    shortLabel: 'Portafolio Nivel Destacado',
    situation: 'Quiero desarrollar un Portafolio sólido alineado al MBE',
    badge: 'EBOOK GRATUITO · MÓDULO 1 PORTAFOLIO',
    title: 'Ruta Práctica al Nivel Destacado en tu Portafolio Docente',
    subtitle: 'Claves para articular Planificación, Instrumentos Evaluativos y Reflexión según el Marco para la Buena Enseñanza.',
    pdfUrl: 'assets/docs/01_Ebook_Portafolio_Docente_Nivel_Destacado.pdf',
    pdfFilename: '01_Ebook_Portafolio_Docente_Nivel_Destacado.pdf',
    keyword: 'PORTAFOLIO',
    alert: 'Uno de los errores más frecuentes detectados en portafolios reales es la falta de congruencia directa entre el OA seleccionado, las actividades propuestas y los criterios de logro de la rúbrica.',
    checkpoints: [
      { title: 'Congruencia OA–Evaluación', description: 'Alinea objetivos específicos, habilidades evaluables e indicadores de logro.' },
      { title: 'Rúbricas y Observación', description: 'Construye instrumentos claros que evidencien progresión de aprendizaje.' },
      { title: 'Análisis con Evidencias', description: 'Sustenta tus conclusiones en desempeños reales observados en tu curso.' },
      { title: 'Estándares del MBE', description: 'Conecta cada decisión pedagógica con el Marco para la Buena Enseñanza.' }
    ],
    ctaQuestion: '¿Quieres revisar tu Portafolio con Paulina Ogalde y Karla Ramos?'
  },
  '02': {
    id: '02',
    docNum: '02',
    shortLabel: 'Clase Grabada Efectiva',
    situation: 'Debo planificar, grabar y reflexionar mi Clase Grabada',
    badge: 'EBOOK GRATUITO · TALLER CLASE GRABADA',
    title: 'Guía Maestra para la Elaboración y Reflexión de tu Clase Grabada',
    subtitle: 'Recomendaciones técnicas, éticas y pedagógicas para evidenciar participación activa, buen manejo del tiempo y preguntas clave.',
    pdfUrl: 'assets/docs/02_Ebook_Clase_Grabada_40_Minutos_Exitosos.pdf',
    pdfFilename: '02_Ebook_Clase_Grabada_40_Minutos_Exitosos.pdf',
    keyword: 'CLASE GRABADA',
    alert: 'Además de la interacción en sala, la rúbrica valora cómo escribes posteriormente una reflexión pedagógica clara, argumentada y profesional sobre tu propia clase.',
    checkpoints: [
      { title: 'Manejo del Tiempo y Pizarrón', description: 'Estructura inicio, desarrollo y cierre protegiendo los momentos clave.' },
      { title: 'Participación y Preguntas', description: 'Promueve preguntas abiertas de alta demanda cognitiva y uso de recursos.' },
      { title: 'Aspectos Técnicos y Éticos', description: 'Cuida audio, encuadre y resguardos éticos exigidos antes de grabar.' },
      { title: 'Reflexión Argumentada', description: 'Redacta un análisis profesional basado en evidencias de la sesión.' }
    ],
    ctaQuestion: '¿Te gustaría preparar o ensayar tu Clase Grabada con nosotras?'
  },
  '03': {
    id: '03',
    docNum: '03',
    shortLabel: 'Trabajo Colaborativo Mód. 3',
    situation: 'Necesito documentar y narrar el Módulo 3 de Trabajo Colaborativo',
    badge: 'EBOOK GRATUITO · COMUNIDAD DOCENTE',
    title: 'Módulo 3 sin Secretos: Trabajo Colaborativo y Comunidad Profesional',
    subtitle: 'Cómo evidenciar co-planificación, observación entre pares y análisis de resultados con foco en propósito, impacto y reflexión.',
    pdfUrl: 'assets/docs/03_Ebook_Trabajo_Colaborativo_Modulo_3.pdf',
    pdfFilename: '03_Ebook_Trabajo_Colaborativo_Modulo_3.pdf',
    keyword: 'TRABAJO COLABORATIVO',
    alert: 'El trabajo colaborativo auténtico va más allá de acuerdos administrativos: requiere mostrar diálogo pedagógico, intervención conjunta (por ejemplo en comprensión lectora o SIMCE) y continuidad.',
    checkpoints: [
      { title: 'Propósito Pedagógico', description: 'Define la problemática de aprendizaje estudiantil que movilizó al equipo.' },
      { title: 'Co-diseño de Estrategias', description: 'Documenta co-planificación, análisis de resultados u observación entre pares.' },
      { title: 'Impacto en Estudiantes', description: 'Relata qué avances y evidencias concretas observaron tras la intervención.' },
      { title: 'Reflexión y Continuidad', description: 'Explicita el aprendizaje profesional logrado junto a tus colegas.' }
    ],
    ctaQuestion: '¿Coordinamos el Taller 3 de Trabajo Colaborativo para tu equipo o grupo?'
  },
  '04': {
    id: '04',
    docNum: '04',
    shortLabel: 'Instrumentos y Rúbricas',
    situation: 'Quiero perfeccionar mis instrumentos evaluativos y rúbricas',
    badge: 'EBOOK GRATUITO · EVALUACIÓN & CURRÍCULUM',
    title: 'Evaluación Formativa y Diseño de Rúbricas Alineadas al Currículo',
    subtitle: 'Herramientas prácticas para elaborar indicadores de evaluación, guías de observación y criterios de logro.',
    pdfUrl: 'assets/docs/04_Ebook_Evaluacion_Formativa_Decreto_67.pdf',
    pdfFilename: '04_Ebook_Evaluacion_Formativa_Decreto_67.pdf',
    keyword: 'RÚBRICAS',
    alert: 'Una rúbrica bien construida orienta tanto al docente como al estudiante, describiendo cualitativamente qué evidencia demuestra el logro de la habilidad.',
    checkpoints: [
      { title: 'Habilidades Evaluables', description: 'Identifica con nitidez la habilidad cognitiva dentro del OA nacional.' },
      { title: 'Criterios Graduales', description: 'Redacta descriptores observables y progresivos sin ambigüedades.' },
      { title: 'Retroalimentación Efectiva', description: 'Usa el instrumento para guiar mejoras reales durante el aprendizaje.' },
      { title: 'Decisiones Pedagógicas', description: 'Ajusta tu planificación a partir de la evidencia recogida en sala.' }
    ],
    ctaQuestion: '¿Buscas capacitación práctica en Currículum y Evaluación?'
  },
  '05': {
    id: '05',
    docNum: '05',
    shortLabel: 'Inclusión y Diversificación',
    situation: 'Busco fortalecer la inclusión e innovación pedagógica en el aula',
    badge: 'EBOOK GRATUITO · INNOVACIÓN E INCLUSIÓN',
    title: 'Estrategias de Inclusión, Fomento Lector e Innovación en el Aula',
    subtitle: 'Orientaciones prácticas desde nuestra experiencia real en escuelas públicas para contextos escolares diversos.',
    pdfUrl: 'assets/docs/05_Ebook_Planificacion_Diversificada_DUA.pdf',
    pdfFilename: '05_Ebook_Planificacion_Diversificada_DUA.pdf',
    keyword: 'INCLUSIÓN',
    alert: 'La innovación pedagógica efectiva nace de conocer el contexto real de tus estudiantes, integrando lectura, patrimonio, tecnología e inclusión con sentido formativo.',
    checkpoints: [
      { title: 'Estrategias Contextualizadas', description: 'Conecta los contenidos con el territorio, patrimonio e intereses del curso.' },
      { title: 'Múltiples Formas de Acceso', description: 'Diversifica recursos visuales, digitales y lectores para derribar barreras.' },
      { title: 'Opciones de Expresión', description: 'Permite demostrar aprendizajes mediante distintas producciones.' },
      { title: 'Trabajo Articulado', description: 'Potencia la colaboración entre asignaturas y equipos de apoyo.' }
    ],
    ctaQuestion: '¿Te interesa una capacitación en Inclusión, Fomento Lector o Patrimonio?'
  },
  '06': {
    id: '06',
    docNum: '06',
    shortLabel: 'Propuesta Colegios y UTP',
    situation: 'Soy Director/a o Jefe/a UTP y quiero capacitar a mi equipo docente',
    badge: 'EBOOK GRATUITO · ESTABLECIMIENTOS & UTP',
    title: 'Guía para Establecimientos y UTP: Plan Formativo en Evaluación Docente',
    subtitle: 'Cómo implementar los 3 módulos y talleres prácticos de Aula Crítica para elevar tramos y fortalecer tu comunidad escolar.',
    pdfUrl: 'assets/docs/06_Ebook_Equipos_Directivos_UTP_Evaluacion_Docente.pdf',
    pdfFilename: '06_Ebook_Equipos_Directivos_UTP_Evaluacion_Docente.pdf',
    keyword: 'PROPUESTA UTP',
    alert: 'En el marco de la Ley N° 20.903, acompañar oportunamente al cuerpo docente impacta directamente en sus tramos profesionales, incentivos, becas y mejora educativa institucional.',
    checkpoints: [
      { title: 'Módulo 1: Análisis MBE', description: 'Apropiación práctica de los estándares vigentes del desempeño docente.' },
      { title: 'Módulo 2: Portafolio Docente', description: 'Talleres de 2 horas para Planificación, Clase Grabada y Colaborativo.' },
      { title: 'Módulo 3: Entrevista Par', description: 'Preparación segura para la entrevista y autoevaluación docente.' },
      { title: 'Material Físico y Digital', description: 'Incluye carpetas de trabajo y certificación para cada profesor participante.' }
    ],
    ctaQuestion: '¿Solicitamos una cotización formal para los docentes de tu establecimiento?'
  }
};

const PHOTOS_GALLERY = [
  {
    src: 'assets/images/afiche-paulina-ogalde.jpg',
    tag: 'Relatora Fundadora · Experto I y RMM',
    category: 'equipo',
    title: 'Paulina Ogalde Olivares — Profesora Ed. Gral. Básica, Miembro Red Maestros de Maestros (19 años en aula)'
  },
  {
    src: 'assets/images/afiche-karla-ramos.jpg',
    tag: 'Relatora Fundadora · Experto I y Magíster',
    category: 'equipo',
    title: 'Karla Ramos Reyes — Profesora de Historia y Geografía, Mg. en Patrimonio y Doctorando en Educación'
  },
  {
    src: 'assets/images/foto-taller-presencial.jpg',
    tag: 'Presencial · Establecimientos',
    category: 'presencial',
    title: 'Talleres prácticos de 2 horas cronológicas con entrega de material físico y digital para cada docente'
  },
  {
    src: 'assets/images/logro-videollamada.jpg',
    tag: 'Modalidad Virtual · Todo Chile',
    category: 'virtual',
    title: 'Asesorías y talleres sincrónicos online impartidos por docentes de aula en ejercicio'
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

  /* 1. PRECIOS */
  const plansContainer = document.getElementById('plansContainer');
  const filterButtons = document.querySelectorAll('[data-price-filter]');

  function renderPlans(filter = 'principales') {
    if (!plansContainer) return;
    let items = PRICING_PLANS;
    if (filter === 'principales') {
      items = [PRICING_PLANS[1], PRICING_PLANS[3], PRICING_PLANS[4]];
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

  /* 2. CENTRO DE EBOOKS DE REGALO */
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
    if (!cat.docIds.includes(activeEbookId)) activeEbookId = cat.docIds[0];
    const doc = EBOOK_DOCS[activeEbookId];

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
      `Hola Paulina y Karla (Aula Crítica), me interesa el Ebook N° ${doc.docNum} "${doc.shortLabel}" y quisiera consultar por asesoría (${doc.keyword}).`
    );

    ebookLeftEl.innerHTML = `
      <div class="ebook-badge-row">
        <span class="ebook-pill">${doc.badge}</span>
        <span class="ebook-authority-tag">Aula Crítica · Paulina Ogalde &amp; Karla Ramos</span>
      </div>

      <h3 class="ebook-main-title">${doc.title}</h3>
      <p class="ebook-main-sub">${doc.subtitle}</p>

      <div class="ebook-alert-box">
        <h4>⚠️ Clave Pedagógica (Marco para la Buena Enseñanza)</h4>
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
          <strong style="display:block; color:var(--white);">Paulina Ogalde &amp; Karla Ramos · Docentes en Tramo Experto I (CPEIP)</strong>
          <span style="color:rgba(254,254,254,0.72);">Red Maestros de Maestros · Modalidad Virtual y/o Presencial</span>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.85rem;">
        <strong style="font-size:0.9rem; color:var(--white);">${doc.ctaQuestion}</strong>
        <a href="https://wa.me/${OFFICIAL_WA_PHONE}?text=${waText}" target="_blank" rel="noreferrer" class="btn btn-campus btn-sm" style="background:var(--leaf); color:var(--white); border-color:transparent;">
          💬 Consultar directo por WhatsApp
        </a>
      </div>
    `;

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

      const a = document.createElement('a');
      a.href = doc.pdfUrl;
      a.download = doc.pdfFilename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      const waDirect = encodeURIComponent(
        `Hola Paulina y Karla (Aula Crítica), soy ${nombre} (${code} ${fono}). Descargué el Ebook "${doc.shortLabel}" y me interesa orientación en modalidad ${modalidad}.`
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
              <strong>✓ Solicitud registrada:</strong> Paulina y Karla revisarán tus antecedentes (${modalidad}) para orientarte a ${email.replace(/</g, '&lt;')}.
            </div>
          ` : ''}
          <div style="display:flex; flex-direction:column; gap:0.6rem;">
            <a href="${doc.pdfUrl}" download="${doc.pdfFilename}" class="ebook-download-btn" style="display:inline-flex; align-items:center; justify-content:center; gap:0.45rem;">
              📥 Descargar PDF nuevamente
            </a>
            <a href="https://wa.me/${OFFICIAL_WA_PHONE}?text=${waDirect}" target="_blank" rel="noreferrer" class="btn btn-campus" style="width:100%; background:var(--leaf); color:var(--white); border-color:transparent;">
              💬 Hablar ahora por WhatsApp (+56 9 3767 3340)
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

  /* 3. GALERÍA DE FOTOS Y VISOR LIGHTBOX (TAMBIÉN USADO POR FICHAS DE RELATORAS) */
  const photosGridEl = document.getElementById('photosGalleryGrid');
  const photoFilterBtns = document.querySelectorAll('[data-photo-filter]');
  const photoLightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  window.openLightboxImage = function(src, caption) {
    if (!photoLightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    photoLightbox.classList.add('open');
  };

  document.querySelectorAll('[data-lightbox-src]').forEach(btn => {
    btn.addEventListener('click', () => {
      openLightboxImage(btn.dataset.lightboxSrc, btn.dataset.lightboxCaption || '');
    });
  });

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
        openLightboxImage(item.src, `${item.tag} — ${item.title}`);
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

  /* 4. CAMPUS, MODALES DE CONTRATACIÓN (CON REDIRECCIÓN OPCIONAL A WHATSAPP REAL) Y RESEÑAS */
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
      const region = document.getElementById('bookingRegion').value.trim();
      const msg = encodeURIComponent(
        `Hola Aula Crítica, soy ${docente} (${region}). Quiero contratar/consultar por "${plan}" en modalidad ${mod}.`
      );
      bookingModal.classList.remove('open');
      window.open(`https://wa.me/${OFFICIAL_WA_PHONE}?text=${msg}`, '_blank');
      showToast(`¡Listo, ${docente}! Abriendo WhatsApp directo de Aula Crítica para confirmar.`);
      bookingForm.reset();
    });
  }

  if (directHireForm) {
    directHireForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = document.getElementById('dhNombre').value.trim();
      const servicio = document.getElementById('dhServicio').value;
      const modalidad = document.getElementById('dhModalidad').value;
      const detalle = document.getElementById('dhMensaje').value.trim();
      const msg = encodeURIComponent(
        `Hola Paulina y Karla (Aula Crítica), soy ${nombre}. Me interesa "${servicio}" en modalidad ${modalidad}. ${detalle ? 'Detalle: ' + detalle : ''}`
      );
      window.open(`https://wa.me/${OFFICIAL_WA_PHONE}?text=${msg}`, '_blank');
      showToast(`¡Gracias ${nombre}! Conectando tu solicitud directamente con el WhatsApp oficial de Aula Crítica.`);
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
