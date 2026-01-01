
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;
let snake, direction, apple, gameOver;

function init() {
    snake = [{x: 9 * box, y: 9 * box}];
    direction = "RIGHT";
    apple = {
        x: Math.floor(Math.random() * 19) * box,
        y: Math.floor(Math.random() * 19) * box
    };
    gameOver = false;
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

function draw() {
    if (gameOver) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00f7ff" : "#00c6ff";
        ctx.fillRect(part.x, part.y, box, box);
    });

    // Draw apple
    ctx.fillStyle = "red";
    ctx.fillRect(apple.x, apple.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "LEFT") headX -= box;
    if (direction === "UP") headY -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "DOWN") headY += box;

    // Wall collision
    if (headX < 0 || headY < 0 || headX >= canvas.width || headY >= canvas.height) {
        alert("❌ You Lost! Snake hit the wall.");
        gameOver = true;
        return;
    }

    // Apple collision (win condition)
    if (headX === apple.x && headY === apple.y) {
        alert("🎉 You Won! Snake ate the apple.");
        gameOver = true;
        return;
    } else {
        snake.pop();
    }

    snake.unshift({x: headX, y: headY});
}

function restartGame() {
    init();
}

init();
setInterval(draw, 150);
