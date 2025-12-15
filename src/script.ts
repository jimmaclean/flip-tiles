const grid = document.getElementById("grid");
const cols = 16;
const rows = 16;

const storage: HTMLElement[][] = [];
let selectedRow = 0;
let selectedCol = 0;
let lastRow = selectedRow;
let lastCol = selectedCol;

// let snakeLength = 2;
// const snakeCords: [number, number][] = [[selectedRow, selectedCol]];

const setup = () => {
  if (!grid) return;

  grid.style.cssText += `--grid-cols:${cols};--grid-rows:${rows};`;

  for (let i = 0; i < rows; i++) {
    const rowStorage = [];
    for (let ii = 0; ii < cols; ii++) {
      const element = document.createElement("span");
      element.classList.add("sq");
      rowStorage.push(element);
      grid.appendChild(element);
    }
    storage.push(rowStorage);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "h") {
      moveSq("left");
    }
    if (e.key === "ArrowRight" || e.key === "l") {
      moveSq("right");
    }
    if (e.key === "ArrowUp" || e.key === "k") {
      moveSq("up");
    }
    if (e.key === "ArrowDown" || e.key === "j") {
      moveSq("down");
    }
  });

  selectSq(selectedRow, selectedCol);
};

const selectSq = (row: number, col: number) => {
  storage[lastRow][lastCol].classList.remove("selected");
  storage[row][col].classList.add("selected");
  lastRow = row;
  lastCol = col;
};

const moveSq = (dir: "left" | "right" | "up" | "down") => {
  if (dir === "left") {
    if (selectedCol === 0) {
      selectedCol = cols - 1;
    } else {
      selectedCol = selectedCol - 1;
    }
  }

  if (dir === "right") {
    if (selectedCol === cols - 1) {
      selectedCol = 0;
    } else {
      selectedCol = selectedCol + 1;
    }
  }

  if (dir === "up") {
    if (selectedRow === 0) {
      selectedRow = rows - 1;
    } else {
      selectedRow = selectedRow - 1;
    }
  }

  if (dir === "down") {
    if (selectedRow === rows - 1) {
      selectedRow = 0;
    } else {
      selectedRow = selectedRow + 1;
    }
  }
  selectSq(selectedRow, selectedCol);
};

setup();
