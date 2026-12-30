(function(){
  function applyTheme(mode){
    var light = mode === 'light';
    var root = document.documentElement;
    root.classList.toggle('light', light);
    root.style.colorScheme = light ? 'light' : 'dark';
    var lightButton = document.getElementById('theme-light');
    var darkButton = document.getElementById('theme-dark');
    if (lightButton) {
      lightButton.classList.toggle('active', light);
      lightButton.setAttribute('aria-pressed', String(light));
    }
    if (darkButton) {
      darkButton.classList.toggle('active', !light);
      darkButton.setAttribute('aria-pressed', String(!light));
    }
  }
  window.setPortfolioTheme = applyTheme;
  function restoreTheme(){
    var saved = null;
    try { saved = localStorage.getItem('portfolio-theme'); } catch (_) {}
    applyTheme(saved === 'light' ? 'light' : 'dark');
  }
  restoreTheme();
  document.addEventListener('DOMContentLoaded', restoreTheme);
  window.addEventListener('pageshow', restoreTheme);
  document.addEventListener('click', function(event){
    var button = event.target.closest && event.target.closest('#theme-light, #theme-dark');
    if (!button) return;
    var mode = button.id === 'theme-light' ? 'light' : 'dark';
    applyTheme(mode);
    try { localStorage.setItem('portfolio-theme', mode); } catch (_) {}
  });
})();
