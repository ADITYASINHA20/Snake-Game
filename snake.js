const board = document.getElementById("gameBoard");
const scoreDisplay = document.getElementById("Score");

const startBtn = document.getElementById("startBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const resetBtn = document.getElementById("resetBtn");
const newGameBtn = document.getElementById("newGameBtn");

const gridSize = 30;
const boxSize = 20;

let snake = [{ x: 10, y: 10 }];
let food = { x: 40, y: 40 };
let direction = { x: 1, y: 0 };
let score = 0;
let gameInterval = null;
function draw() {
  board.innerHTML = "";

  snake.forEach(part => {
    const segment = document.createElement("div");
    segment.style.width = `${boxSize}px`;
    segment.style.height = `${boxSize}px`;
    segment.style.position = "absolute";
    segment.style.left = `${part.x * boxSize}px`;
    segment.style.top = `${part.y * boxSize}px`;
    segment.style.backgroundColor = "lime";
    segment.style.borderRadius = "4px";
    board.appendChild(segment);
  });

  const foodEl = document.createElement("div");
  foodEl.style.width = `${boxSize}px`;
  foodEl.style.height = `${boxSize}px`;
  foodEl.style.position = "absolute";
  foodEl.style.left = `${food.x * boxSize}px`;
  foodEl.style.top = `${food.y * boxSize}px`;
  foodEl.style.backgroundColor = "red";
  foodEl.style.borderRadius = "50%";
  board.appendChild(foodEl);
}

function generateFood() {
  food = {
    x: Math.floor(Math.random() * gridSize),
    y: Math.floor(Math.random() * gridSize),
  };
}

function update() {
  const newHead = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  if (
    newHead.x < 0 || newHead.x >= gridSize ||
    newHead.y < 0 || newHead.y >= gridSize
  ) {
    clearInterval(gameInterval);
    alert("Game Over!");
    return;
  }

  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === newHead.x && snake[i].y === newHead.y) {
      clearInterval(gameInterval);
      alert("Game Over!");
      return;
    }
  }

  if (newHead.x === food.x && newHead.y === food.y) {
    score++;
    scoreDisplay.textContent = "Score: " + score;
    snake.unshift(newHead);
    generateFood();
  } else {
    snake.pop();
    snake.unshift(newHead);
  }

  draw();
}

window.addEventListener("keydown", e => {
  switch (e.key) {
    case "ArrowUp":
      if (direction.y === 0) direction = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      if (direction.y === 0) direction = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      if (direction.x === 0) direction = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      if (direction.x === 0) direction = { x: 1, y: 0 };
      break;
  }
});

startBtn.addEventListener("click", () => {
  if (gameInterval) clearInterval(gameInterval);
  generateFood();
  gameInterval = setInterval(update, 200);
});
playAgainBtn.addEventListener("click", () => {
  if (gameInterval) clearInterval(gameInterval);
  snake = [{ x: 5, y: 5 }];
  direction = { x: 1, y: 0 };
  draw();
  gameInterval = setInterval(update, 200);
});

// Reset button resets everything including score
resetBtn.addEventListener("click", () => {
  if (gameInterval) clearInterval(gameInterval);
  snake = [{ x: 5, y: 5 }];
  direction = { x: 1, y: 0 };
  score = 0;
  scoreDisplay.textContent = "Score: 0";
  generateFood();
  draw();
});

// New Game button acts like reset for now
newGameBtn.addEventListener("click", () => {
  resetBtn.click(); // Just call reset button for now
});
