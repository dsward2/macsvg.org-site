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
  document.querySelectorAll('iframe.svg, object.svg').forEach(function (frame) {
    frame.addEventListener('load', function () { fit(frame); });
    if (frame.contentDocument && frame.contentDocument.readyState === 'complete') fit(frame);
  });
})();
