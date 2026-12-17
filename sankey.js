// Pure SVG Interactive Sankey Engine (zero external dependencies)
// Computes clean multi-column node heights, ribbon Bézier paths, and interactive upstream/downstream highlighting.

window.renderSankey = function renderSankey(containerEl, dataset, themePalette, onHover) {
  const width = Math.max(1060, containerEl.clientWidth || 1100);
  const height = 560;
  const padTop = 46;
  const padBottom = 28;
  const padLeft = 16;
  const padRight = 258;
  const nodeWidth = 18;
  const nodeGap = 26;

  const numCols = dataset.columns.length;
  const colSpacing = (width - padLeft - padRight - nodeWidth) / (numCols - 1);

  // Clone nodes and compute totals
  const nodesMap = {};
  const cols = Array.from({ length: numCols }, () => []);

  dataset.nodes.forEach((n) => {
    const copy = { ...n, inSum: 0, outSum: 0, inLinks: [], outLinks: [] };
    nodesMap[n.id] = copy;
    cols[n.col].push(copy);
  });

  const links = dataset.links.map((l, idx) => {
    const s = nodesMap[l.source];
    const t = nodesMap[l.target];
    const link = { ...l, idx, sourceNode: s, targetNode: t };
    s.outSum += l.value;
    t.inSum += l.value;
    s.outLinks.push(link);
    t.inLinks.push(link);
    return link;
  });

  Object.values(nodesMap).forEach((n) => {
    n.value = Math.max(n.inSum, n.outSum);
  });

  // Compute global scale (px per unit) so all columns fit cleanly
  const availH = height - padTop - padBottom;
  let pxPerUnit = Infinity;
  cols.forEach((colNodes) => {
    const sumVal = colNodes.reduce((acc, n) => acc + n.value, 0);
    const totalGaps = Math.max(0, colNodes.length - 1) * nodeGap;
    const scale = (availH - totalGaps) / Math.max(sumVal, 1e-6);
    if (scale < pxPerUnit) pxPerUnit = scale;
  });

  // Position nodes vertically (centered per column, min height 14px so labels breathe)
  cols.forEach((colNodes, cIdx) => {
    const totalNodesH = colNodes.reduce((acc, n) => acc + Math.max(14, n.value * pxPerUnit), 0);
    const totalH = totalNodesH + Math.max(0, colNodes.length - 1) * nodeGap;
    let y = padTop + (availH - totalH) / 2;
    const x = padLeft + cIdx * colSpacing;

    colNodes.forEach((n) => {
      n.x = x;
      n.y = y;
      n.h = Math.max(14, n.value * pxPerUnit);
      n.w = nodeWidth;
      n.outOffset = 0;
      n.inOffset = 0;
      y += n.h + nodeGap;
    });

    // Enforce minimum 34px vertical spacing between label centers so small nodes never touch
    for (let i = 0; i < colNodes.length; i++) {
      colNodes[i].labelY = colNodes[i].y + colNodes[i].h / 2;
      if (i > 0 && colNodes[i].labelY - colNodes[i - 1].labelY < 34) {
        colNodes[i].labelY = colNodes[i - 1].labelY + 34;
      }
    }
  });

  // Sort links within each node by target/source Y to minimize crossings
  Object.values(nodesMap).forEach((n) => {
    n.outLinks.sort((a, b) => a.targetNode.y - b.targetNode.y);
    n.inLinks.sort((a, b) => a.sourceNode.y - b.sourceNode.y);
  });

  // Compute ribbon coordinates
  links.forEach((l) => {
    const s = l.sourceNode;
    const t = l.targetNode;
    const thickness = Math.max(2, l.value * pxPerUnit);
    // Scale proportionally if node hit min height
    const sScale = s.h / Math.max(s.value * pxPerUnit, 1e-6);
    const tScale = t.h / Math.max(t.value * pxPerUnit, 1e-6);
    const sh = Math.max(1.5, thickness * Math.min(1.5, sScale));
    const th = Math.max(1.5, thickness * Math.min(1.5, tScale));

    l.sy0 = s.y + s.outOffset;
    l.sy1 = l.sy0 + sh;
    s.outOffset += sh;

    l.ty0 = t.y + t.inOffset;
    l.ty1 = l.ty0 + th;
    t.inOffset += th;

    l.sx = s.x + s.w;
    l.tx = t.x;
    l.midX = (l.sx + l.tx) / 2;
  });

  const colorFor = (group) => themePalette[group] || themePalette.funder;

  // Build SVG
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('class', 'sankey-svg');
  svg.style.width = '100%';
  svg.style.height = 'auto';

  const defs = document.createElementNS(ns, 'defs');
  svg.appendChild(defs);

  // Column headers
  dataset.columns.forEach((colLabel, i) => {
    const tx = padLeft + i * colSpacing;
    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', tx);
    text.setAttribute('y', 20);
    text.setAttribute('text-anchor', 'start');
    text.setAttribute('class', 'col-header');
    text.textContent = colLabel.toUpperCase();
    svg.appendChild(text);
  });

  // Links group
  const linksG = document.createElementNS(ns, 'g');
  svg.appendChild(linksG);

  const linkEls = [];
  links.forEach((l) => {
    const gradId = `grad-${dataset.id}-${l.idx}`;
    const grad = document.createElementNS(ns, 'linearGradient');
    grad.setAttribute('id', gradId);
    grad.setAttribute('gradientUnits', 'userSpaceOnUse');
    grad.setAttribute('x1', l.sx);
    grad.setAttribute('x2', l.tx);

    const stop1 = document.createElementNS(ns, 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', colorFor(l.sourceNode.group));
    const stop2 = document.createElementNS(ns, 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', colorFor(l.targetNode.group));

    grad.appendChild(stop1);
    grad.appendChild(stop2);
    defs.appendChild(grad);

    const d = [
      `M ${l.sx} ${l.sy0}`,
      `C ${l.midX} ${l.sy0}, ${l.midX} ${l.ty0}, ${l.tx} ${l.ty0}`,
      `L ${l.tx} ${l.ty1}`,
      `C ${l.midX} ${l.ty1}, ${l.midX} ${l.sy1}, ${l.sx} ${l.sy1}`,
      'Z'
    ].join(' ');

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', `url(#${gradId})`);
    path.setAttribute('class', 'sankey-link');
    path.dataset.idx = l.idx;
    linksG.appendChild(path);
    linkEls.push({ el: path, data: l });
  });

  // Nodes group
  const nodesG = document.createElementNS(ns, 'g');
  svg.appendChild(nodesG);

  const nodeEls = {};
  Object.values(nodesMap).forEach((n) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'sankey-node');
    g.dataset.id = n.id;

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', n.x);
    rect.setAttribute('y', n.y);
    rect.setAttribute('width', n.w);
    rect.setAttribute('height', n.h);
    rect.setAttribute('rx', 1);
    rect.setAttribute('fill', colorFor(n.group));
    g.appendChild(rect);

    // Label placement: always to the right of every node (last column uses padRight margin)
    const lx = n.x + n.w + 10;
    const anchor = 'start';
    const midY = n.labelY;

    const title = document.createElementNS(ns, 'text');
    title.setAttribute('x', lx);
    title.setAttribute('y', midY - 2);
    title.setAttribute('text-anchor', anchor);
    title.setAttribute('class', 'node-label');
    title.textContent = n.label;
    g.appendChild(title);

    const sub = document.createElementNS(ns, 'text');
    sub.setAttribute('x', lx);
    sub.setAttribute('y', midY + 13);
    sub.setAttribute('text-anchor', anchor);
    sub.setAttribute('class', 'node-sub');
    sub.textContent = n.sub;
    g.appendChild(sub);

    nodesG.appendChild(g);
    nodeEls[n.id] = { el: g, data: n };
  });

  // Trace full connected upstream + downstream graph for a node
  function getConnected(nodeId) {
    const visitedNodes = new Set([nodeId]);
    const visitedLinks = new Set();

    function walkUp(id) {
      nodesMap[id].inLinks.forEach((l) => {
        visitedLinks.add(l.idx);
        if (!visitedNodes.has(l.source)) {
          visitedNodes.add(l.source);
          walkUp(l.source);
        }
      });
    }
    function walkDown(id) {
      nodesMap[id].outLinks.forEach((l) => {
        visitedLinks.add(l.idx);
        if (!visitedNodes.has(l.target)) {
          visitedNodes.add(l.target);
          walkDown(l.target);
        }
      });
    }
    walkUp(nodeId);
    walkDown(nodeId);
    return { visitedNodes, visitedLinks };
  }

  function clearHighlight() {
    linkEls.forEach(({ el }) => el.classList.remove('dim', 'active'));
    Object.values(nodeEls).forEach(({ el }) => el.classList.remove('dim', 'active'));
    if (onHover) onHover(null);
  }

  // Node hover events
  Object.values(nodeEls).forEach(({ el, data }) => {
    el.addEventListener('mouseenter', (e) => {
      const { visitedNodes, visitedLinks } = getConnected(data.id);
      linkEls.forEach(({ el: le, data: ld }) => {
        le.classList.toggle('active', visitedLinks.has(ld.idx));
        le.classList.toggle('dim', !visitedLinks.has(ld.idx));
      });
      Object.values(nodeEls).forEach(({ el: ne, data: nd }) => {
        ne.classList.toggle('active', visitedNodes.has(nd.id));
        ne.classList.toggle('dim', !visitedNodes.has(nd.id));
      });
      if (onHover) {
        onHover({
          type: 'node',
          title: data.label,
          value: dataset.formatValue(data.value),
          sub: data.sub,
          detail: data.detail,
          x: e.clientX,
          y: e.clientY
        });
      }
    });
    el.addEventListener('mousemove', (e) => {
      if (onHover) onHover({ type: 'move', x: e.clientX, y: e.clientY });
    });
    el.addEventListener('mouseleave', clearHighlight);
  });

  // Link hover events
  linkEls.forEach(({ el, data }) => {
    el.addEventListener('mouseenter', (e) => {
      linkEls.forEach(({ el: le, data: ld }) => {
        le.classList.toggle('active', ld.idx === data.idx);
        le.classList.toggle('dim', ld.idx !== data.idx);
      });
      Object.values(nodeEls).forEach(({ el: ne, data: nd }) => {
        const hit = nd.id === data.source || nd.id === data.target;
        ne.classList.toggle('active', hit);
        ne.classList.toggle('dim', !hit);
      });
      if (onHover) {
        onHover({
          type: 'link',
          title: `${data.sourceNode.label} → ${data.targetNode.label}`,
          value: dataset.formatValue(data.value),
          sub: `${Math.round((data.value / data.sourceNode.value) * 100)}% of ${data.sourceNode.label}`,
          detail: data.note,
          x: e.clientX,
          y: e.clientY
        });
      }
    });
    el.addEventListener('mousemove', (e) => {
      if (onHover) onHover({ type: 'move', x: e.clientX, y: e.clientY });
    });
    el.addEventListener('mouseleave', clearHighlight);
  });

  containerEl.innerHTML = '';
  containerEl.appendChild(svg);
};
