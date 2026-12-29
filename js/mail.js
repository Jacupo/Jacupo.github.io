// The email address is not written anywhere in the pages, so programs that
// collect addresses from the web do not find it. It is put together here,
// in the visitor's browser, from two separate pieces.
document.querySelectorAll('a[data-u][data-d]').forEach(function (a) {
  var addr = a.dataset.u + '\u0040' + a.dataset.d;
  a.href = 'mai' + 'lto:' + addr + (a.dataset.s ? '?subject=' + encodeURIComponent(a.dataset.s) : '');
  var shown = a.querySelector('.addr');
  if (shown) shown.textContent = addr;
});
