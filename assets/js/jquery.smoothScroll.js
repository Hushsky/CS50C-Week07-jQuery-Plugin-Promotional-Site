(function ($) {
  "use strict";

  /**
   * Simple smooth-scroll jQuery-style plugin.
   *
   * Usage:
   *   $('.main-nav a').smoothScroll();
   */
  $.fn.smoothScroll = function (options) {
    var settings = options || {};
    var offset = typeof settings.offset === "number" ? settings.offset : 0;

    return this.each(function () {
      this.addEventListener("click", function (e) {
        var href = this.getAttribute("href") || "";
        if (!href || href.charAt(0) !== "#") return;

        var target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        var targetTop = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
          top: targetTop,
          behavior: "smooth",
        });
      });
    });
  };
})(jQuery);

