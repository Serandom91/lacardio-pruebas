/* =========================================================================
   LaCardio · Plantilla Especialidad OPCIÓN A — interacciones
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

    // Cierra el resto (acordeón de un solo panel abierto)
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

  /* =======================================================================
     CONEXIÓN BACKEND (dev WordPress)
     Los CTAs "Agendar cita" hoy son enlaces ancla (#agenda). Cuando exista
     el destino real (formulario / modal / página de agenda de WP), conectar
     aquí: redirigir, abrir modal (Contact Form 7 / Gravity Forms) o AJAX REST.
     ======================================================================= */
  $('a[href="#agenda"], .cta-a__actions a').on('click', function (e) {
    // TODO (dev): reemplazar el scroll por la acción real de agendamiento.
    // e.preventDefault(); window.location.href = '/agendar-cita';
  });

});
