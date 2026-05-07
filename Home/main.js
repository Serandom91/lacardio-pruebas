/* ============================================================
 *  LaCardio — Home
 *  main.js
 *
 *  Módulos:
 *    1. Mobile menu — toggle, cierre, Escape, scroll lock
 *    2. [Próximas secciones se agregan aquí]
 * ============================================================ */


/* ============================================================
   1. MOBILE MENU
   Controla la bottom nav pill y el menú slide-down.
   Solo se activa en viewport <992px (Bootstrap lg).
   En desktop el JS no toca el DOM.
============================================================ */

(function () {
  'use strict';

  const menuBtn   = document.getElementById('menu-btn');
  const closeBtn  = document.getElementById('close-btn');
  const menu      = document.getElementById('mobile-menu');
  const bottomNav = document.getElementById('bottom-nav');

  if (!menuBtn || !closeBtn || !menu || !bottomNav) return;

  function openMenu() {
    menu.classList.add('lc-mobile-menu--open');
    bottomNav.classList.add('lc-mobile-bottom-nav--collapsed');
    document.body.classList.add('lc-menu-open');
    menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    menu.classList.remove('lc-mobile-menu--open');
    bottomNav.classList.remove('lc-mobile-bottom-nav--collapsed');
    document.body.classList.remove('lc-menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', function () {
    menu.classList.contains('lc-mobile-menu--open') ? closeMenu() : openMenu();
  });

  closeBtn.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* Cierra el menú si el viewport escala a desktop (resize) */
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 992) closeMenu();
  });

})();


/* ============================================================
   2. S03 · ÁREAS DE ATENCIÓN CLÍNICA
   Desktop: actualiza el panel lateral al hacer clic.
   Mobile:  accordion inline — el detalle se expande bajo cada ítem.
============================================================ */

