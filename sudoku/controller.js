// controller.js
// Glue: connects clicks on the pad and the board to model + view.

let currentNum = null; // выбранная цифра (0 = ничего не выбрано)

function markButtons() {
  numButtons.forEach(btn => {
    //btn.style.background = (+btn.dataset.num === currentNum) ? '#ffe0b2' : '';
    var rect = btn.getElementsByTagName('rect')[0];
    //rect.setAttribute('fill', (+btn.dataset.num === currentNum) ? '#bdb76d' : 'transparent');
    rect.setAttribute('stroke', (+btn.dataset.num === currentNum) ? '#333' : '#bdb76d');

    var txt = btn.getElementsByTagName('text')[0];
    txt.setAttribute('fill', (+btn.dataset.num === currentNum) ? '#333' : '#bdb76d');
    
  });
}

// --- Persistence: save after every change ---

function persist() {
  saveGame(currentNum);
}

// --- Input: number pad ---

numButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentNum = +btn.dataset.num;
    markButtons();
    persist();
  });
});

// --- Input: board ---

G_board.addEventListener('click', e => {
  if (isSolved()) return; // игра окончена — клики не работают

  const cell = e.target.closest('g');
  if (!cell) return;

  const r = +cell.dataset.row;
  const c = +cell.dataset.col;

  if (isGivenCell(r, c)) return; // заданные не трогаем

  if (cellVal(r, c) === EMPTY) {
    if (currentNum !== null && currentNum !== 0) {
      setCell(r, c, currentNum);
      renderAll();
      checkWin();
      persist();
    }
  } else {
    clearCell(r, c);
    renderAll();
    persist();
  }
});

// --- Input: keyboard ---

document.addEventListener('keydown', e => {
  if (/^[1-9]$/.test(e.key)) {
    currentNum = +e.key;
    markButtons();
    persist();
  }

  if (e.key === 'Backspace' || e.key === 'Delete') {
    currentNum = 0;
    markButtons();
    persist();
  }
});

// --- New game & win ---

function newGame() {
  hideWin();
  currentNum = null;
  markButtons();

  localStorage.removeItem('sudoku_board');
  localStorage.removeItem('sudoku_currentNum');

  //loadPuzzle(generatePuzzle(50));
  loadPuzzle(generatePuzzle(HOLES));
  renderAll();
}

newGameBtn.addEventListener('click', newGame);

function checkWin() {
  if (isSolved()) showWin();
}

// --- Startup with persistence ---

const savedNum = loadGame(); // вернёт null, если сохранения нет

if (savedNum !== null) {
  currentNum = savedNum;
  markButtons();
} else {
  loadPuzzle(generatePuzzle(HOLES));
}

renderAll();

/*BTN_hint.addEventListener('click', () => {
  const hint = useHint();
  
  if (hint) {
    console.log(`Подсказка: клетка [${hint.r + 1}, ${hint.c + 1}] = ${hint.value}`);
    // подсветим клетку, чтобы игрок видел, куда открыли цифру
    const cellEl = document.querySelector(
      `.cell[data-r="${hint.r}"][data-c="${hint.c}"]`
    );

    if (cellEl) cellEl.classList.add('hinted');

    renderAll();

    let cellHinted = document.querySelector(
      `[data-row="${hint.r}"][data-col="${hint.c}"]`
    );
    cellHinted.getElementsByTagName('text')[0].setAttribute('fill','green');

  } else {
    console.log('Пустых клеток не осталось — поле заполнено.');
  }
});*/

BTN_hint.addEventListener('click', () => {
  const hint = useHint();
  if (!hint) { console.log('Пустых клеток не осталось'); return; }

  renderAll(); // клетки пересоздались, cellEls обновился в makeCell

  const cell = cells[hint.r][hint.c]; // прямой доступ, никаких querySelector
	
  cell.querySelectorAll('rect')[0].style.fill = 'lightgreen';
  cell.querySelector('text').style.fill = '#fff';
});
