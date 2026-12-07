const SVG_NS = 'http://www.w3.org/2000/svg';
// ***** draw.js : <g>
function drawG(root, attr) {
  const g = document.createElementNS(SVG_NS,'g');

  const x = attr.x ?? 0;
  const y = attr.y ?? 0;
  const z = attr.z ?? 1;

  if (attr.id) g.id = attr.id;
  g.dataset.x = x;
  g.dataset.y = y;

  let transform = `translate(${x},${y})`;
  if (z !== 1) transform += ` scale(${z})`;
  g.setAttribute('transform', transform);

  root.appendChild(g);
  return g;
}
// ***** draw.js : <rect>
function drawRect(root, attr) {
  const x = attr.x ?? 0;
  const y = attr.y ?? 0;
  const w = attr.width ?? attr.w ?? 100;
  const h = attr.height ?? attr.h ?? 100;
  const colorFill = attr.fill ?? '#eee8aa';
  const colorStroke = attr.stroke ?? '#bdb76d';
  const wStroke = attr['stroke-width'] ?? 1.5; 
  const rx = attr.rx ?? 5;
  const ry = attr.ry ?? 5;

  const rct = document.createElementNS(SVG_NS, 'rect');
  rct.setAttribute('x', x);
  rct.setAttribute('y', y);
  rct.setAttribute('width', w);
  rct.setAttribute('height', h);
  rct.setAttribute('rx', rx);
  rct.setAttribute('ry', ry);
  rct.setAttribute('fill', colorFill);
  rct.setAttribute('stroke', colorStroke);
  rct.setAttribute('stroke-width', wStroke);

  root.appendChild(rct);
  return rct;
}

