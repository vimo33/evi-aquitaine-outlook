'use strict';
(() => {
  const SVG = 'http://www.w3.org/2000/svg';

  // The mark, drawn exactly as on the website: stacked tidal contours that form a globe.
  function drawMark(svg) {
    svg.setAttribute('viewBox', '-31 -31 62 62');
    if (!svg.hasAttribute('role')) svg.setAttribute('aria-hidden', 'true');
    for (let i = -5; i <= 5; i++) {
      const path = document.createElementNS(SVG, 'path');
      const radius = 27 * Math.sqrt(1 - (i / 5.55) ** 2);
      const pts = [];
      for (let j = 0; j <= 60; j++) {
        const t = j / 30 - 1, x = radius * t;
        const y = 4.65 * i + Math.sin(t * 3.7 - i * 0.17) * Math.cos(t * 1.57) * (6 - 0.62 * Math.abs(i));
        pts.push((j ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2));
      }
      path.setAttribute('d', pts.join(''));
      svg.append(path);
    }
  }
  document.querySelectorAll('.tides').forEach(drawMark);

  // Copy buttons
  const toast = document.getElementById('toast');
  let timer;
  function say(text) {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 1800);
  }
  async function copy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      say(label + ' copied');
    } catch (e) {
      say('Copying is blocked here. Select the text instead.');
    }
  }
  document.querySelectorAll('[data-copy]').forEach(btn => {
    const box = btn.closest('.copy');
    const text = box.querySelector('p').textContent.trim();
    const small = box.querySelector('small');
    if (/^(Short|Long)$/.test(small.textContent)) small.textContent += ', ' + text.split(/\s+/).length + ' words';
    btn.addEventListener('click', () => copy(text, 'Text'));
  });

  // Colours
  const colours = [
    ['Night', '#092625', 'Header, dark sections'],
    ['Ink', '#102e2b', 'Text on light'],
    ['Pine line', '#11483e', 'Drawings on light'],
    ['Paper', '#f8f6ee', 'Page background'],
    ['Field', '#ebe9db', 'Opening section'],
    ['Sage tint', '#e5ebe2', 'Quiet sections'],
    ['Pale sage', '#d0e9da', 'Drawings on dark'],
    ['Sun', '#ffc16b', 'Buttons, accent on dark'],
    ['Copper', '#9d4021', 'Labels, emphasis on light'],
  ];
  const sw = document.getElementById('swatches');
  for (const [name, hex, use] of colours) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.setAttribute('aria-label', 'Copy ' + name + ' ' + hex);
    b.innerHTML = '<i style="background:' + hex + '"></i><b>' + name + '</b><code>' + hex + '</code><span>' + use + '</span>';
    b.addEventListener('click', () => copy(hex, hex));
    sw.append(b);
  }

  // Contrast, by the WCAG relative luminance formula
  const lum = hex => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hexOf = name => colours.find(c => c[0] === name)[1];
  const pairs = [
    ['Ink', 'Paper', 'Running text'],
    ['Copper', 'Paper', 'Labels and emphasis'],
    ['Copper', 'Field', 'Labels on the opening section'],
    ['Ink', 'Sage tint', 'Running text on quiet sections'],
    ['Paper', 'Night', 'Running text on dark'],
    ['Sun', 'Night', 'Labels and emphasis on dark'],
    ['Night', 'Sun', 'Button text'],
  ];
  const tbody = document.querySelector('#contrast tbody');
  for (const [fg, bg, use] of pairs) {
    const r = ratio(hexOf(fg), hexOf(bg));
    const tr = document.createElement('tr');
    tr.innerHTML = '<td><span class="chip" style="color:' + hexOf(fg) + ';background:' + hexOf(bg) + '">' + fg + ' on ' + bg + '</span></td>' +
      '<td class="num">' + r.toFixed(1) + ' to 1</td><td class="wrap">' + use + '</td>';
    tbody.append(tr);
  }

  // The sixteen drawings
  const drawings = [
    ['01-story', 'A planet listening', 'Who notices the first sign of change?'],
    ['02-map', 'A bend in the river', 'Where should we go back?'],
    ['03-network', 'A shared interest', 'Who else is working on this?'],
    ['04-forum', 'A seat at the table', 'What can we do together that none of us could do alone?'],
    ['05-outlook', 'The next horizon', 'What could change over the coming year?'],
    ['06-participate', 'Six roots, one tree', 'Where does your experience enter the picture?'],
    ['07-ngo', 'Upstream knowledge', 'What might another field tell you about your own?'],
    ['08-residents', 'A familiar walk', 'What changed on the way there?'],
    ['09-researchers', 'The passage', 'Did fewer fish pass, or did we observe them differently?'],
    ['10-authorities', 'The crossing', 'Can people actually make the journey again?'],
    ['11-support', 'A second season', 'What becomes possible when someone can return?'],
    ['12-staff', 'The watch', 'Which unanswered question needs attention next?'],
    ['13-edition', 'An open season', 'What brings you back between editions?'],
    ['14-method', 'The lens', 'How much can we conclude from what we have seen?'],
    ['15-standard', 'A shared baseline', 'What can we compare fairly?'],
    ['16-about', 'The years inside a tree', 'What does a landscape remember?'],
  ];
  const grid = document.getElementById('drawings');
  for (const [file, name, question] of drawings) {
    const f = document.createElement('figure');
    f.innerHTML = '<img loading="lazy" width="384" height="384" data-file="' + file + '" src="art/' + file + '-paper.svg" alt="Line drawing: ' + name + '">' +
      '<figcaption><b>' + name + '</b><span>' + question + '</span></figcaption>';
    grid.append(f);
  }
  const paperBtn = document.getElementById('on-paper'), pineBtn = document.getElementById('on-pine');
  function ground(pine) {
    grid.classList.toggle('pine', pine);
    grid.querySelectorAll('img').forEach(img => { img.src = 'art/' + img.dataset.file + (pine ? '-pine' : '-paper') + '.svg'; });
    paperBtn.setAttribute('aria-pressed', String(!pine));
    pineBtn.setAttribute('aria-pressed', String(pine));
  }
  paperBtn.addEventListener('click', () => ground(false));
  pineBtn.addEventListener('click', () => ground(true));

  // Mark the part in view in the header
  const links = [...document.querySelectorAll('.mast nav a[href^="#"]')];
  const parts = links.map(a => document.querySelector(a.getAttribute('href')));
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) links.forEach(a => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)));
    }, { rootMargin: '-45% 0px -50% 0px' });
    parts.forEach(p => seen.observe(p));
  }
})();
