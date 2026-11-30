(() => {
  const supported = ['pl', 'en', 'de'];
  const url = new URL(location.href);
  const page = document.documentElement.lang;
  const explicit = url.searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem('spotkajmy-landing-language'); } catch {}
  const browser = (navigator.languages || [navigator.language]).map(tag => tag.split('-')[0].toLowerCase());
  const preferred = supported.includes(saved) ? saved : (browser.find(lang => supported.includes(lang)) || 'en');
  const chosen = supported.includes(explicit) ? explicit : (page === 'pl' ? preferred : page);
  if (chosen !== page) {
    url.pathname = '/spotkajmy-sie/' + (chosen === 'pl' ? '' : chosen + '/');
    url.searchParams.set('lang', chosen);
    location.replace(url.href);
    return;
  }
  try { localStorage.setItem('spotkajmy-landing-language', chosen); } catch {}
})();
