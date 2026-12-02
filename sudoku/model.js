// model.js
// Pure Sudoku logic. No DOM, no rendering — only data and rules.

const SIZE = 9;
const EMPTY = null;

// Difficulty presets: number of cells to remove from a full solution.
// Note: actual removal count may end up slightly lower, because the
// algorithm refuses to delete a digit when uniqueness would be lost.
const DIFFICULTY = {
  easy:   40,  // ~41 givens — solvable with singles almost exclusively
  medium: 50,  // requires pairs / limited candidate analysis
  hard:   55   // minimal givens, long deduction chains
};

// board[r][c] represents an abstract cell:
// val     – current value: null or 1–9
// isGiven – true if this digit is part of the initial puzzle (cannot be changed)
const board = Array.from({ length: SIZE }, () =>
  Array.from({ length: SIZE }, () => ({ val: EMPTY, isGiven: false }))
);

// Full solution of the current puzzle (9x9 of digits), needed for hints.
// Kept in memory only; after a page reload it is lazily rebuilt
// from the given digits via ensureSolution().
let solution = null;

// --- Accessors ---

function cellVal(r, c) {
  return board[r][c].val;
}

function setCell(r, c, num) {
  board[r][c].val = num;
}

function clearCell(r, c) {
  board[r][c].val = EMPTY;
}

// --- Validation Rules ---

function isInRow(r, num) {
  return board[r].some(cell => cell.val === num);
}

function isInCol(c, num) {
  return board.some(row => row[c].val === num);
}

function isInBox(r, c, num) {
  const startR = Math.floor(r / 3) * 3;
  const startC = Math.floor(c / 3) * 3;
  for (let dr = 0; dr < 3; dr++) {
    for (let dc = 0; dc < 3; dc++) {
      if (board[startR + dr][startC + dc].val === num) return true;
    }
  }
  return false;
}

function canPlace(r, c, num) {
  if (board[r][c].isGiven) return false;   // Cannot change given digits
  if (num === EMPTY) return true;          // Clearing a cell is always allowed
  return !isInRow(r, num) && !isInCol(c, num) && !isInBox(r, c, num);
}

// --- Game State Helpers ---

function isFull() {
  return board.every(row => row.every(cell => cell.val !== EMPTY));
}

/**
 * Load a puzzle from a 2D array.
 * Example puzzleData:
 * [
 *   [5, 3, 0, 0, 7, 0, 0, 0, 0],
 *   [6, 0, 0, 1, 9, 5, 0, 0, 0],
 *   ...
 * ]
 */
function loadPuzzle(puzzleData) {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const val = puzzleData[r][c];
      board[r][c].val = (val === 0 || val === null) ? EMPTY : val;
      board[r][c].isGiven = (val !== 0 && val !== null);
    }
  }
}

// --- Puzzle Generation ---

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function findEmpty() {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (board[r][c].val === EMPTY) return { r, c };
  return null;
}

function solve() {
  const spot = findEmpty();
  if (!spot) return true; // no empty cells left — board is complete

  const { r, c } = spot;
  const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  for (const num of digits) {
    if (canPlace(r, c, num)) {
      board[r][c].val = num;
      if (solve()) return true;
      board[r][c].val = EMPTY; // dead end — undo and try next digit
    }
  }
  return false;
}

// --- Uniqueness check ---
// Operates on a plain numeric grid (0 = empty), independent from the
// global `board` and its `isGiven` flags, so it is side-effect free.

// Can `num` be placed at (r, c) without violating row/col/box rules?
function fitsInGrid(grid, r, c, num) {
  for (let i = 0; i < SIZE; i++) {
    if (grid[r][i] === num) return false;
    if (grid[i][c] === num) return false;
  }
  const startR = Math.floor(r / 3) * 3;
  const startC = Math.floor(c / 3) * 3;
  for (let dr = 0; dr < 3; dr++)
    for (let dc = 0; dc < 3; dc++)
      if (grid[startR + dr][startC + dc] === num) return false;
  return true;
}

// Counts solutions, but stops as soon as `limit` is reached.
// Returns 0, 1 or 2 — that is enough to check uniqueness cheaply.
function countSolutions(grid, limit = 2) {
  // find the first empty cell
  let spot = null;
  for (let r = 0; r < SIZE && !spot; r++)
    for (let c = 0; c < SIZE; c++)
      if (grid[r][c] === 0) { spot = { r, c }; break; }

  if (!spot) return 1; // no empty cells — one complete solution found

  const { r, c } = spot;
  let total = 0;
  for (let num = 1; num <= 9; num++) {
    if (fitsInGrid(grid, r, c, num)) {
      grid[r][c] = num;
      total += countSolutions(grid, limit - total);
      grid[r][c] = 0; // backtrack
      if (total >= limit) break; // second solution found — stop early
    }
  }
  return total;
}

