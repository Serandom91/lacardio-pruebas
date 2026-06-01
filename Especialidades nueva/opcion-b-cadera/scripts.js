/* =========================================================================
   LaCardio · Plantilla Especialidad OPCIÓN B — interacciones
   jQuery (WordPress lo incluye por defecto). Envuelto para el modo noConflict.
   ========================================================================= */
jQuery(function ($) {

  /* ----- Header mobile: menú slide-down + bottom nav (componente de marca) ----- */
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
    $(window).on('resize', function () { if (window.innerWidth >= 992) closeMenu(); });
  }

  /* ----- FAQ acordeón ----- */
  $('.js-faq .faq-item__q').on('click', function () {
    var $item = $(this).closest('.faq-item');
    var $ans  = $item.find('.faq-item__a');
    var isOpen = $item.hasClass('is-open');

    $('.js-faq.is-open').not($item).removeClass('is-open')
      .find('.faq-item__q').attr('aria-expanded', 'false').end()
      .find('.faq-item__a').css('max-height', '');

    if (isOpen) {
      $item.removeClass('is-open');
      $(this).attr('aria-expanded', 'false');
      $ans.css('max-height', '');
    } else {
      $item.addClass('is-open');
      $(this).attr('aria-expanded', 'true');
      $ans.css('max-height', $ans.prop('scrollHeight') + 'px');
    }
  });

  /* ----- Carrusel de especialistas (flechas + dots dinámicos + scroll nativo) ----- */
  var $track = $('.js-docs-track');
  if ($track.length) {
    var el = $track.get(0);
    var $prev = $('.js-docs-prev');
    var $next = $('.js-docs-next');
    var $dots = $('.js-docs-dots');

    function cardStep() {
      var card = el.querySelector('.doc');
      if (!card) return el.clientWidth;
      var gap = parseInt(getComputedStyle(el).columnGap || '28', 10) || 28;
      return card.offsetWidth + gap;
    }
    function activeIndex() {
      return Math.round(el.scrollLeft / cardStep());
    }

    /* Un dot por card; click navega a esa card. */
    var $docs = $track.find('.doc');
    $docs.each(function (i) {
      $('<button>', {
        type: 'button',
        'class': 'team__dot',
        'aria-label': 'Ir a la tarjeta ' + (i + 1)
      })
        .on('click', function () { el.scrollTo({ left: i * cardStep(), behavior: 'smooth' }); })
        .appendTo($dots);
    });
    var $dotEls = $dots.children();

    function syncControls() {
      var maxScroll = el.scrollWidth - el.clientWidth;
      $prev.prop('disabled', el.scrollLeft <= 1);
      $next.prop('disabled', el.scrollLeft >= maxScroll - 1);
      var idx = activeIndex();
      $dotEls.each(function (i) { $(this).toggleClass('is-active', i === idx); });
    }
    $track.on('scroll', syncControls);
    $(window).on('resize', syncControls);
    syncControls();

    $next.on('click', function () { el.scrollBy({ left:  cardStep(), behavior: 'smooth' }); });
    $prev.on('click', function () { el.scrollBy({ left: -cardStep(), behavior: 'smooth' }); });
  }

  /* ----- Popover del Step 1 (canales de agendamiento) -----
     Trigger: click sobre el link "siguientes canales" o sobre el icono "i".
     El hover lo maneja CSS (:hover sobre .step__text-row). El click alterna
     la clase .is-open en el popover para "fijarlo" abierto y permitir clic
     en sus links. Cierre: click fuera, Escape o nuevo click en el trigger. */
  $('.js-step-popover-toggle').on('click', function (e) {
    e.preventDefault(); e.stopPropagation();
    var $wrap = $(this).closest('.js-step-popover-wrap');
    var $pop  = $wrap.find('.step-popover');
    var open  = $pop.hasClass('is-open');
    // cierro otros popovers abiertos
    $('.step-popover.is-open').not($pop).removeClass('is-open');
    $('.js-step-popover-toggle').not(this).attr('aria-expanded', 'false');
    if (open) {
      $pop.removeClass('is-open');
      $wrap.find('.js-step-popover-toggle').attr('aria-expanded', 'false');
    } else {
      $pop.addClass('is-open');
      $wrap.find('.js-step-popover-toggle').attr('aria-expanded', 'true');
    }
  });
  /* Click fuera cierra todos */
  $(document).on('click', function (e) {
    if (!$(e.target).closest('.js-step-popover-wrap').length) {
      $('.step-popover.is-open').removeClass('is-open');
      $('.js-step-popover-toggle').attr('aria-expanded', 'false');
    }
  });
  /* Escape cierra todos */
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      $('.step-popover.is-open').removeClass('is-open');
      $('.js-step-popover-toggle').attr('aria-expanded', 'false');
    }
  });

  /* =======================================================================
     CONEXIÓN BACKEND (dev WordPress)
     Los CTAs "Agendar cita" hoy son enlaces ancla (#agenda). Cuando exista
     el destino real (formulario / modal / página de agenda de WP), conectar
     aquí: redirigir, abrir modal (Contact Form 7 / Gravity Forms) o AJAX REST.
     ======================================================================= */
  $('a[href="#agenda"], .cta-b__actions a').on('click', function (e) {
    // TODO (dev): reemplazar el scroll por la acción real de agendamiento.
    // e.preventDefault(); window.location.href = '/agendar-cita';
  });

});
