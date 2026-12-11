// Runs before first paint: restores theme, flags JS for the redaction reveal,
// and queues Vercel Analytics calls until its script loads. External file so the CSP needs no 'unsafe-inline'.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try { root.dataset.theme = localStorage.getItem('theme') || 'dark'; } catch (_) {}
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
})();
