'use strict';
const input = document.querySelector('#filter');
const sections = Array.from(document.querySelectorAll('.body section:not(#contact)'));
const feedback = document.querySelector('#feedback');
const clean = text => text.toLowerCase().normalize('NFKD').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const words = text => clean(text).split(' ').map(t => t.replace(/s$/, '')).filter(Boolean);
function filterGuide() {
  const terms = words(input.value);
  let n = 0;
  for (const section of sections) {
    let matches = 0;
    for (const row of section.querySelectorAll('details')) {
      const text = clean(row.textContent + ' ' + section.querySelector('h2').textContent);
      row.hidden = !terms.every(t => text.includes(t));
      if (!row.hidden) matches++;
    }
    section.hidden = !matches;
    n += matches;
  }
  document.querySelector('#empty').hidden = n !== 0;
  feedback.textContent = terms.length ? n + (n === 1 ? ' matching question' : ' matching questions') : '';
}
function clearSearch() {
  input.value = '';
  filterGuide();
}
input.addEventListener('input', filterGuide);
document.querySelector('#reset').addEventListener('click', () => { clearSearch(); input.focus(); });
for (const link of document.querySelectorAll('aside a')) link.addEventListener('click', clearSearch);
window.addEventListener('hashchange', () => {
  const target = sections.find(s => '#' + s.id === location.hash);
  if (target && target.hidden) { clearSearch(); target.scrollIntoView(); }
});
document.querySelector('.find').hidden = false;
filterGuide();
