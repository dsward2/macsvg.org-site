// Embedded SVG documents: scale them to their frame, and make their links
// open in the page rather than inside the frame.
(function () {
  var base = document.documentElement.dataset.base || '';
  var moved = { '/user-guide/macsvg-user-interface/svg-attributes/':
                '/user-guide/macsvg-user-interface/svg-attributes-and-editors/' };
  function fit(frame) {
    var doc = frame.contentDocument;
    var root = doc && doc.documentElement;
    if (!root || root.localName !== 'svg') return;
    if (!root.getAttribute('viewBox')) {
      var width = parseFloat(root.getAttribute('width')), height = parseFloat(root.getAttribute('height'));
      if (!width || !height) return;
      root.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    }
    root.setAttribute('width', '100%');
    root.setAttribute('height', '100%');
    doc.querySelectorAll('a').forEach(function (link) {
      var href = link.getAttribute('href') || link.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
      var local = href && href.match(/^https?:\/\/(?:www\.)?macsvg\.org(\/.*)?$/);
      if (local) {
        var path = local[1] || '/';
        link.removeAttributeNS('http://www.w3.org/1999/xlink', 'href');
        link.setAttribute('href', base + (moved[path] || path));
      }
      link.setAttribute('target', '_top');
    });
  }
  // "Reduce motion": when the visitor asks for less motion, show animated SVG pictures as stills.
  // The picture is fetched, its animation and script elements are removed, and the still copy is shown
  // in its place. Call macsvgFreezeAnimations() to do this whatever the setting is.
  function freezeAnimations() {
    function still(url, show) {
      fetch(url).then(function (response) { return response.text(); }).then(function (text) {
        var doc = new DOMParser().parseFromString(text, 'image/svg+xml');
        if (doc.querySelector('parsererror')) return;
        var moving = doc.querySelectorAll('animate, animateTransform, animateMotion, animateColor, set, script');
        if (!moving.length) return;
        moving.forEach(function (node) { node.remove(); });
        doc.querySelectorAll('*').forEach(function (node) {
          Array.prototype.slice.call(node.attributes).forEach(function (attribute) {
            if (/^on/i.test(attribute.name)) node.removeAttribute(attribute.name);
          });
        });
        var blob = new Blob([new XMLSerializer().serializeToString(doc)], { type: 'image/svg+xml' });
        show(URL.createObjectURL(blob));
      }).catch(function () {});
    }
    document.querySelectorAll('img').forEach(function (image) {
      var source = image.getAttribute('src') || '';
      if (/\.svg(\?.*)?$/i.test(source)) still(image.src, function (url) { image.src = url; });
    });
    document.querySelectorAll('object.svg').forEach(function (frame) {
      var source = frame.getAttribute('data') || '';
      if (/\.svg(\?.*)?$/i.test(source)) still(frame.data, function (url) { frame.data = url; });
    });
  }
  window.macsvgFreezeAnimations = freezeAnimations;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    freezeAnimations();
  }

  document.querySelectorAll('iframe.svg, object.svg').forEach(function (frame) {
    frame.addEventListener('load', function () { fit(frame); });
    if (frame.contentDocument && frame.contentDocument.readyState === 'complete') fit(frame);
  });
})();
