(function ($) {
  "use strict"; // Use strict mode to catch common mistakes

  /**
   * Image highlight jQuery-style plugin.
   *
   * Enhances a container so that each <figure> inside it
   * shows an overlay with a caption on hover or focus.
   *
   * Usage example:
   *   $('.js-image-highlight').imageHighlight();
   */
  $.fn.imageHighlight = function () {
    // Apply behavior to each matched container element
    return this.each(function () {
      var container = this; // The current container element (e.g. the gallery grid)
      var figures = container.querySelectorAll("figure"); // All figures inside the container

      // Loop over each figure and attach overlay and events
      figures.forEach(function (figure) {
        // If the figure already has an overlay, do not duplicate it
        if (figure.querySelector(".ih-overlay")) return; // Skip figures that were already processed

        // Create the main overlay element that sits on top of the image
        var overlay = document.createElement("div"); // New <div> element for overlay
        overlay.className = "ih-overlay"; // Assign CSS class used for styling

        // Create a wrapper for the caption text inside the overlay
        var captionWrap = document.createElement("div"); // <div> to group label and caption
        captionWrap.className = "ih-caption"; // Assign styling class

        // Create the label row that shows "Image Highlight" and a small dot
        var label = document.createElement("div"); // <div> for label text row
        label.className = "ih-label"; // CSS class for label styling
        label.innerHTML = '<span class="ih-label-dot"></span>Image Highlight'; // Dot indicator plus text

        // Create the actual caption text node shown under the label
        var captionText = document.createElement("div"); // <div> for caption content
        captionText.textContent =
          figure.getAttribute("data-caption") || "Highlighted image"; // Prefer custom caption from data-caption, fall back to generic text

        // Assemble caption markup inside overlay
        captionWrap.appendChild(label); // Put label inside caption wrapper
        captionWrap.appendChild(captionText); // Put caption text under label
        overlay.appendChild(captionWrap); // Place caption wrapper into the overlay
        figure.appendChild(overlay); // Attach overlay to the figure in the DOM

        // Add mouse and focus events to toggle the "ih-active" class on the figure
        figure.addEventListener("mouseenter", function () {
          figure.classList.add("ih-active"); // Show overlay when mouse enters the figure
        });
        figure.addEventListener("mouseleave", function () {
          figure.classList.remove("ih-active"); // Hide overlay when mouse leaves
        });
        figure.addEventListener("focusin", function () {
          figure.classList.add("ih-active"); // Show overlay when the figure (or its children) receives focus
        });
        figure.addEventListener("focusout", function () {
          figure.classList.remove("ih-active"); // Hide overlay when focus moves away
        });
      });
    });
  };
})(jQuery); // Immediately run the plugin factory with our jQuery-like object

