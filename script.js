
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 400;

let snake = [{ x: 200, y: 200 }];
let direction = "RIGHT";
let food = { x: 100, y: 100 };
let score = 0;
let level = 1;
let speed = 200; // ms
let gameInterval;
let isPaused = false;

// Audio
const bgMusic = document.getElementById("bgMusic");
const gameOverSound = document.getElementById("gameOverSound");
const levelUpSound = document.getElementById("levelUpSound");
bgMusic.volume = 0.3;

// Draw
function drawSnake() {
  ctx.fillStyle = "#0ff";
  snake.forEach((part, index) => {
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#0ff";
    ctx.fillRect(part.x, part.y, 20, 20);
  });
}

function drawFood() {
  ctx.fillStyle = "#f0f";
  ctx.shadowBlur = 20;
  ctx.shadowColor = "#f0f";
  ctx.fillRect(food.x, food.y, 20, 20);
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Controls
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

document.getElementById("up").onclick = () => direction !== "DOWN" && (direction = "UP");
document.getElementById("down").onclick = () => direction !== "UP" && (direction = "DOWN");
document.getElementById("left").onclick = () => direction !== "RIGHT" && (direction = "LEFT");
document.getElementById("right").onclick = () => direction !== "LEFT" && (direction = "RIGHT");

// Buttons
document.getElementById("pauseBtn").onclick = () => {
  if (isPaused) {
    isPaused = false;
    startGame();
    bgMusic.play();
  } else {
    isPaused = true;
    clearInterval(gameInterval);
    bgMusic.pause();
  }
};

document.getElementById("replayBtn").onclick = () => {
  resetGame();
  startGame();
};

// Game logic
function moveSnake() {
  let head = { ...snake[0] };
  if (direction === "UP") head.y -= 20;
  if (direction === "DOWN") head.y += 20;
  if (direction === "LEFT") head.x -= 20;
  if (direction === "RIGHT") head.x += 20;

  // Wall collision
  if (head.x < 0 || head.y < 0 || head.x >= canvas.width || head.y >= canvas.height) {
    endGame();
    return;
  }

  // Self collision
  if (snake.some((part) => part.x === head.x && part.y === head.y)) {
    endGame();
    return;
  }

  snake.unshift(head);

  // Food
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    document.getElementById("score").textContent = `Score: ${score}`;

    // Level up
    if (score % 100 === 0) {
      level++;
      speed = speed * 0.98; // Increase difficulty 2%
      document.getElementById("level").textContent = `Level: ${level}`;
      levelUpSound.play();
      restartGameLoop();
    }

    placeFood();
  } else {
    snake.pop();
  }
}

function placeFood() {
  food.x = Math.floor(Math.random() * (canvas.width / 20)) * 20;
  food.y = Math.floor(Math.random() * (canvas.height / 20)) * 20;
}

function gameLoop() {
  if (isPaused) return;
  clearCanvas();
  drawFood();
  moveSnake();
  drawSnake();
}

function startGame() {
  bgMusic.play();
  gameInterval = setInterval(gameLoop, speed);
}

function restartGameLoop() {
  clearInterval(gameInterval);
  gameInterval = setInterval(gameLoop, speed);
}

function resetGame() {
  snake = [{ x: 200, y: 200 }];
  direction = "RIGHT";
  score = 0;
  level = 1;
  speed = 200;
  document.getElementById("score").textContent = "Score: 0";
  document.getElementById("level").textContent = "Level: 1";
  placeFood();
}

function endGame() {
  clearInterval(gameInterval);
  bgMusic.pause();
  gameOverSound.play();
  alert("Game Over! Your score: " + score);
}

resetGame();
startGame();
