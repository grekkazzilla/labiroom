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
  const rectStroke = cfg.rectStroke ?? '#bdb76d';
  const rectStrokeWidth = cfg.rectStrokeWidth ?? '1';

  const pathFill = cfg.pathFill ?? '#bdb76d';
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

const BTN_hint=createButton({x:5,y:10,z:0.07,pathFill:'#505050',rectStroke:'#505050',
d:`
M 245.5 0.1
C 175.8 1.5 108.3 30.7 48.1 85.5
C 32.7 99.5 17.7 115.4 3.1 132.9
C -0.7 137.1 -1.1 143.6 2.5 148.2
C 26.3 177.9 52.8 202.8 81.1 222.8
C 137.7 262.8 201.5 283.1 264.6 282.7
C 327.8 282.3 390.2 261.2 443.8 218.4
C 467.7 199.2 490 175.7 509.7 147.8
C 513 143.4 512.8 137.2 508.9 133
C 491.2 113.5 473.1 96.2 454.7 81
C 386.5 24.8 315.1 -1.4 245.5 0.1
z
M 256 23.7
C 272 23.7 287.2 26.9 300.9 32.6
C 315.3 38.6 328.3 47.3 339.2 58.2
C 350 69.1 358.8 82 364.7 96.4
C 370.5 110.2 373.6 125.4 373.6 141.3
C 373.6 157.3 370.5 172.5 364.7 186.3
C 358.8 200.7 350 213.6 339.2 224.5
C 328.3 235.4 315.3 244.2 301 250.1
C 287.2 255.8 272 259 256 259
C 240.1 259 224.9 255.8 211.1 250.1
C 196.7 244.1 183.7 235.3 172.8 224.5
A 117.7 117.7 0 0 1 147.3 186.3
C 141.5 172.5 138.4 157.3 138.4 141.3
C 138.4 125.4 141.5 110.2 147.2 96.4
C 153.2 82.1 162 69.1 172.8 58.2
C 183.8 47.3 196.7 38.5 211.1 32.6
C 224.9 26.9 240.1 23.7 256 23.7
z
M 154.6 43.4
C 142.4 56 132.5 71 125.6 87.5
C 118.7 104.1 114.9 122.3 114.9 141.3
A 140.5 140.5 0 0 0 125.7 195.3
C 131.8 210.2 140.5 223.8 151.2 235.6
C 131.7 227.2 112.8 216.5 94.6 203.7
C 70.4 186.6 47.6 165.7 26.9 141
C 38.8 127.1 51.1 114.4 63.8 102.8
C 92.6 76.6 123.1 56.7 154.6 43.4
z
M 363.2 49.7
C 389 61.9 414.6 78.3 439.8 99.1
C 455 111.6 470.2 125.9 485.2 141.8
C 468.2 164.6 449.3 184 429.2 200.1
C 405.6 218.9 380.2 233.1 353.8 243
L 355.8 241.1
A 141.5 141.5 0 0 0 386.3 195.3
C 393.3 178.6 397.1 160.4 397.1 141.3
C 397.1 122.3 393.3 104.1 386.3 87.4
A 141.5 141.5 0 0 0 363.2 49.7
z
M 256 83.2
C 249.9 83.2 244.1 84.2 238.6 85.9
C 249.8 90.1 257.8 100.9 257.8 113.6
C 257.8 130 244.5 143.2 228.2 143.2
C 215.5 143.2 204.7 135.3 200.5 124.2
C 198.8 129.6 197.9 135.4 197.9 141.3
C 197.9 173.4 223.9 199.4 256 199.4
C 288.1 199.4 314.1 173.4 314.1 141.3
C 314.1 109.2 288.1 83.2 256 83.2
z
`});

BTN_hint.style.cursor='pointer';

