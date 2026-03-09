(function (global) {
  "use strict";

  // Very small jQuery-style wrapper providing just enough features
  // for our demo plugins (ready, each, on, addClass, removeClass, data).

  function JQ(elements) {
    this.elements = Array.prototype.slice.call(elements || []);
    this.length = this.elements.length;
  }

  JQ.prototype.each = function (callback) {
    this.elements.forEach(function (el, i) {
      callback.call(el, i, el);
    });
    return this;
  };

  JQ.prototype.on = function (eventName, selectorOrHandler, handler) {
    // .on('click', handler)
    if (typeof selectorOrHandler === "function") {
      handler = selectorOrHandler;
      this.elements.forEach(function (el) {
        el.addEventListener(eventName, handler);
      });
      return this;
    }

    // Simple delegated events: .on('click', '.child', handler)
    var selector = selectorOrHandler;
    this.elements.forEach(function (root) {
      root.addEventListener(eventName, function (e) {
        var possibleTargets = root.querySelectorAll(selector);
        for (var i = 0; i < possibleTargets.length; i++) {
          if (possibleTargets[i] === e.target || possibleTargets[i].contains(e.target)) {
            handler.call(possibleTargets[i], e);
            break;
          }
        }
      });
    });
    return this;
  };

  JQ.prototype.addClass = function (className) {
    return this.each(function () {
      this.classList.add(className);
    });
  };

  JQ.prototype.removeClass = function (className) {
    return this.each(function () {
      this.classList.remove(className);
    });
  };

  JQ.prototype.data = function (key) {
    if (!this.elements[0]) return undefined;
    return this.elements[0].dataset[key] || this.elements[0].getAttribute("data-" + key);
  };

  function $(selector) {
    // DOM ready: $(fn)
    if (typeof selector === "function") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", selector);
      } else {
        selector();
      }
      return;
    }

    // Element or NodeList passed directly
    if (selector instanceof Element || selector === window || selector === document) {
      return new JQ([selector]);
    }

    if (selector instanceof NodeList || Array.isArray(selector)) {
      return new JQ(selector);
    }

    // CSS selector
    return new JQ(document.querySelectorAll(selector));
  }

  $.fn = JQ.prototype;

  global.$ = global.jQuery = $;
})(window);

