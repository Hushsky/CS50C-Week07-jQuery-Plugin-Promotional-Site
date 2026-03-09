// Initialize plugins once the DOM is ready
$(function () {
  // Plugin 1: smooth scrolling for header nav links
  $(".main-nav a").smoothScroll({
    offset: 72, // match approximate header height
  });

  // Add a simple "active" state to show which section is in view
  var navLinks = document.querySelectorAll(".main-nav a");
  var sections = Array.prototype.map.call(navLinks, function (link) {
    var id = link.getAttribute("href") || "";
    return document.querySelector(id);
  });

  function updateActiveNav() {
    var scrollPos = window.pageYOffset;
    var activeIndex = 0;

    sections.forEach(function (section, index) {
      if (!section) return;
      var top = section.offsetTop - 100;
      if (scrollPos >= top) {
        activeIndex = index;
      }
    });

    navLinks.forEach(function (link, i) {
      if (i === activeIndex) {
        link.classList.add("is-active");
      } else {
        link.classList.remove("is-active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();

  // Plugin 2: image highlight effect for the gallery
  $(".js-image-highlight").imageHighlight();
});

