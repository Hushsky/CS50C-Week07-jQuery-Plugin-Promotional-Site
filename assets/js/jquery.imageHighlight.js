(function ($) {
  "use strict";

  /**
   * Image highlight jQuery-style plugin.
   *
   * Adds an overlay with a caption on hover/focus to each <figure>.
   *
   * Usage:
   *   $('.js-image-highlight').imageHighlight();
   */
  $.fn.imageHighlight = function () {
    return this.each(function () {
      var container = this;
      var figures = container.querySelectorAll("figure");

      figures.forEach(function (figure) {
        // Skip if already enhanced
        if (figure.querySelector(".ih-overlay")) return;

        var overlay = document.createElement("div");
        overlay.className = "ih-overlay";

        var captionWrap = document.createElement("div");
        captionWrap.className = "ih-caption";

        var label = document.createElement("div");
        label.className = "ih-label";
        label.innerHTML = '<span class="ih-label-dot"></span>Image Highlight';

        var captionText = document.createElement("div");
        captionText.textContent =
          figure.getAttribute("data-caption") || "Highlighted image";

        captionWrap.appendChild(label);
        captionWrap.appendChild(captionText);
        overlay.appendChild(captionWrap);
        figure.appendChild(overlay);

        figure.addEventListener("mouseenter", function () {
          figure.classList.add("ih-active");
        });
        figure.addEventListener("mouseleave", function () {
          figure.classList.remove("ih-active");
        });
        figure.addEventListener("focusin", function () {
          figure.classList.add("ih-active");
        });
        figure.addEventListener("focusout", function () {
          figure.classList.remove("ih-active");
        });
      });
    });
  };
})(jQuery);