var w=100;
var m=10;
var x1=W/2-(w*3+m*2)/2;
var x2=x1+w+m;
var x3=x2+w+m;
const BTN_easy=createButton({x:x1,y:10,w:w,z:0.08,text:'легко',fontSize:22,rectStroke:'#505050'});
const BTN_medium=createButton({x:x2,y:10,w:100,z:0.08,text:'средне',fontSize:22,rectStroke:'#505050'});
const BTN_hard=createButton({x:x3,y:10,w:100,z:0.08,text:'трудно',fontSize:22,rectStroke:'#505050'});
BTN_easy.style.cursor='pointer';
BTN_medium.style.cursor='pointer';
BTN_hard.style.cursor='pointer';
BTN_easy.onclick=function(){setLevel('easy',true);}
BTN_medium.onclick=function(){setLevel('medium',true);}
BTN_hard.onclick=function(){setLevel('hard',true);}
var HOLES=50;
let S_difficulty=getLocal('sudoku_difficulty','medium');
function setLevel(str,isToSave){
  if(isToSave===true){
  S_difficulty=str;
 }
 setLocal('sudoku_difficulty',S_difficulty); 
 HOLES=DIFFICULTY[S_difficulty];
 var arr=[BTN_easy,BTN_medium,BTN_hard];
 for(var i in arr){
  arr[i].getElementsByTagName('rect')[0].setAttribute('stroke','#bdb76d');
  arr[i].getElementsByTagName('text')[0].setAttribute('fill','#bdb76d');
 }
 if(S_difficulty=='easy') var btn=arr[0];
 else if(S_difficulty=='medium') var btn=arr[1];
 else if(S_difficulty=='hard') var btn=arr[2];
 btn.getElementsByTagName('rect')[0].setAttribute('stroke','#505050');
 btn.getElementsByTagName('text')[0].setAttribute('fill','#333');
}
setLevel(S_difficulty,false);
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

  const band = v => (v / 3) | 0;   // 0..2 для любого r,c из 0..8
  if (band(r) === band(c) || band(r) + band(c) === 2){
   cell.appendChild(makeSVG('rect', {
    x: 4, y: 4,
    width: CELL_SIZE - 8, height: CELL_SIZE - 8,
    fill: '#eee8aa', stroke: '', 'stroke-width': 0
   }));
   cell.bg='#eee8aa';
  } else {
   cell.appendChild(makeSVG('rect', {
    x: 4, y: 4,
    width: CELL_SIZE - 8, height: CELL_SIZE - 8,
    fill: 'transparent', stroke: '', 'stroke-width': 0
   }));
   cell.bg='transparent';
  }

  cell.appendChild(makeSVG('rect', {
    x: 0, y: 0,
    width: CELL_SIZE, height: CELL_SIZE,
    fill: 'transparent', stroke: '#999', 'stroke-width': 0
  }));

  cell.appendChild(makeSVG('text', {
    x: CELL_SIZE / 2,
    y: CELL_SIZE / 2,
    'text-anchor': 'middle',
    'dominant-baseline': 'central',
    'font-size': 26,
    'font-family': 'sans-serif',
    fill: '#333'
  }));

  cell.dataset.row = r;
  cell.dataset.col = c;

  cell.style.cursor='pointer';
	
  return cell;
}

// draw board lines

for(var i=50;i<450;i+=50){
  getLin(G_board,{x1:i,y1:0,x2:i,y2:450});
  getLin(G_board,{x1:0,y1:i,x2:450,y2:i});
}

function getLin(gRoot, cfg) {
  const lin=document.createElementNS(SVG_NS,'line');
  const attrs = {
    stroke:'#bdb76d',
    'stroke-width':1,
    ...cfg
  };
  for (const [k, v] of Object.entries(attrs)) {
    lin.setAttribute(k, v);
  }
  gRoot.appendChild(lin);
  return lin;
}

