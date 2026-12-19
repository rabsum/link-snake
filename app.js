(() => {
  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  let snake = [];
  let direction = { x: 1, y: 0 };
  let nextDirection = direction;
  let score = 0;
  let gameRunning = true;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    snake = [{ x: Math.floor(canvas.width / 2), y: Math.floor(canvas.height / 2) }];
    score = 0;
    scoreEl.textContent = `Score: ${score}`;
    gameRunning = true;
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    snake.forEach((cell, index) => {
      ctx.fillStyle = index === 0 ? '#ff0066' : '#4de1ff';
      ctx.fillRect(cell.x, cell.y, 10, 10);
    });
  }

  function update() {
    if (!gameRunning) return;
    direction = nextDirection;
    const head = {
      x: snake[0].x + direction.x,
      y: snake[0].y + direction.y
    };
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
      gameRunning = false;
      return;
    }
    snake.unshift({ ...head });
    if (snake.length % 10 === 0) {
      score++;
      scoreEl.textContent = `Score: ${score}`;
    }
    draw();
    requestAnimationFrame(update);
  }

  function handleKey(e) {
    if (e.key === 'ArrowUp' && direction.y === 0) nextDirection = { x: 0, y: -1 };
    else if (e.key === 'ArrowDown' && direction.y === 0) nextDirection = { x: 0, y: 1 };
    else if (e.key === 'ArrowLeft' && direction.x === 0) nextDirection = { x: -1, y: 0 };
    else if (e.key === 'ArrowRight' && direction.x === 0) nextDirection = { x: 1, y: 0 };
  }

  function init() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('keydown', handleKey);
    canvas.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      canvas._touchStartX = touch.clientX;
      canvas._touchStartY = touch.clientY;
    });
    canvas.addEventListener('touchend', (e) => {
      const touch = e.changedTouches[0];
      if (canvas._touchStartX !== undefined) {
        const dx = touch.clientX - canvas._touchStartX;
        const dy = touch.clientY - canvas._touchStartY;
        if (Math.abs(dx) > Math.abs(dy)) {
          if (dx > 0 && direction.x === 0) nextDirection = { x: 1, y: 0 };
          else if (dx < 0 && direction.x === 0) nextDirection = { x: -1, y: 0 };
        } else {
          if (dy > 0 && direction.y === 0) nextDirection = { x: 0, y: 1 };
          else if (dy < 0 && direction.y === 0) nextDirection = { x: 0, y: -1 };
        }
        canvas._touchStartX = undefined;
      }
    });
    requestAnimationFrame(update);
  }

  init();
})();