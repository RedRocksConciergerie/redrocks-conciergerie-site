// Met à jour l'année et la date des pages légales (script externe pour rester
// compatible avec une Content-Security-Policy stricte : script-src 'self').
(function () {
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
  var d = document.getElementById('d');
  if (d) d.textContent = new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' });
})();
