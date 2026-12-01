const projects = [
  {name:"Home Assistant", org:"home-assistant", initials:"HA", language:"Python", interest:"Infrastructure", time:"medium", desc:"Make homes smarter, more private, and genuinely yours.", stars:"79k", repo:"https://github.com/home-assistant/core", issues:"https://github.com/home-assistant/core/labels/good%20first%20issue"},
  {name:"MDN Web Docs", org:"mdn", initials:"MD", language:"JavaScript", interest:"Education", time:"small", desc:"Help make the web platform understandable for everyone.", stars:"9k", repo:"https://github.com/mdn/content", issues:"https://github.com/mdn/content/labels/good%20first%20issue"},
  {name:"Rustlings", org:"rust-lang", initials:"R", language:"Rust", interest:"Education", time:"small", desc:"Small exercises to get you comfortable with Rust.", stars:"55k", repo:"https://github.com/rust-lang/rustlings", issues:"https://github.com/rust-lang/rustlings/issues"},
  {name:"Open Food Facts", org:"openfoodfacts", initials:"OF", language:"TypeScript", interest:"Climate & data", time:"medium", desc:"Build a free, open database of food products worldwide.", stars:"3k", repo:"https://github.com/openfoodfacts", issues:"https://github.com/openfoodfacts/openfoodfacts-server/issues"},
  {name:"p5.js", org:"processing", initials:"P5", language:"JavaScript", interest:"Web & design", time:"medium", desc:"Make coding accessible for artists, designers, and beginners.", stars:"22k", repo:"https://github.com/processing/p5.js", issues:"https://github.com/processing/p5.js/labels/good%20first%20issue"},
  {name:"Cal.com", org:"calcom", initials:"CC", language:"TypeScript", interest:"Web & design", time:"large", desc:"Give people control over their calendars and their time.", stars:"33k", repo:"https://github.com/calcom/cal.com", issues:"https://github.com/calcom/cal.com/issues"},
  {name:"Django", org:"django", initials:"DJ", language:"Python", interest:"Developer tools", time:"large", desc:"Keep the web framework for perfectionists with deadlines thriving.", stars:"82k", repo:"https://github.com/django/django", issues:"https://code.djangoproject.com/query?status=!closed&keywords=~easy-pickings"},
  {name:"Go", org:"golang", initials:"GO", language:"Go", interest:"Developer tools", time:"large", desc:"Improve the language and tools that power modern software.", stars:"125k", repo:"https://github.com/golang/go", issues:"https://github.com/golang/go/labels/HelpWanted"},
  {name:"Wagtail", org:"wagtail", initials:"W", language:"Python", interest:"Accessibility", time:"medium", desc:"Make content management elegant, powerful, and inclusive.", stars:"17k", repo:"https://github.com/wagtail/wagtail", issues:"https://github.com/wagtail/wagtail/labels/good%20first%20issue"},
  {name:"Ruby on Rails", org:"rails", initials:"R", language:"Ruby", interest:"Developer tools", time:"large", desc:"Shape the future of the web with a framework that stays human.", stars:"56k", repo:"https://github.com/rails/rails", issues:"https://github.com/rails/rails/issues"},
  {name:"BorgBackup", org:"borgbackup", initials:"BB", language:"Python", interest:"Infrastructure", time:"medium", desc:"Protect data with deduplicating, encrypted backups.", stars:"11k", repo:"https://github.com/borgbackup/borg", issues:"https://github.com/borgbackup/borg/labels/good%20first%20issue"},
  {name:"A11y Project", org:"a11yproject", initials:"A11Y", language:"JavaScript", interest:"Accessibility", time:"small", desc:"A community-driven effort to make web accessibility easier.", stars:"5k", repo:"https://github.com/a11yproject/a11yproject.com", issues:"https://github.com/a11yproject/a11yproject.com/issues"}
];

const els = {grid: document.querySelector('#project-grid'), empty: document.querySelector('#empty-state'), language: document.querySelector('#language'), interest: document.querySelector('#interest'), time: document.querySelector('#time'), label: document.querySelector('#result-label'), count: document.querySelector('#project-count')};
const timeRank = {small: 1, medium: 2, large: 3};

function matches(project) {
  const language = els.language.value, interest = els.interest.value, time = els.time.value;
  const signals = [language !== 'any' && project.language === language, interest !== 'any' && project.interest === interest, time !== 'any' && timeRank[project.time] <= timeRank[time]];
  const score = signals.filter(Boolean).length;
  return {project, score};
}

function card({project, score}) {
  const fit = score ? `${score}/${els.time.value === 'any' && els.language.value === 'any' && els.interest.value === 'any' ? 0 : 3} signals` : 'explore';
  return `<article class="card"><div class="card-top"><div class="avatar">${project.initials}</div><span class="fit">${fit}</span></div><h3>${project.name}</h3><p>${project.desc}</p><div class="tags"><span class="tag">${project.language}</span><span class="tag">★ ${project.stars}</span><span class="tag">${project.time === 'small' ? 'quick win' : project.time === 'medium' ? 'weekend-sized' : 'deep dive'}</span></div><div class="card-links"><a href="${project.repo}" target="_blank" rel="noreferrer">Repository ↗</a><a href="${project.issues}" target="_blank" rel="noreferrer">Find an issue ↗</a></div></article>`;
}

function render() {
  const ranked = projects.map(matches).sort((a,b) => b.score - a.score || a.project.name.localeCompare(b.project.name));
  const filtered = ranked.filter(item => item.score > 0 || [els.language.value, els.interest.value, els.time.value].every(v => v === 'any'));
  els.grid.innerHTML = filtered.map(card).join('');
  els.empty.hidden = filtered.length > 0;
  els.label.textContent = `${filtered.length} match${filtered.length === 1 ? '' : 'es'}`;
  els.count.textContent = projects.length;
}
[els.language, els.interest, els.time].forEach(el => el.addEventListener('change', render));
render();
