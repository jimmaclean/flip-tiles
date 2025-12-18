const grid = document.getElementById("grid");
const t9 = document.getElementById("t9-control");
const COLS_COUNT = 16;
const ROWS_COUNT = 16;

type Direction = "left" | "right" | "up" | "down";
type Vector = [number, number];

const storage: HTMLElement[][] = [];
let startSq: Vector = [
  Math.floor((COLS_COUNT - 1) / 2),
  Math.floor((ROWS_COUNT - 1) / 2),
];

let snakeLength = 3;
let snakeCords: Vector[] = [startSq];
let prize: Vector;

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

  if (t9) {
    t9.addEventListener("keydown", (e) => {
      e.preventDefault();
      if (e.key === "4") {
        moveSq("left");
      }
      if (e.key === "6") {
        moveSq("right");
      }
      if (e.key === "2") {
        moveSq("up");
      }
      if (e.key === "8") {
        moveSq("down");
      }
    });
  }

  paintHeadSq(startSq);
  setPrizeSq();
};

const paintSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.add("selected");
const clearSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.remove("selected");

const paintHeadSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.add("head");
const clearHeadSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.remove("head");

const paintPrizeSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.add("prize");
const clearPrizeSq = (loc: Vector) =>
  storage[loc[0]][loc[1]].classList.remove("prize");

const errorSq = (loc: Vector) => {
  const sq = storage[loc[0]][loc[1]];
  sq.classList.add("error");
  setTimeout(() => sq.classList.remove("error"), 200);
};

const setPrizeSq = () => {
  const nextPrizeSq = generatePrize();
  if (prize) {
    clearPrizeSq(prize);
  }
  paintPrizeSq(nextPrizeSq);
  prize = nextPrizeSq;
};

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

const generatePrize = (): Vector => {
  let randomSq: Vector = [
    getRandomInt(ROWS_COUNT - 1),
    getRandomInt(COLS_COUNT - 1),
  ];
  if (isValidMove(randomSq)) {
    return randomSq;
  } else {
    return generatePrize();
  }
};

const getRandomInt = (max: number): number => {
  return Math.floor(Math.random() * max);
};
const isPrizeMove = (nextSq: Vector): boolean => {
  const [row, col] = nextSq;
  const [prizeRow, prizeCol] = prize;

  return row === prizeRow && col === prizeCol;
};
const isValidMove = (nextSq: Vector): boolean => {
  const [nextRow, nextCol] = nextSq;
  for (let index = 0; index < snakeCords.length; index++) {
    const [row, col] = snakeCords[index];
    if (row === nextRow && col === nextCol) {
      return false;
    }
  }
  return true;
};

const moveSq = (dir: Direction) => {
  const snakeHead = snakeCords[0];
  const nextSq = getNextSq(snakeHead, dir);
  if (isValidMove(nextSq)) {
    const nextSnake = [nextSq];
    paintHeadSq(nextSnake[0]);

    if (isPrizeMove(nextSq)) {
      setPrizeSq();
      snakeLength++;
    }

    for (let index = 0; index < snakeCords.length; index++) {
      const sq = snakeCords[index];
      if (index < snakeLength - 1) {
        nextSnake.push(sq);
        paintSq(sq);
        if (index === 0) {
          clearHeadSq(sq);
        }
      } else {
        clearSq(sq);
      }
    }
    snakeCords = nextSnake;

    if (isPrizeMove(nextSq)) {
      setPrizeSq();
      snakeLength++;
    }
  } else {
    errorSq(snakeHead);
  }
};

setup();
