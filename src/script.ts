const grid = document.getElementById("grid");
const COLS_COUNT = 16;
const ROWS_COUNT = 16;

const storage: HTMLElement[][] = [];
let selectedRow = 0;
let selectedCol = 0;
let lastRow = selectedRow;
let lastCol = selectedCol;

let snakeLength = 3;
let snakeCords: [number, number][] = [[selectedRow, selectedCol]];

const setup = () => {
  if (!grid) return;

  grid.style.cssText += `--grid-cols:${COLS_COUNT};--grid-rows:${ROWS_COUNT};`;

  for (let i = 0; i < ROWS_COUNT; i++) {
    const rowStorage = [];
    for (let ii = 0; ii < COLS_COUNT; ii++) {
      const element = document.createElement("span");
      element.classList.add("sq");
      rowStorage.push(element);
      grid.appendChild(element);
    }
    storage.push(rowStorage);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "h") {
      // moveSq("left");
      moveSq1("left");
    }
    if (e.key === "ArrowRight" || e.key === "l") {
      // moveSq("right");
      moveSq1("right");
    }
    if (e.key === "ArrowUp" || e.key === "k") {
      // moveSq("up");
      moveSq1("up");
    }
    if (e.key === "ArrowDown" || e.key === "j") {
      // moveSq("down");
      moveSq1("down");
    }
  });

  selectSq(selectedRow, selectedCol);
};
type Direction = "left" | "right" | "up" | "down";
type Vector = [number, number];

const selectSq = (row: number, col: number) => {
  storage[lastRow][lastCol].classList.remove("selected");
  storage[row][col].classList.add("selected");
  lastRow = row;
  lastCol = col;
};

const paintSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.add("selected");
const clearSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.remove("selected");

const getNextSq = (loc: Vector, dir: Direction): Vector => {
  const [row, col] = loc;

  if (dir === "left") {
    if (col === 0) {
      return [row, COLS_COUNT - 1];
    } else {
      return [row, col - 1];
    }
  }

  if (dir === "right") {
    if (col === COLS_COUNT - 1) {
      return [row, 0];
    } else {
      return [row, col + 1];
    }
  }

  if (dir === "up") {
    if (row === 0) {
      return [ROWS_COUNT - 1, col];
    } else {
      return [row - 1, col];
    }
  }

  if (dir === "down") {
    if (row === ROWS_COUNT - 1) {
      return [0, col];
    } else {
      return [row + 1, col];
    }
  }

  return [row, col];
};
const moveSq1 = (dir: Direction) => {
  const snakeHead = snakeCords[0];
  const nextSnake = [getNextSq(snakeHead, dir)];
  paintSq(nextSnake[0]);

  for (let index = 0; index < snakeCords.length; index++) {
    const sq = snakeCords[index];
    if (index < snakeLength - 1) {
      nextSnake.push(sq);
      paintSq(sq);
    } else {
      clearSq(sq);
    }
  }
  snakeCords = nextSnake;
};
const moveSq = (dir: Direction) => {
  if (dir === "left") {
    if (selectedCol === 0) {
      selectedCol = COLS_COUNT - 1;
    } else {
      selectedCol = selectedCol - 1;
    }
  }

  if (dir === "right") {
    if (selectedCol === COLS_COUNT - 1) {
      selectedCol = 0;
    } else {
      selectedCol = selectedCol + 1;
    }
  }

  if (dir === "up") {
    if (selectedRow === 0) {
      selectedRow = ROWS_COUNT - 1;
    } else {
      selectedRow = selectedRow - 1;
    }
  }

  if (dir === "down") {
    if (selectedRow === ROWS_COUNT - 1) {
      selectedRow = 0;
    } else {
      selectedRow = selectedRow + 1;
    }
  }
  selectSq(selectedRow, selectedCol);
};

setup();
