// Wrap behavior in a DOM-ready handler so code runs after the page is fully parsed
$(function () {
  // Enable smooth scrolling on all navigation links in the header
  $(".main-nav a").smoothScroll({
    offset: 72, // Offset scroll position by roughly the header height so content is not hidden
  });

  // Query all navigation links so we can highlight the one for the section in view
  var navLinks = document.querySelectorAll(".main-nav a"); // NodeList of <a> elements in the navigation

  // Build an array of corresponding section elements for each navigation link
  var sections = Array.prototype.map.call(navLinks, function (link) {
    var id = link.getAttribute("href") || ""; // Read the href attribute, which looks like "#intro"
    return document.querySelector(id); // Find the section whose id matches the href
  });

  // Function that updates which navigation link is marked as "active" based on scroll position
  function updateActiveNav() {
    var scrollPos = window.pageYOffset; // Current vertical scroll position of the window
    var activeIndex = 0; // Default to the first section as active

    // Walk through each section to decide which one is currently closest to the top
    sections.forEach(function (section, index) {
      if (!section) return; // If this nav item does not have a section, skip it
      var top = section.offsetTop - 100; // Vertical position of section, adjusted for header height
      if (scrollPos >= top) {
        activeIndex = index; // Update active index when scroll has passed this section top
      }
    });

    // Add or remove the "is-active" class on each navigation link
    navLinks.forEach(function (link, i) {
      if (i === activeIndex) {
        link.classList.add("is-active"); // Highlight the link for the active section
      } else {
        link.classList.remove("is-active"); // Remove highlight from non-active links
      }
    });
  }

  // Listen for scroll events so we can keep the active state in sync while the user scrolls
  window.addEventListener("scroll", updateActiveNav); // Call updateActiveNav() whenever the page scrolls

  // Run once on page load so the correct nav item is active even before any scrolling
  updateActiveNav();

  // Activate the custom imageHighlight plugin on the gallery container
  $(".js-image-highlight").imageHighlight(); // Enhances each figure with overlay and caption on hover/focus
});