// --- Solution solving (independent copy) ---

// Solves a plain numeric grid (0 = empty) in place, without touching
// the global `board`. Player's wrong digits therefore never interfere.
function solveGrid(grid) {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (grid[r][c] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (fitsInGrid(grid, r, c, num)) {
            grid[r][c] = num;
            if (solveGrid(grid)) return true;
            grid[r][c] = 0; // dead end — backtrack
          }
        }
        return false; // no valid digit for this cell
      }
  return true; // board is complete
}

// Lazily (re)builds `solution` from the given digits only.
// Used after loadGame(), when the in-memory solution is gone.
function ensureSolution() {
  if (solution) return true;

  const givens = board.map(row =>
    row.map(cell => cell.isGiven ? cell.val : 0)
  );

  if (!solveGrid(givens)) return false; // corrupt data — cannot recover
  solution = givens;
  return true;
}

// --- Puzzle Generation (unique-solution guaranteed) ---

function generatePuzzle(holes = 50) {
  // 1. reset and fill with a random complete solution
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) {
      board[r][c].val = EMPTY;
      board[r][c].isGiven = false;
    }
  solve();

  // remember the full solution BEFORE any digit is removed
  solution = board.map(row => row.map(cell => cell.val));

  // 2. remove digits one by one, keeping the solution unique:
  //    if removing a digit yields more than one solution, put it back
  const positions = [];
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      positions.push([r, c]);
  shuffle(positions);

  let removed = 0;
  for (const [r, c] of positions) {
    if (removed >= holes) break;

    const backup = board[r][c].val;
    board[r][c].val = EMPTY;

    const snapshot = board.map(row =>
      row.map(cell => cell.val === EMPTY ? 0 : cell.val)
    );

    if (countSolutions(snapshot, 2) === 1) {
      removed++;                                  // still unique — keep the hole
    } else {
      board[r][c].val = backup;                   // multiple solutions — restore
    }
  }

  // 3. remaining digits become givens (fixed puzzle clues)
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      board[r][c].isGiven = board[r][c].val !== EMPTY;

  // 4. return the board as puzzle data (0 = empty)
  return board.map(row =>
    row.map(cell => cell.val === EMPTY ? 0 : cell.val)
  );
}

// --- Hints ---

// Reveals one random empty cell (a cell not filled by the player)
// with the correct value and marks it as given, so it cannot be
// changed or cleared afterwards.
// Returns { r, c, value } for the controller to highlight the cell,
// or false if there are no empty cells left.
function useHint() {
  if (!ensureSolution()) return false;

  const empty = [];
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (board[r][c].val === EMPTY) empty.push([r, c]);

  if (empty.length === 0) return false;

  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  board[r][c].val = solution[r][c];
  board[r][c].isGiven = true;

  return { r, c, value: solution[r][c] };
}

// --- Conflict check (ignores the cell itself) ---

// true if the value in this cell duplicates one in its row, col or box
function conflictsAt(r, c) {
  const num = board[r][c].val;
  if (num === EMPTY) return false;

  for (let i = 0; i < SIZE; i++) {
    if (i !== c && board[r][i].val === num) return true; // row
    if (i !== r && board[i][c].val === num) return true; // column
  }

  const startR = Math.floor(r / 3) * 3;
  const startC = Math.floor(c / 3) * 3;
  for (let dr = 0; dr < 3; dr++) {
    for (let dc = 0; dc < 3; dc++) {
      const rr = startR + dr;
      const cc = startC + dc;
      if ((rr !== r || cc !== c) && board[rr][cc].val === num) return true;
    }
  }
  return false;
}

// Access to the given-cell flag for the controller
function isGivenCell(r, c) {
  return board[r][c].isGiven;
}

// --- Win check ---

function hasConflicts() {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (conflictsAt(r, c)) return true;
  return false;
}

function isSolved() {
  return isFull() && !hasConflicts();
}

// --- Persistence helpers ---

function saveGame(currentNumValue) {
  const snapshot = board.map(row =>
    row.map(cell => ({ val: cell.val, isGiven: cell.isGiven }))
  );
  localStorage.setItem('sudoku_board', JSON.stringify(snapshot));
  localStorage.setItem('sudoku_currentNum', currentNumValue);
}


function loadGame() {
  const raw = localStorage.getItem('sudoku_board');
  if (!raw) return null;

  const saved = JSON.parse(raw);
  // Restore the board
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      board[r][c].val = saved[r][c].val;
      board[r][c].isGiven = saved[r][c].isGiven;
    }
  }
  // Invalidate the cached solution — it will be rebuilt lazily
  // by ensureSolution() when the first hint is requested
  solution = null;

  const num = localStorage.getItem('sudoku_currentNum');
  return (num === null) ? null : +num;
}

