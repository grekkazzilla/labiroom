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
function drawRect(root, attr = {}) {
  const a = {
    fill: '#eee8aa', stroke: '#bdb76d',
    'stroke-width': 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
    ...attr
  };

  const rect = document.createElementNS(SVG_NS, 'rect');
  for (const [key, value] of Object.entries(a)) {
    rect.setAttribute(key, value);
  }

  rect.setAttribute('x', a.x ?? 0);
  rect.setAttribute('y', a.y ?? 0);
  rect.setAttribute('width', a.width ?? 20);
  rect.setAttribute('height', a.height ?? 20);
  if (a.rx !== undefined) rect.setAttribute('rx', a.rx);
  rect.setAttribute('transform', `translate(${a.ox ?? 0},${a.oy ?? 0}) scale(${a.z ?? 1})`);

  root.appendChild(rect);
  return rect;
}
drawRect.v1=function(root, attr) {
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
// ***** draw.js : <path>
function drawPath(root, attr = {}) {
  const a = {
    fill: '#eee8aa', stroke: '#bdb76d', 'stroke-width': 1.5,
    d: '', 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
    ...attr  // attr перекрывает дефолты
  };

  const path = document.createElementNS(SVG_NS, 'path');
  for (const [key, value] of Object.entries(a)) {
    path.setAttribute(key, value);
  }
  path.setAttribute('transform', `translate(${a.x ?? 0},${a.y ?? 0}) scale(${a.z ?? 1})`);

  root.appendChild(path);
  return path;
}
// ***** draw.js : <circle>
function drawCircle(root, attr = {}) {
  const a = {
    fill: '#eee8aa', stroke: '#bdb76d',
    'stroke-width': 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
    ...attr
  };

  const circle = document.createElementNS(SVG_NS, 'circle');
  for (const [key, value] of Object.entries(a)) {
    circle.setAttribute(key, value);
  }

  circle.setAttribute('cx', a.cx ?? 0);
  circle.setAttribute('cy', a.cy ?? 0);
  circle.setAttribute('r', a.r ?? 10);
  circle.setAttribute('transform', `translate(${a.x ?? 0},${a.y ?? 0}) scale(${a.z ?? 1})`);

  root.appendChild(circle);
  return circle;
}
// ***** draw.js : <line>
function drawLine(root, attr = {}) {
  const a = {
    stroke: '#bdb76d',
    'stroke-width': 1.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    ...attr
  };

  const line = document.createElementNS(SVG_NS, 'line');
  for (const [key, value] of Object.entries(a)) {
    line.setAttribute(key, value);
  }

  line.setAttribute('x1', a.x1 ?? 0);
  line.setAttribute('y1', a.y1 ?? 0);
  line.setAttribute('x2', a.x2 ?? 0);
  line.setAttribute('y2', a.y2 ?? 0);
  line.setAttribute('transform', `translate(${a.x ?? 0},${a.y ?? 0}) scale(${a.z ?? 1})`);

  root.appendChild(line);
  return line;
}
// ***** draw.js : <polyline>
function drawPolyline(root, attr = {}) {
  const a = {
    fill: 'none',
    stroke: '#bdb76d',
    'stroke-width': 1.5,
    'stroke-linejoin': 'round',
    'stroke-linecap': 'round',
    ...attr
  };

  const polyline = document.createElementNS(SVG_NS, 'polyline');
  for (const [key, value] of Object.entries(a)) {
    polyline.setAttribute(key, value);
  }

  polyline.setAttribute('points', a.points ?? '');
  polyline.setAttribute('transform', `translate(${a.x ?? 0},${a.y ?? 0}) scale(${a.z ?? 1})`);

  root.appendChild(polyline);
  return polyline;
}
// ***** draw.js : <text>
function drawText(root, attr = {}) {
  const a = {
    fill: '#2c3e50',
    'font-family': 'sans-serif',
    'font-size': 12,
    'text-anchor': 'middle',
    'dominant-baseline': 'central',
    ...attr
  };

  const text = document.createElementNS(SVG_NS, 'text');
  for (const [key, value] of Object.entries(a)) {
    text.setAttribute(key, value);
  }

  text.setAttribute('x', a.x ?? 0);
  text.setAttribute('y', a.y ?? 0);
  text.textContent = a.text ?? '';

  root.appendChild(text);
  return text;
}
// ***** draw.js : <polygon>
function drawPolygon(root, attr = {}) {
  const a = {
    fill: '#eee8aa',
    stroke: '#bdb76d',
    'stroke-width': 1.5,
    'stroke-linejoin': 'round',
    'stroke-linecap': 'round',
    ...attr
  };

  const polygon = document.createElementNS(SVG_NS, 'polygon');
  for (const [key, value] of Object.entries(a)) {
    polygon.setAttribute(key, value);
  }

  polygon.setAttribute('points', a.points ?? '');
  polygon.setAttribute('transform', `translate(${a.x ?? 0},${a.y ?? 0}) scale(${a.z ?? 1})`);

  root.appendChild(polygon);
  return polygon;
}
// ***** draw.js : <image>
function drawImage(root, attr = {}) {
  const a = {
    width: 32,
    height: 32,
    ...attr
  };

  const img = document.createElementNS(SVG_NS, 'image');
  for (const [key, value] of Object.entries(a)) {
    img.setAttribute(key, value);
  }

  // in SVG viewbox units
  img.setAttribute('x', a.x ?? 0);
  img.setAttribute('y', a.y ?? 0);
  img.setAttribute('width', a.width ?? 32);
  img.setAttribute('height', a.height ?? 32);

  // optional
  img.setAttribute('transform', `translate(${a.ox ?? 0},${a.oy ?? 0}) scale(${a.z ?? 1})`);

  root.appendChild(img);
  return img;
}

