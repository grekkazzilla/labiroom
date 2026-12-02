  // view.js
// Visual layer: builds the SVG grid and draws state from the model.
// Uses only standard DOM/SVG APIs — no external helpers.

const SVG_NS = 'http://www.w3.org/2000/svg';
const CELL_SIZE = 50;
const BOARD_PX = SIZE * CELL_SIZE;
SVG_arena.style.border='0px solid red';
// create the board to attach the cells to it
const G_board=document.createElementNS(SVG_NS,'g');
G_root.appendChild(G_board);

function createButton(cfg) {
  const x = cfg.x;
  const y = cfg.y;
  const w = cfg.w || 45;
  const h = cfg.h || 45;
  const d = cfg.d;
  const z = cfg.z || 1;

  const rectFill = cfg.rectFill ?? 'transparent';
  const rectStroke = cfg.rectStroke ?? 'url(#grdBtn)';
  const rectStrokeWidth = cfg.rectStrokeWidth ?? '1';

  const pathFill = cfg.pathFill ?? null;
  const text = cfg.text ?? null;
  const textColor = cfg.textColor ?? '#333';
  const fontSize = cfg.fontSize ?? '25px';

  var btn = document.createElementNS(SVG_NS, 'g');
  G_root.appendChild(btn);
  btn.setAttribute('transform', 'translate(' + x + ',' + y + ')');

  var rct = document.createElementNS(SVG_NS, 'rect');
  btn.appendChild(rct);
  rct.setAttribute('x', '0');
  rct.setAttribute('y', '0');
  rct.setAttribute('width', w);
  rct.setAttribute('height', h);
  rct.setAttribute('fill', rectFill);
  rct.setAttribute('stroke', rectStroke);
  rct.setAttribute('stroke-width', rectStrokeWidth);
  rct.setAttribute('rx', '5');
  rct.setAttribute('ry', '5');

  if (d) {
    var pth = document.createElementNS(SVG_NS, 'path');
    btn.appendChild(pth);
    pth.setAttribute('d', d);
    if (pathFill !== null) {
      pth.setAttribute('fill', pathFill);
    }
    var bb = pth.getBBox();
    var tx = w / 2 - bb.width * z / 2;
    var ty = h / 2 - bb.height * z / 2;
    pth.setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + z + ')');
  }

  if (text !== null) {
    var txt = document.createElementNS(SVG_NS, 'text');
    btn.appendChild(txt);
    txt.textContent = text;
    txt.setAttribute('x', w / 2);
    txt.setAttribute('y', h / 2);
    txt.setAttribute('font-size', fontSize);
    txt.setAttribute('fill', textColor);
    txt.setAttribute('font-family', 'sans-serif,Arial');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'middle');
    txt.setAttribute('dy', '0.1em');
    txt.setAttribute('letter-spacing', '0px');
  }

  return btn;
}

const BTN_hint=createButton({x:5,y:10,z:0.11,
d:'M 150 0 C 69.327223 0 4.9185457 70.251182 2.2402344 73.238281 C -0.74686501 76.576942 -0.74686501 81.626183 2.2402344 84.964844 C 4.9185457 87.951943 69.328395 158.20312 150 158.20312 C 230.67161 158.20312 295.08145 87.951943 297.75977 84.964844 C 300.74628 81.626183 300.74628 76.576942 297.75977 73.238281 C 295.08204 70.251182 230.67278 -9.4739031e-15 150 0 z M 150 17.578125 C 183.92039 17.578125 211.52344 45.181168 211.52344 79.101562 C 211.52344 113.02196 183.92039 140.625 150 140.625 C 116.07961 140.625 88.476562 113.02196 88.476562 79.101562 C 88.476562 45.181168 116.07961 17.578125 150 17.578125 z M 150 35.15625 C 125.76981 35.15625 106.05469 54.87137 106.05469 79.101562 C 106.05469 103.33175 125.76981 123.04688 150 123.04688 C 171.69368 123.04688 189.65001 107.20735 193.19727 86.509766 C 175.4985 92.207989 158.78906 78.821427 158.78906 61.523438 C 158.78906 52.68167 163.17815 44.903304 169.85547 40.119141 C 163.86369 37.051768 157.18064 35.15625 150 35.15625 z'});