(function () {
  'use strict';

  const ICON_BASE = '../Componentes marca/Assets/Icono/';

  const areas = {
    cardiologia: {
      icon: ICON_BASE + 'cardiologia.svg',
      name: 'Cardiología',
      desc: 'Atendemos a adultos con enfermedades cardiovasculares o en riesgo, con un enfoque preventivo e integral centrado en ti y tu familia.'
    },
    cirugia: {
      icon: ICON_BASE + 'icono_cirugia.svg',
      name: 'Cirugía',
      desc: 'Realizamos procedimientos quirúrgicos de alta complejidad con tecnología de vanguardia y equipos especializados, garantizando tu seguridad en cada etapa.'
    },
    imagenes: {
      icon: ICON_BASE + 'icono_imagenes_diagnosticas.svg',
      name: 'Imágenes diagnósticas',
      desc: 'Contamos con equipos de última generación para diagnóstico por imagen, ofreciendo resultados precisos que orientan el mejor tratamiento para cada paciente.'
    },
    pediatria: {
      icon: ICON_BASE + 'icono_pediatria.svg',
      name: 'Pediatría',
      desc: 'Brindamos atención médica especializada para niños y adolescentes en un entorno diseñado para su comodidad, con profesionales dedicados a su bienestar.'
    },
    oncologia: {
      icon: ICON_BASE + 'icono_oncologia.svg',
      name: 'Oncología',
      desc: 'Nuestro equipo multidisciplinario diseña planes de tratamiento personalizados, combinando innovación médica con acompañamiento humano en cada etapa.'
    },
    rehabilitacion: {
      icon: ICON_BASE + 'icono_rehabilitacion.svg',
      name: 'Rehabilitación',
      desc: 'Diseñamos programas de recuperación funcional adaptados a cada paciente, integrando fisioterapia, terapia ocupacional y seguimiento continuo.'
    },
    'medicina-interna': {
      icon: ICON_BASE + 'icono_medicina-interna.svg',
      name: 'Medicina interna',
      desc: 'Ofrecemos valoraciones médicas integrales para adultos, con un enfoque preventivo y diagnóstico que aborda todas las dimensiones de tu salud.'
    },
    urgencias: {
      icon: ICON_BASE + 'icono_urgencias.svg',
      name: 'Urgencias 24/7',
      desc: 'Atendemos emergencias médicas las 24 horas del día los 7 días de la semana, con equipos de respuesta inmediata y tecnología de soporte vital avanzado.'
    }
  };

  const items  = document.querySelectorAll('.lc-areas__item');
  const detail = document.getElementById('areas-detail');
  const icon   = document.getElementById('areas-detail-icon');
  const name   = document.getElementById('areas-detail-name');
  const desc   = document.getElementById('areas-detail-desc');

  if (!items.length || !detail || !icon || !name || !desc) return;

  function isMobile() { return window.innerWidth < 992; }

  /* Genera un panel inline por ítem para el accordion mobile */
  function buildItemPanels() {
    items.forEach(function (item) {
      var wrap = document.createElement('div');
      wrap.className = 'lc-areas__item-wrap';
      item.parentNode.insertBefore(wrap, item);
      wrap.appendChild(item);

      var key  = item.dataset.area;
      var data = areas[key];
      if (!data) return;

      var panel = document.createElement('div');
      panel.className = 'lc-areas__item-panel';
      panel.setAttribute('hidden', '');
      panel.innerHTML =
        '<img class="lc-areas__panel-icon" src="' + data.icon + '" alt="" aria-hidden="true">' +
        '<p class="lc-areas__detail-desc">' + data.desc + '</p>' +
        '<div class="lc-areas__detail-actions">' +
          '<a href="#" class="lc-areas__btn-filled">Solicitar cita</a>' +
          '<a href="#" class="lc-areas__btn-outline">Saber más</a>' +
        '</div>';
      wrap.appendChild(panel);
    });
  }

  function closeAllMobile() {
    items.forEach(function (el) { el.classList.remove('lc-areas__item--active'); });
    document.querySelectorAll('.lc-areas__item-wrap').forEach(function (w) {
      w.classList.remove('lc-areas__item-wrap--open');
    });
    document.querySelectorAll('.lc-areas__item-panel').forEach(function (p) {
      p.setAttribute('hidden', '');
    });
  }

  function activate(item) {
    var key  = item.dataset.area;
    var data = areas[key];
    if (!data) return;

    if (isMobile()) {
      var wasActive = item.classList.contains('lc-areas__item--active');
      closeAllMobile();
      if (!wasActive) {
        item.classList.add('lc-areas__item--active');
        var wrap = item.closest('.lc-areas__item-wrap');
        if (wrap) {
          wrap.classList.add('lc-areas__item-wrap--open');
          var panel = wrap.querySelector('.lc-areas__item-panel');
          if (panel) panel.removeAttribute('hidden');
        }
      }
    } else {
      items.forEach(function (el) { el.classList.remove('lc-areas__item--active'); });
      item.classList.add('lc-areas__item--active');
      detail.classList.add('lc-areas__detail--transitioning');
      setTimeout(function () {
        icon.src         = data.icon;
        name.textContent = data.name;
        desc.textContent = data.desc;
        detail.classList.remove('lc-areas__detail--transitioning');
      }, 200);
    }
  }

  buildItemPanels();

  items.forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      activate(item);
    });
  });

  /* Estado inicial mobile: primer ítem expandido */
  if (isMobile()) {
    var firstItem = items[0];
    var firstWrap = firstItem && firstItem.closest('.lc-areas__item-wrap');
    if (firstWrap) {
      firstItem.classList.add('lc-areas__item--active');
      firstWrap.classList.add('lc-areas__item-wrap--open');
      var firstPanel = firstWrap.querySelector('.lc-areas__item-panel');
      if (firstPanel) firstPanel.removeAttribute('hidden');
    }
  }

})();


/* ============================================================
   3. S05 · DIRECTORIO DE ESPECIALIDADES
   Desktop: panel detalle a la derecha.
   Mobile:  abecedario scroll horizontal + accordion inline.
============================================================ */

