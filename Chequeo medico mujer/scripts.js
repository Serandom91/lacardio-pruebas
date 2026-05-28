/* =========================================================================
   LaCardio · Chequeo Médico Personalizado — interacciones
   jQuery (WordPress lo incluye por defecto). Envuelto en jQuery(function($){})
   para funcionar bajo el modo noConflict de WP, donde $ no es global.
   ========================================================================= */
jQuery(function ($) {

  /* ----- Header mobile: menú slide-down + bottom nav (componente de marca) -----
     Misma lógica que el Home. Solo actúa en <992px; en desktop no toca el DOM. */
  var $menuBtn   = $('#menu-btn');
  var $closeBtn  = $('#close-btn');
  var $menu      = $('#mobile-menu');
  var $bottomNav = $('#bottom-nav');

  if ($menuBtn.length && $menu.length && $bottomNav.length) {
    function openMenu() {
      $menu.addClass('lc-mobile-menu--open');
      $bottomNav.addClass('lc-mobile-bottom-nav--collapsed');
      $('body').addClass('lc-menu-open');
      $menuBtn.attr('aria-expanded', 'true');
    }
    function closeMenu() {
      $menu.removeClass('lc-mobile-menu--open');
      $bottomNav.removeClass('lc-mobile-bottom-nav--collapsed');
      $('body').removeClass('lc-menu-open');
      $menuBtn.attr('aria-expanded', 'false');
    }
    $menuBtn.on('click', function () {
      $menu.hasClass('lc-mobile-menu--open') ? closeMenu() : openMenu();
    });
    $closeBtn.on('click', closeMenu);
    $(document).on('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    $(window).on('resize', function () {
      if (window.innerWidth >= 992) {
        closeMenu();
        /* Al pasar a desktop limpiar acordeones y restaurar la tab activa */
        $('.stage-accordion-panel').remove();
        if (!$('.js-stage-panel.stage-panel--active').length) {
          $('.js-stage-tab').first().addClass('stage-tab--active').attr('aria-selected', 'true');
          $('.js-stage-panel').first().addClass('stage-panel--active');
        }
      }
    });
  }

  /* ----- Tabs de etapas de vida (desktop) / acordeón (mobile <992px) ----- */
  $('.js-stage-tab').on('click', function () {
    var $btn  = $(this);
    var stage = $btn.data('stage');

    if (window.innerWidth < 992) {
      /* Mobile: acordeón — el panel aparece inmediatamente debajo del botón */
      var $existing = $btn.next('.stage-accordion-panel');
      var isOpen    = $existing.length > 0;

      $('.stage-accordion-panel').remove();
      $('.js-stage-tab').removeClass('stage-tab--active').attr('aria-selected', 'false');

      if (!isOpen) {
        $btn.addClass('stage-tab--active').attr('aria-selected', 'true');
        var $src    = $('.js-stage-panel[data-stage="' + stage + '"]');
        var $aPanel = $('<div class="stage-accordion-panel" role="region"></div>').html($src.html());
        $btn.after($aPanel);
      }
    } else {
      /* Desktop: tabs clásicos */
      $('.js-stage-tab').removeClass('stage-tab--active').attr('aria-selected', 'false');
      $btn.addClass('stage-tab--active').attr('aria-selected', 'true');
      $('.js-stage-panel').removeClass('stage-panel--active');
      $('.js-stage-panel[data-stage="' + stage + '"]').addClass('stage-panel--active');
    }
  });

  /* Estado inicial mobile: el acordeón muestra "Mujer joven" (tab activa) abierto.
     Solo se fuerza al cargar y al cruzar de desktop→mobile; así no reabre un panel
     que el usuario haya cerrado en cambios de tamaño espurios (barra de URL, etc.). */
  var stageWasDesktop = window.innerWidth >= 992;
  function ensureMobileAccordion(force) {
    if (window.innerWidth >= 992) { stageWasDesktop = true; return; }
    var crossed = stageWasDesktop;
    stageWasDesktop = false;
    if (!force && !crossed) return;
    if ($('.stage-accordion-panel').length) return;

    var $btn = $('.js-stage-tab.stage-tab--active').first();
    if (!$btn.length) $btn = $('.js-stage-tab').first();
    $('.js-stage-tab').removeClass('stage-tab--active').attr('aria-selected', 'false');
    $btn.addClass('stage-tab--active').attr('aria-selected', 'true');
    var $src = $('.js-stage-panel[data-stage="' + $btn.data('stage') + '"]');
    $btn.after($('<div class="stage-accordion-panel" role="region"></div>').html($src.html()));
  }
  ensureMobileAccordion(true);
  $(window).on('resize', function () { ensureMobileAccordion(false); });

  /* ----- Carrusel de especialidades (flechas + dots + scroll) ----- */
  // El track usa scroll-snap nativo; flechas y dots reflejan/controlan la posición.
  var $track = $('.js-spec-track');
  if ($track.length) {
    var el = $track.get(0);
    var $prev = $('.js-spec-prev');
    var $next = $('.js-spec-next');

    // Paso = ancho de una card + gutter (para mover de a una)
    function cardStep() {
      var card = el.querySelector('.spec-card');
      if (!card) return el.clientWidth;
      var gap = parseInt(getComputedStyle(el).columnGap || '36', 10) || 36;
      return card.offsetWidth + gap;
    }

    // Sincroniza dots activos y estado deshabilitado de las flechas
    function syncControls() {
      var maxScroll = el.scrollWidth - el.clientWidth;
      var ratio = el.scrollLeft / (maxScroll || 1);
      var index = ratio > 0.5 ? 1 : 0;
      $('.js-spec-dots .spec-dot').removeClass('spec-dot--active').eq(index).addClass('spec-dot--active');
      $prev.prop('disabled', el.scrollLeft <= 1);
      $next.prop('disabled', el.scrollLeft >= maxScroll - 1);
    }

    $track.on('scroll', syncControls);
    $(window).on('resize', syncControls);
    syncControls();

    $next.on('click', function () { el.scrollBy({ left:  cardStep(), behavior: 'smooth' }); });
    $prev.on('click', function () { el.scrollBy({ left: -cardStep(), behavior: 'smooth' }); });

    $('.js-spec-dots .spec-dot').on('click', function () {
      var index = $(this).index();
      el.scrollTo({ left: index * (el.scrollWidth - el.clientWidth), behavior: 'smooth' });
    });
  }

  /* ----- Newsletter (sección Comunidades) — maqueta -----
     Validación mínima en cliente. El dev conecta el envío real (Mailchimp / WP). */
  $('.js-newsletter').on('submit', function (e) {
    e.preventDefault();
    var $form = $(this);
    var $email = $form.find('input[type="email"]');
    if (!$email.val() || !$email[0].checkValidity()) {
      $email.trigger('focus');
      return;
    }
    // TODO (dev): enviar $email.val() al gestor de suscripciones (AJAX / REST).
    $email.val('').attr('placeholder', '¡Gracias! Te suscribiste correctamente.');
  });

  /* =======================================================================
     CONEXIÓN BACKEND (dev WordPress)
     -----------------------------------------------------------------------
     Los CTAs "Solicitar chequeo" / "Agendar cita" hoy son enlaces ancla.
     Cuando exista el destino real (formulario, modal de agenda, o página
     de WP), conectar aquí. Opciones según el proyecto:
       - Redirigir a la página de agendamiento de WordPress.
       - Abrir un modal con un formulario (Contact Form 7 / Gravity Forms).
       - Disparar una acción AJAX vía admin-ajax.php o la REST API de WP.
     Ejemplo de gancho preparado:
     ======================================================================= */
  $('a[href="#solicitar"], .final-cta__actions a').on('click', function (e) {
    // TODO (dev): reemplazar el scroll por la acción real de agendamiento.
    // e.preventDefault();
    // window.location.href = '/agendar-chequeo';   // o abrir modal de formulario
  });

});
