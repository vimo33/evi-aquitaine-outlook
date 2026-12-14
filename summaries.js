const perspectives = {
  'NGO leaders': {
    introduction: 'Use the summaries to identify observations that could change a judgment. The prompts point to places and outcomes where local knowledge can help.',
    prompts: [
      'Where did prolonged heat prevent access to cooling or care?',
      'Which refuges stayed wet or connected as nearby streams lost flow?',
      'Where did forest or ground cover fail to re-establish after fire or flooding?',
      'Where have juvenile fish or access to spawning habitat changed?',
      'Which dated observations could clarify how contamination moves away from a known local source?',
      'Which named oyster-growing sites experienced losses, and which cohorts were affected?',
      'Where did respiratory symptoms or smoke exposure persist after the main plume cleared?',
      'Who remained outside warning, return, or rehousing arrangements and for how long?',
    ],
  },
  'EVI staff': {
    introduction: 'Use the June outlook and confidence to decide which risks call for closer monitoring or a focused inquiry.',
    prompts: [
      'Check spring soil moisture, crop establishment, and tested care-access backups.',
      'Compare recharge and local visible flow with seasonal benchmarks before irrigation demand rises.',
      'Track whether recurring erosion or failed establishment limits recovery after winter rain.',
      'Prioritize comparable older-fish returns and juvenile evidence in the Adour corridor.',
      'Seek follow-up exposure measurements where precautions or remediation are already in place.',
      'Track new-cohort survival and repeated post-rain shellfish alerts.',
      'Compare future smoke episodes with monitoring coverage and reported respiratory demand.',
      'Check whether documented plans and regulatory notices lead to verified corrective action.',
    ],
  },
  'Regional authorities': {
    introduction: 'Start with the affected functions and the checks that would clarify the reach of protective measures.',
    prompts: [
      'Test continuity of cooling access, care services, and road crossings under comparable stress.',
      'Review where supply contingencies and flow support are available, along with ecological outcomes downstream.',
      'Check whether forest recovery and runoff controls are working at repeat-disturbed sites.',
      'Verify access to critical migration and spawning reaches and the timing of flow support.',
      'Follow up on exposure precautions and verify corrective controls using independent measurements.',
      'Compare water-quality responses and continuity of shellfish harvest under comparable rainfall.',
      'Review near-source monitoring and warning coverage for people most exposed during smoke episodes.',
      'Check documented corrective closure, funded prevention works, and continuity during a comparable event.',
    ],
  },
  Researchers: {
    introduction: 'Start with the largest measurement gaps. Comparable sampling, periods, and geography are especially important where confidence is Low.',
    prompts: [
      'Link heat and soil-moisture measures to observed service or crop outcomes at the same scale.',
      'Match gauge levels and observations of visible flow with biological measures and utility records.',
      'Use repeat plots and comparable runoff observations to test soil and vegetation recovery.',
      'Match passage windows, operating status, and life stages before comparing years or rivers.',
      'Compare equivalent sample matrices and sampling periods, and report applicable thresholds separately.',
      'Compare like-for-like cohorts, station coverage, and the objectives of each monitoring network.',
      'Compare hourly and daily concentrations separately and check how coverage affects exposure inference.',
      'Distinguish documented actions from independently verified implementation and outcomes.',
    ],
  },
};

const assessments = [
  ['Climate', 'High', 'High', 'Moderate', 'Repeated heat exposure, extensive climate-sensitive crop production, and flood-related service disruptions make substantial harm credible. Recovery and response capacity vary by place.'],
  ['Fresh Water', 'Moderate', 'Moderate', 'Moderate', 'Some small waterways crossed crisis-flow thresholds and groundwater recovery was uneven. Water-supply buffers protected some users, while ecological outcomes remain less well measured.'],
  ['Soil and Land', 'Moderate', 'Moderate', 'Low', 'Large fires damaged productive forest and dry heat impaired crops. The persistence of soil disturbance and failure of vegetation to recover remain uncertain.'],
  ['Living Systems', 'High', 'High', 'Low', 'Weak returns of older migratory fish across several Adour rivers raise concern about reproduction. Passage and recruitment vary by species, river, and life stage.'],
  ['Chemical Pollution', 'Moderate', 'Moderate', 'Low', 'Local contamination and targeted precautions warrant follow-up. Current exposure across the region and the effectiveness of recent corrective controls remain uncertain.'],
  ['Marine', 'Moderate', 'Moderate', 'Low', 'High young-oyster mortality at monitored Arcachon parks warrants follow-up. Impacts on commercial stocks and comparable current conditions in several southern units remain uncertain.'],
  ['Air', 'Moderate', 'Moderate', 'Moderate', 'Wildfire smoke caused very high short-lived particle levels at monitored locations. The reach of exposure near the fires and chronic local industrial exposure are less certain.'],
  ['Governance', 'Moderate', 'Moderate', 'Low', 'Authorities mobilized emergency response and took regulatory action. Evidence on the reach and verified completion of corrective measures remains uneven.'],
];

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

const controls = document.getElementById('public-roles');
const intro = document.getElementById('public-perspective');
const board = document.getElementById('public-assessments');
const prompts = [];

for (const [name, concern, outlook, confidence, description] of assessments) {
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
  prompts.push(prompt);
  card.append(node('h3', name), levels, node('p', description), prompt);
  board.append(card);
}

function switchPerspective(name) {
  const perspective = perspectives[name];
  intro.textContent = perspective.introduction;
  prompts.forEach((prompt, i) => { prompt.textContent = perspective.prompts[i]; });
  for (const button of controls.children) button.setAttribute('aria-pressed', String(button.textContent === name));
}

for (const name of Object.keys(perspectives)) {
  const button = node('button', name);
  button.type = 'button';
  button.addEventListener('click', () => switchPerspective(name));
  controls.append(button);
}
switchPerspective('NGO leaders');
