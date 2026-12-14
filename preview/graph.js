(() => {
  const root = document.querySelector('[data-evi-graph]');
  if (!root) return;

  const { reports, dependencies, evidence, monitoring = [] } = window.eviPilot;
  const names = new Map(reports.map((report) => [report.id, report.name]));
  const reportsById = new Map(reports.map((report) => [report.id, report]));
  const W = 860;
  const H = 530;
  const nodes = reports.map((r) => ({
    variable_id: r.id,
    degree: dependencies.filter((edge) => edge.originating_pillar === r.id || edge.connected_pillars.includes(r.id)).length,
  }));
  // A pathway can affect multiple pillars. Every branch opens the same source record.
  const links = dependencies.flatMap((edge) => edge.connected_pillars.map((target) => ({
    from: edge.originating_pillar, to: target, record: edge, cross_system: true,
  })));
  const layout = window.eviForce.createLayout(nodes, links, { width: W, height: H });
  const horizontalExtent = Math.max(...layout.nodes.map((n) => Math.abs(n.x - W / 2) + n.r));
  const spread = Math.min(1.55, (W / 2 - 90) / horizontalExtent);
  for (const point of layout.nodes) point.x = W / 2 + (point.x - W / 2) * spread;
  const monitoringPoints = monitoring.map((record) => {
    const parent = layout.byId.get(record.parent_pillar);
    const dx = parent.x - W / 2;
    const dy = parent.y - H / 2;
    const distance = Math.hypot(dx, dy) || 1;
    const offset = parent.r + 77;
    return {
      record, parent,
      x: Math.max(36, Math.min(W - 36, parent.x + dx / distance * offset)),
      y: Math.max(35, Math.min(H - 24, parent.y + dy / distance * offset + (dy > 0 ? 28 : 0))),
    };
  });

  function node(tag, text = '', className = '') {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  const canvas = node('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const stage = node('div', '', 'evi-graph-stage');
  const picker = node('div', '', 'evi-graph-paths');
  const buttons = new Map();
  const dialog = node('dialog', '', 'evi-graph-dialog');
  const body = node('div', '', 'evi-graph-dialog-body');
  const close = node('button', '×', 'evi-graph-close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close details');
  close.addEventListener('click', () => dialog.close());
  dialog.setAttribute('aria-labelledby', 'evi-graph-dialog-title');
  dialog.append(close, body);
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
  stage.append(canvas);
  root.append(stage, picker, dialog);
  const legend = document.getElementById('graph-legend');
  if (legend) {
    const levels = new Set(reports.map((report) => report.concern));
    for (const level of ['Critical', 'High', 'Moderate', 'Low']) {
      if (!levels.has(level)) continue;
      const item = node('span', '', 'legend-item');
      item.append(node('span', '', `legend-${level.toLowerCase()}`), document.createTextNode(`${level} concern`));
      legend.append(item);
    }
    if (monitoring.length) {
      const item = node('span', '', 'legend-item');
      item.append(node('span', '', 'legend-monitoring'), document.createTextNode('Proposed monitoring'));
      legend.append(item);
    }
  }

  function label(edge) {
    return `${names.get(edge.originating_pillar)} → ${edge.connected_pillars.map((id) => names.get(id)).join(', ')}`;
  }

  function button(labelText, onClick, className = '') {
    const control = node('button', labelText, className);
    control.type = 'button';
    control.addEventListener('click', onClick);
    return control;
  }

  function openDialog(kicker, title) {
    const heading = node('h2', title);
    heading.id = 'evi-graph-dialog-title';
    body.replaceChildren(node('p', kicker, 'evi-graph-kicker'), heading);
    if (!dialog.open) dialog.showModal();
    close.focus();
  }

  function article(labelText, text) {
    const section = node('section', '', 'evi-graph-field');
    section.append(node('h3', labelText), node('p', text));
    return section;
  }

  function openPillar(id) {
    const report = reportsById.get(id);
    openDialog('Pillar assessment', report.name);
    const ratings = node('dl', '', 'evi-graph-ratings');
    for (const [key, value] of [['Assessment', report.concern], ['June outlook', report.outlook], ['Confidence', report.confidence]]) {
      const pair = node('div');
      pair.append(node('dt', key), node('dd', value));
      ratings.append(pair);
    }
    body.append(ratings);
    const description = report.summary || report.sections?.Assessment.split(/\n\s*\n/)[1];
    if (description) body.append(node('p', description, 'evi-graph-overview'));
    if (report.detail_url || report.pdf) {
      const link = node('a', report.detail_url ? 'Read the full assessment →' : 'Read the pillar PDF ↗', 'evi-graph-pdf');
      link.href = report.detail_url || report.pdf;
      body.append(link);
    }
    const localMonitoring = monitoring.filter((record) => record.parent_pillar === id);
    if (localMonitoring.length) {
      const choices = node('div', '', 'evi-graph-dialog-links');
      for (const record of localMonitoring) choices.append(button(record.name, () => openMonitoring(record)));
      body.append(node('h3', 'Proposed monitoring'), choices);
    }
    const related = dependencies.filter((edge) => edge.originating_pillar === id || edge.connected_pillars.includes(id));
    body.append(node('h3', 'Related pathways'));
    const paths = node('div', '', 'evi-graph-dialog-links');
    for (const edge of related) paths.append(button(label(edge), () => openEdge(edge)));
    body.append(paths);
  }

  function appendSources(ids) {
    const sourceList = node('ul', '', 'evi-graph-sources');
    for (const id of ids) {
      const record = evidence[id];
      if (!record || !/^https?:\/\//i.test(record.source_url)) continue;
      const item = node('li');
      const link = node('a', `${id} · ${record.source_title}`);
      link.href = record.source_url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.append(link);
      sourceList.append(item);
    }
    if (sourceList.childElementCount) body.append(node('h3', 'Original sources'), sourceList);
  }

  function openMonitoring(record) {
    openDialog(`Proposed monitoring · ${record.node_id}`, record.name);
    body.append(
      node('p', record.status, 'evi-graph-kicker'),
      article('Where', record.location),
      article('What to track', record.recurring_question),
      article('When to check', record.check_frequency),
      article('When to escalate', record.escalation_trigger),
    );
    const inputs = node('ul', '', 'evi-graph-sources');
    for (const input of record.potential_evidence) inputs.append(node('li', input));
    body.append(node('h3', 'Candidate evidence'), inputs);
    appendSources(record.pilot_evidence_ids);
    const choices = node('div', '', 'evi-graph-dialog-links');
    for (const id of [record.parent_pillar, ...record.connected_pillars]) {
      choices.append(button(`Open ${names.get(id)}`, () => openPillar(id)));
    }
    body.append(choices);
  }

  function openEdge(edge) {
    openDialog(`Relationship ${edge.dependency_id}`, label(edge));
    body.append(
      article('Pathway', edge.pathway),
      article('What the evidence supports', edge.evidence_status),
      article('Where', edge.geography),
      article('What to check next', edge.next_test),
    );
    appendSources(edge.evidence_ids);
    const navigation = node('div', '', 'evi-graph-dialog-links');
    for (const id of [edge.originating_pillar, ...edge.connected_pillars]) {
      navigation.append(button(`Open ${names.get(id)}`, () => openPillar(id)));
    }
    body.append(navigation);
  }

  let activePath = null;
  let focusedPillar = null;
  const pathsByPair = new Map();
  for (const link of layout.links) {
    const key = [link.from, link.to].sort().join(':');
    if (!pathsByPair.has(key)) pathsByPair.set(key, []);
    pathsByPair.get(key).push(link);
  }
  // MPS draws quadratic arcs and samples the same curve for picking.
  const curves = [...pathsByPair.values()].flatMap((pair) => pair.map((link, index) => {
    const { s, t } = link;
    const dx = t.x - s.x;
    const dy = t.y - s.y;
    const distance = Math.hypot(dx, dy) || 1;
    const flip = link.from < link.to ? 1 : -1;
    const offset = (pair.length === 1 ? 22 : 42 * (index - (pair.length - 1) / 2)) * flip;
    const start = { x: s.x + dx / distance * s.r, y: s.y + dy / distance * s.r };
    const end = { x: t.x - dx / distance * (t.r + 4), y: t.y - dy / distance * (t.r + 4) };
    return { ...link, start, end, control: { x: (s.x + t.x) / 2 - dy / distance * offset, y: (s.y + t.y) / 2 + dx / distance * offset } };
  }));

  function draw() {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    for (const curve of curves) {
      const { start, end, control, record } = curve;
      const active = activePath === record.dependency_id || (focusedPillar && [curve.from, curve.to].includes(focusedPillar));
      ctx.strokeStyle = active ? '#0f5f4a' : activePath || focusedPillar ? '#ccd9d2' : '#72988b';
      ctx.lineWidth = active ? 3 : 1.6;
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.quadraticCurveTo(control.x, control.y, end.x, end.y);
      ctx.stroke();
      const angle = Math.atan2(end.y - control.y, end.x - control.x);
      ctx.beginPath();
      ctx.moveTo(end.x - 9 * Math.cos(angle - 0.45), end.y - 9 * Math.sin(angle - 0.45));
      ctx.lineTo(end.x, end.y);
      ctx.lineTo(end.x - 9 * Math.cos(angle + 0.45), end.y - 9 * Math.sin(angle + 0.45));
      ctx.stroke();
    }
    ctx.setLineDash([4, 6]);
    for (const { parent, x, y } of monitoringPoints) {
      ctx.strokeStyle = focusedPillar === parent.variable_id ? '#175e81' : '#94b5bf';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(parent.x, parent.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  function edgeAt(event) {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    let closest = null;
    let best = 10;
    for (const curve of curves) {
      for (let step = 0; step <= 32; step++) {
        const t = step / 32;
        const u = 1 - t;
        const px = (u * u * curve.start.x + 2 * u * t * curve.control.x + t * t * curve.end.x) * rect.width / W;
        const py = (u * u * curve.start.y + 2 * u * t * curve.control.y + t * t * curve.end.y) * rect.height / H;
        const distance = Math.hypot(px - x, py - y);
        if (distance < best) { best = distance; closest = curve.record; }
      }
    }
    return closest;
  }

  function highlightPath(id) {
    if (activePath === id) return;
    activePath = id;
    canvas.style.cursor = id ? 'pointer' : 'default';
    for (const [key, item] of buttons) item.classList.toggle('is-highlighted', key === id);
    draw();
  }

  canvas.addEventListener('pointermove', (event) => highlightPath(edgeAt(event)?.dependency_id || null));
  canvas.addEventListener('pointerleave', () => highlightPath(null));
  canvas.addEventListener('click', (event) => {
    const edge = edgeAt(event);
    if (edge) {
      buttons.get(edge.dependency_id)?.focus({ preventScroll: true });
      openEdge(edge);
    }
  });

  for (const graphNode of layout.nodes) {
    const report = reportsById.get(graphNode.variable_id);
    const control = button('', () => openPillar(report.id), 'evi-graph-node');
    control.setAttribute('aria-label', `${report.name}, ${report.concern} concern`);
    control.dataset.concern = report.concern;
    control.style.left = `${100 * graphNode.x / W}%`;
    control.style.top = `${100 * graphNode.y / H}%`;
    const marker = node('span', '', 'evi-graph-dot');
    marker.style.setProperty('--size', `${Math.round(graphNode.r * 1.45)}px`);
    control.append(marker, node('span', report.name, 'evi-graph-label'));
    for (const event of ['pointerenter', 'focus']) control.addEventListener(event, () => { focusedPillar = report.id; draw(); });
    for (const event of ['pointerleave', 'blur']) control.addEventListener(event, () => { focusedPillar = null; draw(); });
    stage.append(control);
  }

  picker.append(node('h3', 'Relationship register'));
  for (const edge of dependencies) {
    const control = button('', () => openEdge(edge), 'evi-graph-path');
    control.append(node('span', label(edge)), node('span', '↗'));
    control.dataset.path = edge.dependency_id;
    buttons.set(edge.dependency_id, control);
    for (const event of ['pointerenter', 'focus']) control.addEventListener(event, () => highlightPath(edge.dependency_id));
    for (const event of ['pointerleave', 'blur']) control.addEventListener(event, () => highlightPath(null));
    picker.append(control);
  }
  if (monitoringPoints.length) picker.append(node('h3', 'Proposed monitoring', 'evi-graph-monitor-heading'));
  for (const { record, x, y } of monitoringPoints) {
    const marker = button('', () => openMonitoring(record), 'evi-graph-node evi-graph-monitor');
    marker.setAttribute('aria-label', `Proposed monitoring: ${record.name}`);
    marker.title = record.name;
    marker.style.left = `${100 * x / W}%`;
    marker.style.top = `${100 * y / H}%`;
    marker.append(node('span', record.node_id.slice(-2), 'evi-monitor-dot'));
    stage.append(marker);
    const control = button('', () => openMonitoring(record), 'evi-graph-path');
    control.append(node('span', record.name), node('span', `◇ ${record.node_id.slice(-2)}`));
    picker.append(control);
  }
  new ResizeObserver(draw).observe(stage);
  draw();
})();
