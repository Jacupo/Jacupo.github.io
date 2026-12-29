var DEFAULT = 'New purple';
var SCHEMES = [
  ['Red',            '#d7000f', '#a8000c', '#ff6a00', '#fff5f5', '#ffffff', '#d7000f'],
  ['Burgundy',       '#7a1630', '#5a0f22', '#d98a00', '#fbf3f5', '#ffffff', '#7a1630'],
  ['Orange',         '#d95a00', '#b04800', '#1f6fd0', '#fff6ee', '#ffffff', '#c45100'],
  ['Mustard',        '#a87400', '#855b00', '#d7000f', '#fdf8ea', '#ffffff', '#8f6200'],
  ['Brown',          '#6b4226', '#4f301b', '#e07b00', '#f9f4f0', '#ffffff', '#6b4226'],
  ['Olive',          '#5c6b1e', '#444f15', '#e07b00', '#f6f8ec', '#ffffff', '#55631b'],
  ['Dark green',     '#0f6b4a', '#0a4d35', '#e89b00', '#f1f9f5', '#ffffff', '#0f6b4a'],
  ['Emerald',        '#0a8f5b', '#076b44', '#ff6a00', '#effaf5', '#ffffff', '#08794d'],
  ['Mint',           '#b7ebca', '#93dbb0', '#8a5cd6', '#f1fbf5', '#12301f', '#0f6b4a'],
  ['Teal',           '#0b6e7c', '#084f59', '#ff7a45', '#eff9fa', '#ffffff', '#0b6e7c'],
  ['Azure',          '#0b78c4', '#085c97', '#ff6a00', '#eff7fd', '#ffffff', '#0a6cb0'],
  ['Royal blue',     '#1f4fd8', '#173ba6', '#ff6a00', '#f1f5fe', '#ffffff', '#1f4fd8'],
  ['Navy blue',      '#12356b', '#0b2447', '#ff8a00', '#f2f6fc', '#ffffff', '#12356b'],
  ['Violet',         '#5b3fa8', '#432c80', '#ff6a00', '#f6f2fd', '#ffffff', '#5b3fa8'],
  ['Lavender',       '#cfb1fa', '#b893f2', '#1f9e7f', '#f8f3ff', '#2a1750', '#5b3fa8'],
  ['New purple',     '#4c226d', '#37184e', '#e89b00', '#f7f2fa', '#ffffff', '#4c226d'],
  ['Dark plum',      '#662a7e', '#4c1f5e', '#e89b00', '#f8f2fa', '#ffffff', '#662a7e'],
  ['Plum',           '#7a2a7d', '#5b1f5e', '#e89b00', '#faf2fa', '#ffffff', '#7a2a7d'],
  ['Magenta',        '#b0186b', '#861251', '#1f6fd0', '#fdf1f7', '#ffffff', '#b0186b'],
  ['Graphite',       '#3a3f47', '#262a30', '#ff6a00', '#f4f5f6', '#ffffff', '#3a3f47'],
  ['Black',          '#1a1a1a', '#000000', '#d7000f', '#f4f4f4', '#ffffff', '#1a1a1a'],
  ['Black and lavender', '#1a1a1a', '#000000', '#8a5cd6', '#f6f2fd', '#ffffff', '#1a1a1a']
];
function applyScheme(name) {
  var s = SCHEMES.filter(function (x) { return x[0] === name; })[0] || SCHEMES[0];
  var r = document.documentElement.style;
  r.setProperty('--red', s[1]); r.setProperty('--red-dark', s[2]); r.setProperty('--orange', s[3]);
  r.setProperty('--tint', s[4]); r.setProperty('--on', s[5]); r.setProperty('--red-text', s[6]);
  var c = [1, 3, 5].map(function (i) { var v = parseInt(s[3].substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  r.setProperty('--on-accent', 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.3 ? '#2a1c00' : '#ffffff');
  var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', s[1]);
  return s[0];
}
var current = DEFAULT;
try { current = localStorage.getItem('scheme') || DEFAULT; } catch (e) {}
current = applyScheme(current);
document.addEventListener('DOMContentLoaded', function () {
  var box = document.getElementById('schemes');
  if (!box) return;
  SCHEMES.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button'; b.title = s[0]; b.setAttribute('aria-label', 'Colour scheme: ' + s[0]);
    b.style.background = 'linear-gradient(135deg, ' + s[1] + ' 0 62%, ' + s[3] + ' 62%)';
    b.setAttribute('aria-pressed', s[0] === current);
    b.addEventListener('click', function () {
      current = applyScheme(s[0]);
      try { localStorage.setItem('scheme', current); } catch (e) {}
      box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var n = document.getElementById('scheme-name'); if (n) n.textContent = current;
    });
    box.appendChild(b);
  });
  var n = document.getElementById('scheme-name'); if (n) n.textContent = current;
});
