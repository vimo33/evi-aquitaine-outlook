window.eviForce = (() => {
// Force layout reused from MPS Risk Maps, app/src/lib/force.js.
// A small force layout for at most a few dozen nodes. Deliberately not a library:
// the whole app is one self-contained file that opens from disk, and 46 nodes do not
// need a quadtree.
//
// Radius comes from DEGREE, never from status (§11). Colour already carries status,
// so if size repeated it the map would shout the same thing twice and the
// system-crossing nodes — the ones the product exists to surface — would stop
// standing out.

function radiusOf(degree, maxDegree) {
  const t = maxDegree > 0 ? degree / maxDegree : 0;
  return 7 + Math.sqrt(t) * 23;
}

function createLayout(nodes, edges, { width, height }) {
  const maxDegree = Math.max(1, ...nodes.map((n) => n.degree || 0));
  const byId = new Map();
  // Deterministic start: a golden-angle spiral, so the same data always settles the
  // same way and a screenshot taken twice is the same screenshot.
  const state = nodes.map((n, i) => {
    const a = i * 2.39996;
    const r = 18 * Math.sqrt(i + 1);
    const node = {
      ...n,
      x: width / 2 + Math.cos(a) * r,
      y: height / 2 + Math.sin(a) * r,
      vx: 0, vy: 0,
      r: radiusOf(n.degree || 0, maxDegree),
    };
    byId.set(n.variable_id, node);
    return node;
  });

  const links = edges
    .map((e) => ({ ...e, s: byId.get(e.from), t: byId.get(e.to) }))
    .filter((l) => l.s && l.t);

  // Cross-system links are drawn a touch longer so the three systems separate enough
  // to be readable, but never so long that the crossings stop being visible.
  const rest = (l) => (l.cross_system ? 190 : 120);

  function step(alpha) {
    for (const n of state) { n.vx *= 0.82; n.vy *= 0.82; }

    for (let i = 0; i < state.length; i++) {
      for (let j = i + 1; j < state.length; j++) {
        const a = state[i], b = state[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) { dx = (i % 3) - 1 || 0.6; dy = (j % 3) - 1 || 0.4; d2 = dx * dx + dy * dy; }
        const d = Math.sqrt(d2);
        const push = (2600 * alpha) / d2;
        const ux = dx / d, uy = dy / d;
        a.vx -= ux * push; a.vy -= uy * push;
        b.vx += ux * push; b.vy += uy * push;
        const overlap = a.r + b.r + 10 - d;
        if (overlap > 0) {
          const c = overlap * 0.28;
          a.vx -= ux * c; a.vy -= uy * c;
          b.vx += ux * c; b.vy += uy * c;
        }
      }
    }

    for (const l of links) {
      const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y;
      const d = Math.hypot(dx, dy) || 1;
      const k = ((d - rest(l)) / d) * 0.035 * alpha * (l.strength === 'high' ? 1.5 : l.strength === 'low' ? 0.6 : 1);
      l.s.vx += dx * k; l.s.vy += dy * k;
      l.t.vx -= dx * k; l.t.vy -= dy * k;
    }

    for (const n of state) {
      n.vx += (width / 2 - n.x) * 0.0022 * alpha;
      n.vy += (height / 2 - n.y) * 0.0022 * alpha;
      n.x += n.vx; n.y += n.vy;
      const m = n.r + 46;
      n.x = Math.max(m, Math.min(width - m, n.x));
      n.y = Math.max(m + 10, Math.min(height - m, n.y));
    }
  }

  // Settle before first paint: the graph should be composed when it appears, not
  // wriggle its way into place while someone is trying to read it.
  for (let i = 0; i < 320; i++) step(Math.max(0.12, 1 - i / 320));
  fit();

  // The simulation settles at whatever scale its forces balance at, which on a wide
  // screen leaves the whole argument pooled in the middle with the canvas empty
  // around it. Fitting afterwards is the honest fix: relative positions are what the
  // forces decided, absolute scale is a display matter.
  function fit() {
    const pad = 96;
    const minX = Math.min(...state.map((n) => n.x - n.r));
    const maxX = Math.max(...state.map((n) => n.x + n.r));
    const minY = Math.min(...state.map((n) => n.y - n.r));
    const maxY = Math.max(...state.map((n) => n.y + n.r));
    const k = Math.min((width - pad * 2) / Math.max(1, maxX - minX), (height - pad * 2) / Math.max(1, maxY - minY));
    // Only ever spread out. Scaling down would shrink nodes' spacing below the
    // collision radius the layout just enforced.
    const s = Math.max(1, Math.min(k, 2.4));
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    for (const n of state) {
      n.x = width / 2 + (n.x - cx) * s;
      n.y = height / 2 + (n.y - cy) * s;
    }
  }

  return { nodes: state, links, byId, maxDegree, step, fit };
}

function nodeAt(nodes, x, y) {
  for (let i = nodes.length - 1; i >= 0; i--) {
    const n = nodes[i];
    if ((x - n.x) ** 2 + (y - n.y) ** 2 <= (n.r + 4) ** 2) return n;
  }
  return null;
}

return { createLayout };
})();
