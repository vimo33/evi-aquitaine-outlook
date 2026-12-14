const { perspectives, reports } = window.eviPilot;

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

const controls = document.getElementById('public-roles');
const intro = document.getElementById('public-perspective');
const board = document.getElementById('public-assessments');
const prompts = new Map();

for (const {id, name, summary, concern, outlook, confidence, detail_url} of reports) {
  const card = node('article', '', 'connection');
  const levels = node('dl', '', 'rating-strip');
  for (const [key, value] of [['Assessment', concern], ['June outlook', outlook], ['Confidence', confidence]]) {
    const pair = node('div');
    const descriptor = node('dd');
    const level = node('span', value, 'pill');
    if (key !== 'Confidence') level.dataset.level = value;
    descriptor.append(level);
    pair.append(node('dt', key), descriptor);
    levels.append(pair);
  }
  const prompt = node('p', '', 'evidence-meta');
  prompts.set(id, prompt);
  const link = node('a', 'Read full assessment →', 'full-report-link');
  link.href = detail_url;
  link.setAttribute('aria-label', `Read the full ${name} assessment`);
  card.append(node('h3', name), levels, node('p', summary), prompt, link);
  board.append(card);
}

function switchPerspective(name) {
  const perspective = perspectives[name];
  intro.textContent = perspective.introduction;
  for (const [id, prompt] of prompts) prompt.textContent = perspective.prompts[id];
  for (const button of controls.children) button.setAttribute('aria-pressed', String(button.textContent === name));
}

for (const name of Object.keys(perspectives)) {
  const button = node('button', name);
  button.type = 'button';
  button.addEventListener('click', () => switchPerspective(name));
  controls.append(button);
}
const perspectiveLinks = {
  ngo: 'NGO leaders',
  evi: 'EVI staff',
  authorities: 'Regional authorities',
  researchers: 'Researchers',
};
const requestedPerspective = new URLSearchParams(window.location.search).get('perspective');
switchPerspective(Object.hasOwn(perspectiveLinks, requestedPerspective) ? perspectiveLinks[requestedPerspective] : 'NGO leaders');
