/* ==========================================================================
   AULA CRÍTICA — Lógica Interactiva (Web + Prototipo Campus + Reserva Rápida)
   ========================================================================== */

const PLANS_DATA = [
  {
    id: 'sesion-express',
    category: 'asesoria',
    modality: 'Videollamada 1 a 1 · 60 min',
    name: 'Asesoría Técnica Puntual',
    summary: 'Ideal para destrabar una planificación, revisar instrumentos de evaluación o resolver dudas críticas de tu Portafolio.',
    price: '$29.900',
    unit: 'CLP / sesión en vivo',
    featured: false,
    slotNote: 'Cupos disponibles esta semana (Horario Chile)',
    features: [
      ' Diagnóstico previo de tu documento o planificación',
      'Sesión en vivo 1 a 1 con profesora especialista',
      'Grabación HD disponible en tu Campus por 60 días',
      'Minuta escrita con mejoras accionables en 24 hrs'
    ]
  },
  {
    id: 'portafolio-integral',
    category: 'portafolio',
    modality: 'Programa Estrella · Acompañamiento Total',
    name: 'Plan Portafolio Tramo Experto',
    summary: 'Acompañamiento completo paso a paso en Módulos 1, 2 y 3 con revisión exhaustiva según rúbricas CPEIP / Docentemás.',
    price: '$139.900',
    unit: 'CLP / programa o 3 cuotas sin interés',
    featured: true,
    slotNote: 'Alta demanda · Cupos personalizados limitados',
    features: [
      '4 videollamadas 1 a 1 con ambas asesoras especialistas',
      'Revisión línea por línea de Módulo 1, Clase Grabada y Trabajo Colaborativo',
      'Acceso completo a Plataforma de Estudio y plantillas editables',
      'Retroalimentación continua hasta el cierre oficial de plataforma'
    ]
  },
  {
    id: 'clases-vivo-mensual',
    category: 'clases',
    modality: 'Clases en Vivo + Comunidad',
    name: 'Membresía Aula en Vivo & Planificación',
    summary: 'Clases semanales en vivo, perfeccionamiento continuo (DUA, Decreto 67, IA en el aula) y banco de recursos listos.',
    price: '$24.900',
    unit: 'CLP / mes · sin permanencia mínima',
    featured: false,
    slotNote: 'Próxima clase en vivo: Jueves 19:30 hrs',
    features: [
      '4 clases magistrales prácticas en vivo al mes',
      'Acceso 24/7 a videoteca de clases y cápsulas de estudio',
      'Descarga ilimitada de planificaciones y rúbricas Mineduc',
      'Foro directo de consultas pedagógicas y certificado de horas'
    ]
  },
  {
    id: 'pack-planificaciones',
    category: 'asesoria',
    modality: '2 Sesiones 1 a 1 + Plantillas',
    name: 'Diseño de Unidad & Evaluación DUA',
    summary: 'Co-diseñamos tus planificaciones anuales o de unidad junto a sus instrumentos evaluativos alineados al Decreto 67.',
    price: '$54.900',
    unit: 'CLP / pack completo',
    featured: false,
    slotNote: 'Entrega de matriz editable incluida',
    features: [
      '2 sesiones por videollamada de co-construcción curricular',
      'Adecuaciones DUA e indicadores de evaluación listos',
      'Rúbricas analíticas listas para imprimir o subir a plataforma',
      'Soporte por mensajería del Campus durante 15 días'
    ]
  },
  {
    id: 'simulacion-clase-grabada',
    category: 'portafolio',
    modality: 'Taller + Feedback 1 a 1',
    name: 'Preparación Módulo 2: Clase Grabada',
    summary: 'Prepara el guion metodológico, interacción pedagógica, preguntas de alta demanda cognitiva y cierre metacognitivo.',
    price: '$48.900',
    unit: 'CLP / preparación intensiva',
    featured: true,
    slotNote: 'Incluye pauta de autochequeo previo a grabar',
    features: [
      'Revisión completa del diseño de la clase de 40 minutos',
      'Simulación y ensayo de preguntas de pensamiento crítico',
      'Checklist técnico y pedagógico de indicadores Destacado',
      'Acceso a cápsulas demostrativas en Campus Aula Crítica'
    ]
  },
  {
    id: 'perfeccionamiento-equipos',
    category: 'clases',
    modality: 'Colegios, Liceos y Equipos UTP',
    name: 'Taller en Vivo para Equipos Docentes',
    summary: 'Jornadas online en vivo a medida para establecimientos educacionales de cualquier región de Chile.',
    price: 'A medida',
    unit: 'Cotización inmediata online',
    featured: false,
    slotNote: 'Cobertura de Arica a Punta Arenas',
    features: [
      'Relatoría en vivo dirigida por las dos profesoras fundadoras',
      'Temáticas: Evaluación Formativa, DUA, Reflexión Pedagógica, Portafolio',
      'Material de trabajo descargable para cada docente participante',
      'Constancia de participación e informe ejecutivo para UTP'
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  // Sticky Header Shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 16) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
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

  // Render Plans & Filter Tabs
  const plansContainer = document.getElementById('plansContainer');
  const filterButtons = document.querySelectorAll('.filter-tab');

  function renderPlans(filter = 'destacados') {
    if (!plansContainer) return;
    let items = PLANS_DATA;
    if (filter === 'destacados') {
      items = [PLANS_DATA[0], PLANS_DATA[1], PLANS_DATA[2]];
    } else {
      items = PLANS_DATA.filter(p => p.category === filter);
    }

    plansContainer.innerHTML = items.map(plan => `
      <article class="plan-card ${plan.featured ? 'featured' : ''}">
        ${plan.featured ? '<span class="plan-ribbon">Más Contratado</span>' : ''}
        <span class="plan-modality">${plan.modality}</span>
        <h3 class="plan-name">${plan.name}</h3>
        <p class="plan-summary">${plan.summary}</p>
        <div class="plan-price-box">
          <span class="plan-price">${plan.price}</span>
          <span class="plan-unit">${plan.unit}</span>
        </div>
        <ul class="plan-features">
          ${plan.features.map(f => `<li><span class="check">✓</span><span>${f.trim()}</span></li>`).join('')}
        </ul>
        <button type="button" class="btn ${plan.featured ? 'btn-primary' : 'btn-dark'} open-booking-btn" data-plan="${plan.name} (${plan.price})">
          Contratar de Inmediato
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
      renderPlans(btn.dataset.filter);
    });
  });

  renderPlans('destacados');

  // Campus Interactive Tabs & Role Switcher (Docente vs Panel Profesoras)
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
      const target = document.getElementById(tab.dataset.panel);
      if (target) target.classList.add('active');
    });
  });

  roleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      roleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const role = btn.dataset.role;
      if (role === 'admin') {
        studentView.style.display = 'none';
        teacherAdminView.style.display = 'block';
      } else {
        studentView.style.display = 'grid';
        teacherAdminView.style.display = 'none';
      }
    });
  });

  // Booking Modal Logic
  const bookingModal = document.getElementById('bookingModal');
  const bookingPlanSelect = document.getElementById('bookingPlan');
  const bookingForm = document.getElementById('bookingForm');

  window.openBookingModal = function(preselectedPlan) {
    if (!bookingModal) return;
    if (preselectedPlan && bookingPlanSelect) {
      for (const opt of bookingPlanSelect.options) {
        if (opt.value === preselectedPlan || preselectedPlan.includes(opt.text.split('—')[0].trim())) {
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

  // Review Modal Logic
  const reviewModal = document.getElementById('reviewModal');
  const reviewForm = document.getElementById('reviewForm');
  const reviewsWall = document.getElementById('reviewsWall');

  document.querySelectorAll('[data-open-review]').forEach(el => {
    el.addEventListener('click', () => reviewModal.classList.add('open'));
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      bookingModal.classList.remove('open');
      reviewModal.classList.remove('open');
    });
  });

  [bookingModal, reviewModal].forEach(modal => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const docente = document.getElementById('bookingName').value.trim();
      const plan = document.getElementById('bookingPlan').value;
      const region = document.getElementById('bookingRegion').value;
      const horario = document.getElementById('bookingSlot').value;
      bookingModal.classList.remove('open');
      showToast(`¡Solicitud lista, ${docente}! Redirigiendo confirmación de "${plan}" (${region} · ${horario}).`);
      bookingForm.reset();
    });
  }

  if (reviewForm && reviewsWall) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('revName').value.trim();
      const role = document.getElementById('revRole').value.trim();
      const region = document.getElementById('revRegion').value;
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
            <span>${role.replace(/</g, '&lt;')} · ${region}</span>
          </div>
          <span class="tramo-badge">${badge}</span>
        </div>
      `;
      reviewsWall.prepend(card);
      reviewModal.classList.remove('open');
      reviewForm.reset();
      showToast('¡Gracias Profesora/or! Tu reseña ya se publicó en el muro de Aula Crítica.');
    });
  }

  // Simulated Campus actions
  document.querySelectorAll('[data-toast]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(btn.dataset.toast);
    });
  });
});

function showToast(message) {
  const toast = document.getElementById('appToast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 4200);
}
