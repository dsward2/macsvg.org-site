// open the page menu on wide screens, and show where the current page is in it
(function () {
  var menu = document.querySelector('.menu');
  if (window.matchMedia('(min-width: 761px)').matches) menu.open = true;
  menu.querySelectorAll('a').forEach(function (link) {
    if (link.getAttribute('href') !== location.pathname) return;
    link.style.fontWeight = '700';
    for (var node = link.parentElement; node && node !== menu; node = node.parentElement) {
      if (node.tagName === 'DETAILS') node.open = true;
    }
  });
})();