var w=100;
var m=10;
var x1=W/2-(w*3+m*2)/2;
var x2=x1+w+m;
var x3=x2+w+m;
const BTN_easy=createButton({x:x1,y:10,w:w,z:0.08,text:'легко',fontSize:18});
const BTN_medium=createButton({x:x2,y:10,w:100,z:0.08,text:'средне',fontSize:18});
const BTN_hard=createButton({x:x3,y:10,w:100,z:0.08,text:'тяжело',fontSize:18});
BTN_easy.onclick=function(){setLevel('easy');}
BTN_medium.onclick=function(){setLevel('medium');}
BTN_hard.onclick=function(){setLevel('hard');}
var HOLES=50;
function setLevel(str){
 HOLES=DIFFICULTY[str]
}

// cells[r][c] — SVG <g> element for the cell at row r, column c
const cells = [];

// --- Element factories ---




function makeSVG(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attrs)) {
    el.setAttribute(name, value);
  }
  return el;
}

function makeCell(r, c) {
  const cell = makeSVG('g', { transform: `translate(${c * CELL_SIZE} ${r * CELL_SIZE})` });

  cell.appendChild(makeSVG('rect', {
    x: 0, y: 0,
    width: CELL_SIZE, height: CELL_SIZE,
    fill: '#fff', stroke: '#999', 'stroke-width': 1
  }));

  cell.appendChild(makeSVG('text', {
    x: CELL_SIZE / 2,
    y: CELL_SIZE / 2,
    'text-anchor': 'middle',
    'dominant-baseline': 'central',
    'font-size': 24,
    'font-family': 'sans-serif',
    fill: '#333'
  }));

  cell.dataset.row = r;
  cell.dataset.col = c;
  return cell;
}

// --- Build the grid ---

/* already exists inline

const SVG_arena = makeSVG('svg', {
  width: BOARD_PX,
  height: BOARD_PX,
  viewBox: `0 0 ${BOARD_PX} ${BOARD_PX}`
});
document.body.appendChild(SVG_arena);

*/

for (let r = 0; r < SIZE; r++) {
  cells[r] = [];
  for (let c = 0; c < SIZE; c++) {
    cells[r][c] = makeCell(r, c);
    G_board.appendChild(cells[r][c]);
  }
}
var z=0.98;
var x=W/2-G_board.getBBox().width*z/2;
var y=H/2-G_board.getBBox().height*z/2;
G_board.setAttribute('transform','translate('+x+','+y+') scale('+z+')');

// --- Drawing ---

// Draw one cell: read value from the model, show it in SVG
function drawCell(r, c) {
  const val = cellVal(r, c);
  const text = cells[r][c].querySelector('text');
  text.textContent = (val === EMPTY) ? '' : val;

  if (val === EMPTY) {
    text.style.fill = '#333';            // пусто — цвет не важен, но сбросим
  } else if (isGivenCell(r, c)) {
    text.style.fill = '#c0c0c0';         // заданные — всегда серые, никогда не краснеют
  } else {
    text.style.fill = conflictsAt(r, c) ? '#d32f2f' : '#333';  // игрок: чёрный или красный
  }
}

// Redraw the whole board (used after loadPuzzle)
function renderAll() {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      drawCell(r, c);
}

// --- Number pad ---

//const pad = document.createElement('div');
//pad.style.cssText = 'display:flex; gap:6px; margin-top:12px;';
//document.body.appendChild(pad);

const numButtons = [];

for (let n = 1; n <= 9; n++) {
 /*
  const btn = document.createElement('button');
  btn.textContent = n;
  btn.dataset.num = n;
  btn.style.cssText = 'width:40px; height:40px; font-size:18px; cursor:pointer;';
  pad.appendChild(btn);
  numButtons.push(btn);
 */
 var x=2.5+50*(n-1);
 var btn=createButton({x:x,y:515,text:n,fontSize:25});
 btn.dataset.num = n;
 numButtons.push(btn);
}


