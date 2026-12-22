// ============================================================
//  FIRST DOWN — Hell/Dunkel für alle Seiten (Lernen, Karriere, NFL-Woche)
//  Gemerkt unter mfhfb:theme, gilt damit im ganzen MFHFB HQ
// ============================================================
document.addEventListener('click', e => {
  if (!e.target.closest('[data-theme-btn]')) return;
  const root = document.documentElement;
  const cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = cur === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('mfhfb:theme', next); } catch (er) {}
});