(function () {
  'use strict';

  const especialidades = {
    'A': ['Angiología', 'Anestesiología'],
    'C': ['Cardiología', 'Cardiología intervencionista', 'Cardiología pediátrica', 'Cirugía cardiovascular', 'Cirugía general'],
    'D': ['Dermatología', 'Diabetología'],
    'E': ['Endocrinología', 'Endoscopia digestiva'],
    'F': ['Fisiatría'],
    'G': ['Gastroenterología', 'Gastroenterología pediátrica', 'Genética', 'Geriatría', 'Ginecología'],
    'H': ['Hematología', 'Hemodinamia', 'Hepatología'],
    'I': ['Infectología', 'Inmunología'],
    'M': ['Medicina del dolor', 'Medicina interna'],
    'N': ['Nefrología', 'Neonatología', 'Neurocirugía', 'Neurología', 'Neumonología'],
    'O': ['Oftalmología', 'Oncología', 'Ortopedia y traumatología'],
    'P': ['Pediatría', 'Psicología', 'Psiquiatría'],
    'R': ['Radiología', 'Rehabilitación cardíaca', 'Reumatología'],
    'T': ['Toxicología'],
    'U': ['Urología'],
    'V': ['Vascular periférico']
  };

  const descripciones = {
    'Cardiología':                  'Atendemos a adultos con enfermedades cardiovasculares o en riesgo, con un enfoque preventivo e integral centrado en ti y tu familia.',
    'Cardiología intervencionista': 'Realizamos procedimientos mínimamente invasivos para el diagnóstico y tratamiento de enfermedades coronarias y vasculares.',
    'Cardiología pediátrica':       'Atención especializada para niños y adolescentes con cardiopatías congénitas o adquiridas, desde el diagnóstico hasta el seguimiento.',
    'Cirugía cardiovascular':       'Procedimientos quirúrgicos de alta complejidad para el corazón y grandes vasos, con tecnología de vanguardia y equipos especializados.',
    'Cirugía general':              'Intervenciones seguras para diversas condiciones abdominales, con enfoque en la recuperación rápida y el bienestar del paciente.',
    'Hemodinamia':                  'Diagnóstico y tratamiento de enfermedades coronarias mediante cateterismo cardíaco y procedimientos de alta precisión.',
    'Oncología':                    'Planes de tratamiento personalizados para cada tipo de cáncer, combinando innovación médica con acompañamiento humano.',
    'Pediatría':                    'Cuidado médico integral para niños y adolescentes, en un entorno diseñado para su comodidad y bienestar.',
    'Neurología':                   'Diagnóstico y tratamiento de enfermedades del sistema nervioso con especialistas de alta experiencia clínica.',
    'Medicina interna':             'Valoraciones médicas integrales para adultos, con enfoque preventivo que aborda todas las dimensiones de tu salud.'
  };

  function getDesc(sp) {
    return descripciones[sp] || 'Agenda una consulta con nuestros especialistas en ' + sp + ' y recibe la atención que mereces.';
  }

  function isMobile() { return window.innerWidth < 992; }

  const letterBtns    = document.querySelectorAll('.lc-dir__letter');
  const letterHead    = document.getElementById('dir-letter-head');
  const specialtyList = document.getElementById('dir-specialty-list');
  const detailName    = document.getElementById('dir-detail-name');
  const detailDesc    = document.getElementById('dir-detail-desc');

  if (!letterBtns.length || !letterHead || !specialtyList || !detailName || !detailDesc) return;

  /* Stagger de entrada */
  letterBtns.forEach(function (btn, i) {
    btn.style.animationDelay = (i * 0.04) + 's';
  });

  const ARROW_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* buildList incluye wrap + panel inline para el accordion mobile */
  function buildList(letter) {
    var sps = especialidades[letter];
    if (!sps || sps.length === 0) {
      return '<li class="lc-dir__specialty-empty">No hay especialidades registradas con esta letra.</li>';
    }
    return sps.map(function (sp, i) {
      var cls = i === 0 ? 'lc-dir__specialty-item lc-dir__specialty-item--active' : 'lc-dir__specialty-item';
      return '<li>' +
        '<div class="lc-dir__specialty-wrap">' +
          '<a href="#" class="' + cls + '" data-specialty="' + sp + '"><span>' + sp + '</span>' + ARROW_SVG + '</a>' +
          '<div class="lc-dir__specialty-panel" hidden>' +
            '<p class="lc-dir__detail-desc">' + getDesc(sp) + '</p>' +
            '<a href="#" class="lc-dir__detail-cta">Solicitar cita</a>' +
          '</div>' +
        '</div>' +
      '</li>';
    }).join('');
  }

  function setDetail(sp) {
    detailName.textContent = sp;
    detailDesc.textContent = getDesc(sp);
    specialtyList.querySelectorAll('.lc-dir__specialty-item').forEach(function (el) {
      el.classList.toggle('lc-dir__specialty-item--active', el.dataset.specialty === sp);
    });
  }

  function closeAllPanels() {
    specialtyList.querySelectorAll('.lc-dir__specialty-item').forEach(function (el) {
      el.classList.remove('lc-dir__specialty-item--active');
    });
    specialtyList.querySelectorAll('.lc-dir__specialty-panel').forEach(function (p) {
      p.setAttribute('hidden', '');
    });
  }

  function bindSpecialties() {
    specialtyList.querySelectorAll('.lc-dir__specialty-item').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (isMobile()) {
          var wasActive = el.classList.contains('lc-dir__specialty-item--active');
          closeAllPanels();
          if (!wasActive) {
            el.classList.add('lc-dir__specialty-item--active');
            var wrap = el.closest('.lc-dir__specialty-wrap');
            if (wrap) {
              var panel = wrap.querySelector('.lc-dir__specialty-panel');
              if (panel) panel.removeAttribute('hidden');
            }
          }
        } else {
          setDetail(el.dataset.specialty);
        }
      });
    });
  }

  function activateLetter(letter) {
    letterBtns.forEach(function (btn) {
      var active = btn.dataset.letter === letter;
      btn.classList.toggle('lc-dir__letter--active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      /* Scroll la letra activa al centro del carrusel en mobile */
      if (active && isMobile()) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });

    letterHead.textContent = letter;
    specialtyList.innerHTML = buildList(letter);

    var sps = especialidades[letter];
    if (sps && sps.length > 0) {
      if (isMobile()) {
        /* Abrir el panel de la primera especialidad */
        var firstItem = specialtyList.querySelector('.lc-dir__specialty-item--active');
        var firstWrap = firstItem && firstItem.closest('.lc-dir__specialty-wrap');
        var firstPanel = firstWrap && firstWrap.querySelector('.lc-dir__specialty-panel');
        if (firstPanel) firstPanel.removeAttribute('hidden');
      } else {
        detailName.textContent = sps[0];
        detailDesc.textContent = getDesc(sps[0]);
      }
    }

    bindSpecialties();
  }

  letterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateLetter(btn.dataset.letter);
    });
  });

  /* ── Autocomplete buscador ──────────────────────────── */
  var searchInput  = document.getElementById('dir-search');
  var autocomplete = document.getElementById('dir-autocomplete');

  /* Lista plana de todas las especialidades con su letra */
  var allSpecialties = [];
  Object.keys(especialidades).forEach(function (letter) {
    especialidades[letter].forEach(function (sp) {
      allSpecialties.push({ name: sp, letter: letter });
    });
  });

  function renderAutocomplete(query) {
    if (!query) {
      autocomplete.setAttribute('hidden', '');
      return;
    }
    var q = query.toLowerCase();
    var matches = allSpecialties.filter(function (item) {
      return item.name.toLowerCase().indexOf(q) === 0;
    });
    if (matches.length === 0) {
      autocomplete.setAttribute('hidden', '');
      return;
    }
    autocomplete.innerHTML = matches.map(function (item) {
      var bold = '<mark>' + item.name.slice(0, query.length) + '</mark>';
      var rest = item.name.slice(query.length);
      return '<div class="lc-dir__autocomplete-item" role="option" tabindex="-1"' +
             ' data-specialty="' + item.name + '" data-letter="' + item.letter + '">' +
             bold + rest + '</div>';
    }).join('');
    autocomplete.removeAttribute('hidden');

    autocomplete.querySelectorAll('.lc-dir__autocomplete-item').forEach(function (el) {
      el.addEventListener('mousedown', function (e) {
        e.preventDefault(); /* evita blur antes del click */
        var sp     = el.dataset.specialty;
        var letter = el.dataset.letter;
        searchInput.value = sp;
        autocomplete.setAttribute('hidden', '');
        activateLetter(letter);
        /* Selecciona la especialidad exacta en el panel desktop */
        setTimeout(function () { setDetail(sp); }, 0);
      });
    });
  }

  if (searchInput && autocomplete) {
    searchInput.addEventListener('input', function () {
      renderAutocomplete(searchInput.value.trim());
    });
    searchInput.addEventListener('blur', function () {
      setTimeout(function () { autocomplete.setAttribute('hidden', ''); }, 150);
    });
    searchInput.addEventListener('focus', function () {
      if (searchInput.value.trim()) renderAutocomplete(searchInput.value.trim());
    });
  }

  /* Inicializa con C — reconstruye la lista con estructura wrap+panel */
  activateLetter('C');

})();


