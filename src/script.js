const grid = document.getElementById("grid");
const cols = 16;
const rows = 16;
grid.style.cssText += `--grid-cols:${cols};--grid-rows:${rows};`;

const storage = [];
let selectedRow = 0;
let selectedCol = 0;
let lastRow = selectedRow;
let lastCol = selectedCol;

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

const selectSq = (row, col) => {
  storage[lastRow][lastCol].classList.remove("selected");
  storage[row][col].classList.add("selected");
  lastRow = row;
  lastCol = col;
};

const moveSq = (dir) => {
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

selectSq(selectedRow, selectedCol);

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
