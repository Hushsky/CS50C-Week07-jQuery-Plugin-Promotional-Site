(function (global) {
  "use strict"; // Enforce stricter parsing and error handling in JavaScript

  // Constructor function used to wrap one or more DOM elements in our tiny jQuery-like object
  function JQ(elements) {
    this.elements = Array.prototype.slice.call(elements || []); // Convert NodeList/array-like to a real array
    this.length = this.elements.length; // Keep track of how many elements are wrapped
  }

  // Iterate over every element in the wrapped set and call the callback with it
  JQ.prototype.each = function (callback) {
    this.elements.forEach(function (el, i) {
      callback.call(el, i, el); // Call the callback with 'this' set to the element
    });
    return this; // Return the wrapper so calls can be chained
  };

  // Attach event listeners to all wrapped elements (simple version of jQuery.on)
  JQ.prototype.on = function (eventName, selectorOrHandler, handler) {
    // Case 1: direct event binding with signature .on('click', handler)
    if (typeof selectorOrHandler === "function") {
      handler = selectorOrHandler; // The second argument is the handler function
      this.elements.forEach(function (el) {
        el.addEventListener(eventName, handler); // Attach listener directly to each element
      });
      return this; // Allow method chaining
    }

    // Case 2: basic delegated events with signature .on('click', '.child', handler)
    var selector = selectorOrHandler; // CSS selector string for delegated elements
    this.elements.forEach(function (root) {
      // Listen for the event on the root element
      root.addEventListener(eventName, function (e) {
        var possibleTargets = root.querySelectorAll(selector); // All potential matching descendants
        for (var i = 0; i < possibleTargets.length; i++) {
          // If the event target is or is inside one of the matching elements, call the handler
          if (possibleTargets[i] === e.target || possibleTargets[i].contains(e.target)) {
            handler.call(possibleTargets[i], e); // Set 'this' to the matching element when calling handler
            break; // Stop after the first match
          }
        }
      });
    });
    return this; // Allow method chaining
  };

  // Add a CSS class to all wrapped elements
  JQ.prototype.addClass = function (className) {
    return this.each(function () {
      this.classList.add(className); // Add the class using the standard classList API
    });
  };

  // Remove a CSS class from all wrapped elements
  JQ.prototype.removeClass = function (className) {
    return this.each(function () {
      this.classList.remove(className); // Remove the class using the standard classList API
    });
  };

  // Read a data-* attribute from the first wrapped element
  JQ.prototype.data = function (key) {
    if (!this.elements[0]) return undefined; // If there are no elements, return undefined
    // Try dataset API first, then fall back to getAttribute
    return this.elements[0].dataset[key] || this.elements[0].getAttribute("data-" + key);
  };

  // Main $ function which creates a new JQ wrapper or sets up a DOM-ready callback
  function $(selector) {
    // Allow passing a function for DOM-ready usage: $(function() { ... });
    if (typeof selector === "function") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", selector); // Defer until DOM is ready
      } else {
        selector(); // Run immediately if DOM is already ready
      }
      return; // Nothing to wrap in this usage
    }

    // If a single DOM element (or window / document) is passed, wrap it directly
    if (selector instanceof Element || selector === window || selector === document) {
      return new JQ([selector]); // Wrap the one element in an array
    }

    // If a NodeList or an array is passed, wrap all of them
    if (selector instanceof NodeList || Array.isArray(selector)) {
      return new JQ(selector); // Wrap the collection as-is
    }

    // Otherwise treat the argument as a CSS selector string and query the document
    return new JQ(document.querySelectorAll(selector)); // Wrap all matched elements
  }

  // Make instance methods accessible via $.fn just like in jQuery
  $.fn = JQ.prototype;

  // Expose $ and jQuery on the global object so other scripts and plugins can use them
  global.$ = global.jQuery = $;
})(window); // Immediately invoke the function, passing in the window object