const rct=document.createElementNS(SVG_NS,'rect');
G_board.appendChild(rct);
rct.setAttribute('x', '0');
rct.setAttribute('y', '0');
rct.setAttribute('width', 450);
rct.setAttribute('height', 450);
rct.setAttribute('fill', 'transparent');
rct.setAttribute('stroke', '#bdb76d');
rct.setAttribute('stroke-width', 1);
rct.setAttribute('rx', '5');
rct.setAttribute('ry', '5');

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
    text.style.fill = '#bdb76d';         // заданные — всегда серые, никогда не краснеют
  } else {
    text.style.fill = conflictsAt(r, c) ? '#d32f2f' : '#333';  // игрок: чёрный или красный
  }

  cells[r][c].querySelectorAll('rect')[0].style.fill = cells[r][c].bg;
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
 var btn=createButton({x:x,y:595,text:n,fontSize:25});
 btn.style.cursor='pointer';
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
const newGameBtn=createButton({x:400,y:10,z:0.25,pathFill:'#505050',rectStroke:'#505050',
d:`
M 57.3 0
C 55.7 -0 54.2 0 52.7 0.1
C 49.6 0.3 46.6 0.8 43.7 1.5
C 34.3 3.8 26.2 8.3 19.6 14.5
C 12.6 21.1 7.3 29.4 3.8 38.8
C 0.1 48.6 -0.8 58.7 0.7 68.4
C 2.3 78.3 6.4 87.6 12.8 95.6
C 15.5 99 18.5 102 21.7 104.7
C 32.6 113.9 45.7 118.5 58.8 118.7
C 72 118.8 85.1 114.4 96.2 105.4
C 99.5 102.8 102.5 99.9 105.4 96.5
C 113.3 87 117.7 75.7 118.8 64.2
C 119.8 52.4 117.2 40.3 111.3 29.7
C 109.6 26.8 108 24.4 106.2 22.2
L 118.7 24
C 120.7 24.3 122.6 22.8 122.8 20.8
C 123.1 18.8 121.7 17 119.7 16.7
L 97 13.5
C 96.9 13.5 96.8 13.5 96.7 13.5
C 94.6 13.4 92.9 15 92.9 17
L 92 40.4
C 91.9 42.5 93.5 44.2 95.5 44.2
C 97.6 44.3 99.3 42.7 99.3 40.7
L 99.8 26
C 101.6 28.2 103.3 30.4 104.9 33.2
C 110.1 42.6 112.3 53.2 111.4 63.6
C 110.5 73.7 106.7 83.5 99.8 91.8
C 97.3 94.8 94.5 97.4 91.6 99.7
C 81.9 107.6 70.4 111.5 58.9 111.3
C 47.4 111.2 36 107.2 26.4 99.1
C 23.6 96.7 20.9 94 18.5 91
C 12.9 84 9.3 75.8 7.9 67.3
C 6.6 58.8 7.4 49.9 10.6 41.3
C 13.7 33 18.4 25.6 24.6 19.9
C 30.3 14.5 37.3 10.5 45.4 8.6
C 47.9 8 50.5 7.6 53.1 7.4
C 55.8 7.2 58.5 7.3 61.3 7.6
C 63.3 7.8 65.1 6.4 65.3 4.4
C 65.5 2.4 64.1 0.6 62.1 0.3
C 60.5 0.2 58.9 0 57.3 0
z
`});

newGameBtn.style.cursor='pointer';
/*
newGameBtn.textContent = 'New game';
newGameBtn.style.cssText = 'height:40px; margin-left:12px; padding:0 16px; font-size:16px; cursor:pointer;';
pad.appendChild(newGameBtn);*/

// --- Win overlay ---

/*function showWin() {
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
  overlay.textContent = 'Вы победили! 🎉';
  document.body.appendChild(overlay);
}*/

function showWin() {
  if (document.getElementById('winOverlay')) return; // уже показан

  const overlay = document.createElement('div');
  overlay.id = 'winOverlay';
  overlay.style.cssText = `
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    background: rgba(255,255,255,0.85);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 20px;
    z-index: 9999;
    padding: 20px; box-sizing: border-box;
  `;

  const title = document.createElement('h1');
  title.textContent = 'Вы победили! 🎉';
  title.style.margin = '0';
  title.style.fontFamily = 'sans-serif';
  title.style.fontSize = '40px';
  title.style.background = 'transparent';
  title.style.border='2px solid #bdb76d';
  title.style.color = '#bdb76d';

  const btn = document.createElement('button');
  btn.textContent = 'ОК';
  btn.style.cssText = `
    padding: 12px 24px;
    font-size: 20px; font-family: sans-serif;
    background: #bdb76d; color: white;
    border: none; border-radius: 6px;
    cursor: pointer;
  `;
  btn.addEventListener('click', () => {
    overlay.remove();
  });

  overlay.appendChild(title);
  overlay.appendChild(btn);
  document.body.appendChild(overlay);
}

function hideWin() {
  const overlay = document.getElementById('winOverlay');
  if (overlay) overlay.remove();
}

G_spin.stop();
