(function ($) {
  "use strict"; // Enable strict mode for safer JavaScript

  /**
   * Simple smooth-scroll jQuery-style plugin.
   *
   * Usage example:
   *   $('.main-nav a').smoothScroll();
   */
  $.fn.smoothScroll = function (options) {
    var settings = options || {}; // Options object provided by caller or empty object
    var offset = typeof settings.offset === "number" ? settings.offset : 0; // How many pixels above the target to stop scrolling

    // Apply behavior to each element in the jQuery-style collection
    return this.each(function () {
      // Add a click listener directly on the link element
      this.addEventListener("click", function (e) {
        var href = this.getAttribute("href") || ""; // Read the href attribute such as "#intro"
        if (!href || href.charAt(0) !== "#") return; // Ignore links that do not point to an in-page anchor

        var target = document.querySelector(href); // Look up the element whose id matches the href
        if (!target) return; // If there is no matching element, do nothing

        e.preventDefault(); // Stop the browser from jumping instantly to the anchor

        // Calculate the vertical position we want to scroll to
        var targetTop = target.getBoundingClientRect().top + window.pageYOffset - offset; // Element's top relative to document minus the offset

        // Smoothly scroll the window to the desired position
        window.scrollTo({
          top: targetTop, // Vertical scroll destination
          behavior: "smooth", // Request smooth animated scrolling
        });
      });
    });
  };
})(jQuery); // Immediately invoke the factory function, passing in our tiny jQuery implementation