/* ============================================================
   4. S06 · CIFRAS / AUTORIDAD MÉDICA Y CIENTÍFICA
   Contador animado con IntersectionObserver.
   Se dispara una sola vez al entrar en viewport (threshold 30%).
   Usa easeOutCubic y separador de miles español (punto).
============================================================ */

(function () {
  'use strict';

  function formatES(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    var target   = parseInt(el.dataset.target, 10);
    var prefix   = el.dataset.prefix || '';
    var duration = 1800;
    var startTs  = performance.now();

    function tick(now) {
      var elapsed  = now - startTs;
      var progress = Math.min(elapsed / duration, 1);
      var current  = Math.round(easeOutCubic(progress) * target);
      el.textContent = prefix + formatES(current);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  var counters = document.querySelectorAll('.lc-cifras__counter');
  if (!counters.length) return;

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.3 });

    counters.forEach(function (el) { io.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

})();


/* ── Scroll Reveal ──────────────────────────────────────── */
(function initScrollReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var targets = document.querySelectorAll('section[id]:not(#s02-hero)');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('lc-animate--visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  targets.forEach(function (el) {
    el.classList.add('lc-animate');
    observer.observe(el);
  });
})();

/* ============================================================
   [PRÓXIMOS MÓDULOS]
   S02 · Hero slider / animaciones      — pendiente
   S09 · Noticias carousel              — pendiente
============================================================ */