// Button for clearing a cell
/*const clearBtn = document.createElement('button');
clearBtn.textContent = 'C';
clearBtn.dataset.num = 0;
clearBtn.style.cssText = 'width:40px; height:40px; font-size:18px; cursor:pointer;';
pad.appendChild(clearBtn);
numButtons.push(clearBtn);

// --- New game button ---
*/
//const newGameBtn = document.createElement('button');
const newGameBtn=createButton({x:400,y:10,z:0.08,
d:'M 150.00195 0 C 114.19315 0 82.943788 10.838183 56.25 32.519531 C 29.555528 54.198143 11.977422 82.482597 3.5136719 117.38086 L 3.5136719 118.74805 C 3.5136719 120.44052 4.1315942 121.90708 5.3691406 123.14258 C 6.6066871 124.38012 8.0711954 124.99609 9.7636719 124.99609 L 48.630859 124.99609 C 51.496576 124.99609 53.447658 123.49882 54.490234 120.50586 C 59.958288 107.48597 63.407912 99.868746 64.841797 97.654297 C 73.955447 82.810581 86.064878 71.15711 101.16992 62.693359 C 116.27633 54.230293 132.55131 49.996094 149.99805 49.996094 C 176.1726 49.996094 198.8934 58.91713 218.16602 76.755859 L 191.20898 103.70703 C 188.74142 106.18144 187.5 109.11241 187.5 112.49805 C 187.5 115.883 188.74073 118.81338 191.20898 121.28711 C 193.68613 123.76152 196.61632 124.99805 200.00195 124.99805 L 287.50195 124.99805 C 290.88759 124.99805 293.81993 123.76152 296.29297 121.28711 C 298.76464 118.81338 300 115.88368 300 112.49805 L 300 24.996094 C 300 21.610457 298.77217 18.682124 296.29297 16.207031 C 293.82061 13.736043 290.88827 12.496094 287.50195 12.496094 C 284.117 12.496094 281.19199 13.736043 278.71484 16.207031 L 253.32422 41.40625 C 239.39241 28.253642 223.44 18.062726 205.47266 10.837891 C 187.50668 3.6123708 169.01324 0 150.00195 0 z M 12.501953 174.99219 C 9.1142638 174.99219 6.182709 176.23252 3.7089844 178.70898 C 1.2352597 181.17997 2.9605947e-16 184.11309 0 187.49805 L 0 275 C 0 278.3829 1.2365287 281.31407 3.7109375 283.78711 C 6.1867145 286.25673 9.1163161 287.50195 12.501953 287.50195 C 15.886906 287.50195 18.815923 286.25741 21.291016 283.78711 L 46.486328 258.58984 C 60.4195 271.86833 76.273136 282.09269 94.046875 289.25391 C 111.82061 296.41786 130.21342 299.99609 149.22266 299.99609 C 184.90217 299.99609 216.01959 289.15517 242.58203 267.47656 C 269.14447 245.79863 286.5925 217.50812 294.92969 182.61328 C 295.06035 182.35332 295.12305 181.89658 295.12305 181.24805 C 295.12305 179.55283 294.50249 178.09321 293.26562 176.85156 C 292.02739 175.62086 290.56045 175 288.86523 175 L 251.36523 175 C 248.5002 175 246.54697 176.49649 245.50781 179.49219 C 240.04181 192.51345 236.58867 200.12735 235.1582 202.3418 C 226.04182 217.18209 213.93297 228.84162 198.83203 237.30469 C 183.72493 245.77049 167.44937 249.99805 150.00195 249.99805 C 137.37269 249.99805 125.19587 247.65682 113.47852 242.9707 C 101.75979 238.27911 91.276834 231.63738 82.033203 223.04297 L 108.79102 196.28516 C 111.26406 193.81348 112.50195 190.87968 112.50195 187.49609 C 112.50195 184.11114 111.26406 181.17929 108.79102 178.70898 C 106.31661 176.23252 103.38954 174.99219 100.00391 174.99219 L 12.501953 174.99219 z'});
/*
newGameBtn.textContent = 'New game';
newGameBtn.style.cssText = 'height:40px; margin-left:12px; padding:0 16px; font-size:16px; cursor:pointer;';
pad.appendChild(newGameBtn);*/

// --- Win overlay ---

function showWin() {
  if (document.getElementById('winOverlay')) return; // уже показан

  const overlay = document.createElement('div');
  overlay.id = 'winOverlay';
  overlay.style.cssText = `
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(255,255,255,0.85);
    display: flex; align-items: center; justify-content: center;
    font-size: 40px; font-family: sans-serif; color: #2e7d32;
  `;
  overlay.textContent = 'You win! 🎉';
  document.body.appendChild(overlay);
}

function hideWin() {
  const overlay = document.getElementById('winOverlay');
  if (overlay) overlay.remove();
}
