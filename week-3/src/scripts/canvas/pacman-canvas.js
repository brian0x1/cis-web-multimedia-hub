const TILE_SIZE = 24;
const MOVE_DELAY = 125;

const MAP_SOURCE = [
  "################",
  "#..............#",
  "#.####.##.####.#",
  "#o####.##.####o#",
  "#..............#",
  "#.##.######.##.#",
  "#....#....#....#",
  "####.#.##.#.####",
  "   #.#    #.#   ",
  "####.#.##.#.####",
  "    .  ##  .    ",
  "####.#.##.#.####",
  "#..............#",
  "#.####.##.####.#",
  "#o............o#",
  "################"
];

const DIRECTIONS = {
  ArrowLeft: { x: -1, y: 0, angle: Math.PI },
  ArrowRight: { x: 1, y: 0, angle: 0 },
  ArrowUp: { x: 0, y: -1, angle: -Math.PI / 2 },
  ArrowDown: { x: 0, y: 1, angle: Math.PI / 2 },
  a: { x: -1, y: 0, angle: Math.PI },
  d: { x: 1, y: 0, angle: 0 },
  w: { x: 0, y: -1, angle: -Math.PI / 2 },
  s: { x: 0, y: 1, angle: Math.PI / 2 }
};

export function startCanvasPacman({
  canvas,
  coordinatesElement,
  scoreElement,
  stateElement,
  onCollect
}) {
  const context = canvas.getContext("2d");
  const maze = MAP_SOURCE.map((row) => row.split(""));

  const pacman = {
    column: 7,
    row: 14,
    direction: { x: 0, y: 0, angle: 0 },
    requestedDirection: { x: 0, y: 0, angle: 0 }
  };

  let score = 0;
  let lastMoveTime = 0;
  let pelletsLeft = maze.flat().filter((cell) => cell === "." || cell === "o").length;

  function isWalkable(column, row) {
    const cell = maze[row]?.[column];
    return cell !== undefined && cell !== "#";
  }

  function canMove(direction) {
    if (direction.x === 0 && direction.y === 0) {
      return false;
    }

    return isWalkable(
      pacman.column + direction.x,
      pacman.row + direction.y
    );
  }

  function updateReadout() {
    const pixelX = pacman.column * TILE_SIZE;
    const pixelY = pacman.row * TILE_SIZE;

    coordinatesElement.textContent =
      `X: ${pixelX} px | Y: ${pixelY} px | ` +
      `Tile: (${pacman.column}, ${pacman.row})`;

    scoreElement.textContent =
      `Score: ${score} | Pellets: ${pelletsLeft}`;
  }

  function collectPellet() {
    const cell = maze[pacman.row][pacman.column];

    if (cell === "." || cell === "o") {
      maze[pacman.row][pacman.column] = " ";
      score += cell === "o" ? 50 : 10;
      pelletsLeft -= 1;

      if (typeof onCollect === "function") {
        onCollect();
      }

      if (pelletsLeft === 0) {
        stateElement.textContent = "CLEARED";
      }
    }
  }

  function movePacman() {
    if (canMove(pacman.requestedDirection)) {
      pacman.direction = { ...pacman.requestedDirection };
    }

    if (canMove(pacman.direction)) {
      pacman.column += pacman.direction.x;
      pacman.row += pacman.direction.y;
      collectPellet();
      updateReadout();
    }
  }

  function drawWall(column, row) {
    const x = column * TILE_SIZE;
    const y = row * TILE_SIZE;

    context.fillStyle = "#071458";
    context.fillRect(x, y, TILE_SIZE, TILE_SIZE);

    context.strokeStyle = "#2547ff";
    context.lineWidth = 2;
    context.strokeRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
  }

  function drawPellet(column, row, powerPellet) {
    const centerX = column * TILE_SIZE + TILE_SIZE / 2;
    const centerY = row * TILE_SIZE + TILE_SIZE / 2;

    context.beginPath();
    context.fillStyle = "#ffd9bd";
    context.arc(
      centerX,
      centerY,
      powerPellet ? 5 : 2.5,
      0,
      Math.PI * 2
    );
    context.fill();
  }

  function drawPacman(timestamp) {
    const centerX = pacman.column * TILE_SIZE + TILE_SIZE / 2;
    const centerY = pacman.row * TILE_SIZE + TILE_SIZE / 2;
    const mouth = 0.18 + Math.abs(Math.sin(timestamp / 90)) * 0.2;
    const facing = pacman.direction.angle;

    context.beginPath();
    context.moveTo(centerX, centerY);
    context.arc(
      centerX,
      centerY,
      TILE_SIZE / 2 - 2,
      facing + mouth,
      facing + Math.PI * 2 - mouth
    );
    context.closePath();
    context.fillStyle = "#ffe600";
    context.fill();
  }

  function draw(timestamp) {
    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);

    for (let row = 0; row < maze.length; row += 1) {
      for (let column = 0; column < maze[row].length; column += 1) {
        const cell = maze[row][column];

        if (cell === "#") {
          drawWall(column, row);
        } else if (cell === "." || cell === "o") {
          drawPellet(column, row, cell === "o");
        }
      }
    }

    drawPacman(timestamp);
  }

  function gameLoop(timestamp) {
    if (timestamp - lastMoveTime >= MOVE_DELAY) {
      movePacman();
      lastMoveTime = timestamp;
    }

    draw(timestamp);
    window.requestAnimationFrame(gameLoop);
  }

  window.addEventListener("keydown", (event) => {
    const direction = DIRECTIONS[event.key];

    if (direction) {
      event.preventDefault();
      pacman.requestedDirection = { ...direction };
      stateElement.textContent = "RUNNING";
    }
  });

  updateReadout();
  window.requestAnimationFrame(gameLoop);
}
