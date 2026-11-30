(() => {
  const key = 'spotkajmy-theme';
  const themes = ['light', 'dark'];
  const labels = {
    pl: {light:'Włącz jasny motyw', dark:'Włącz ciemny motyw'},
    en: {light:'Switch to light theme', dark:'Switch to dark theme'},
    de: {light:'Helles Design aktivieren', dark:'Dunkles Design aktivieren'}
  };
  const root = document.documentElement;
  const icons = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="moon" d="M20.1 14.2a8.5 8.5 0 0 1-10.3-10.3A8.5 8.5 0 1 0 20.1 14.2Z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>';

  let hasPreference = false;
  function updateLinks() {
    if (!hasPreference) return;
    for (const link of document.querySelectorAll('a[data-app-link],a[data-theme-link]')) {
      const url = new URL(link.href);
      url.searchParams.set('theme',root.dataset.theme);
      link.href = url.href;
    }
  }
  function apply(theme) {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#20131d' : '#fbf3ea';
    updateLinks();
    document.querySelectorAll('app-theme').forEach(control => control.update?.());
  }
  function remember(theme) {
    hasPreference = true;
    try {localStorage.setItem(key,theme);} catch {}
  }
  const explicit = new URL(location.href).searchParams.get('theme');
  let saved;
  try {saved = localStorage.getItem(key);} catch {}
  hasPreference = themes.includes(saved);
  if (themes.includes(explicit)) remember(explicit);
  apply(themes.includes(explicit) ? explicit : themes.includes(saved) ? saved : 'light');

  class AppTheme extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      this.button = document.createElement('button');
      this.button.type = 'button';
      this.button.className = 'theme-toggle';
      this.button.innerHTML = icons;
      this.button.onclick = () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        remember(next);
        apply(next);
        const url = new URL(location.href);
        if (url.searchParams.has('theme')) {
          url.searchParams.set('theme',next);
          history.replaceState(history.state,'',url);
        }
      };
      this.append(this.button);
      this.update();
    }
    update() {
      if (!this.button) return;
      const copy = labels[root.lang.split('-')[0]] ?? labels.en;
      const action = root.dataset.theme === 'dark' ? copy.light : copy.dark;
      this.button.title = action;
      this.button.setAttribute('aria-label',action);
    }
  }
  customElements.define('app-theme',AppTheme);
  addEventListener('storage',event => {
    if (event.key === key || event.key === null) {
      hasPreference = themes.includes(event.newValue);
      apply(hasPreference ? event.newValue : 'light');
    }
  });
  // The public invitation page and the installed app are on different origins.
  document.addEventListener('DOMContentLoaded',updateLinks,{once:true});
})();
