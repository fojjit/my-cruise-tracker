'use strict';
const input = document.querySelector('#filter');
const sections = Array.from(document.querySelectorAll('.body section:not(#contact)'));
const feedback = document.querySelector('#feedback');
const clean = text => text.toLowerCase().normalize('NFKD').replace(/[’']/g, '').replace(/wi[ -]?fi/g, 'wifi').replace(/[^a-z0-9]+/g, ' ').trim();
const words = text => clean(text).split(' ').map(t => t.replace(/s$/, '')).filter(Boolean);
function includesTerms(text, terms) {
  const tokens = clean(text).split(' ');
  return terms.every(t => tokens.some(word => word.startsWith(t)));
}
function filterGuide() {
  const terms = words(input.value);
  const hasSpecificQuestion = terms.length >= 2 && sections.some(section =>
    Array.from(section.querySelectorAll('summary')).some(q => includesTerms(q.textContent, terms)));
  let n = 0;
  for (const section of sections) {
    let matches = 0;
    for (const row of section.querySelectorAll('details')) {
      const elements = hasSpecificQuestion ? [row.querySelector('summary')] : [section.querySelector('h2'), ...row.children];
      row.hidden = !includesTerms(elements.map(el => el.textContent).join(' '), terms);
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
