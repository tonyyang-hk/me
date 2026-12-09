// Progressive enhancement: all publication entries remain visible without JavaScript.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
}
const entries = [...document.querySelectorAll('.publication-entry')];
const counter = document.querySelector('#pub-count');
document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visible = 0;
    entries.forEach(entry => {
      const year = Number(entry.dataset.year);
      const show = filter === 'all' || (filter === 'earlier' ? year <= 2024 : year === Number(filter));
      entry.hidden = !show;
      if (show) visible++;
    });
    document.querySelectorAll('.filter-button').forEach(b => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    if (counter) counter.textContent = `Showing ${visible} publication${visible === 1 ? '' : 's'}`;
  });
});
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
