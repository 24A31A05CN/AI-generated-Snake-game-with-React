import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 }
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 70;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const directionRef = useRef(direction);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
    gameContainerRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (gameOver || isPaused) return;

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isPaused]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(currentDir);
        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameInterval);
  }, [food, gameOver, isPaused, generateFood]);

  const handleGameOver = () => {
    setGameOver(true);
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div 
      className="flex flex-col items-center justify-center p-6 bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.15)]"
      ref={gameContainerRef}
      tabIndex={0}
    >
      {/* Header / Score */}
      <div className="flex justify-between w-full max-w-[400px] mb-6 px-2">
        <div className="flex flex-col border-2 border-dashed border-indigo-400 p-2 -m-2">
          <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Score</span>
          <span className="text-green-400 font-mono text-2xl font-bold shadow-green-400/50 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">High Score</span>
          <span className="text-cyan-400 font-mono text-2xl font-bold shadow-cyan-400/50 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">{highScore}</span>
        </div>
      </div>

      {/* Game Grid */}
      <div className="relative bg-zinc-950 border-2 border-zinc-800 rounded-lg overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
        <div 
          className="grid"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const snakeIndex = snake.findIndex(segment => segment.x === x && segment.y === y);
            const isHead = snakeIndex === 0;
            const isBody = snakeIndex > 0;
            const isFood = food.x === x && food.y === y;

            let cellStyle = {};
            let cellClass = "w-full h-full border-[0.5px] border-zinc-900/30 ";

            if (isHead) {
              cellClass += "bg-green-400 shadow-[0_0_15px_#4ade80] z-10 rounded-sm";
            } else if (isBody) {
              cellClass += "bg-green-500 rounded-sm";
              const fadeRatio = 1 - (snakeIndex / snake.length) * 0.85;
              cellStyle = { 
                opacity: fadeRatio,
                boxShadow: `0 0 ${12 * fadeRatio}px rgba(34, 197, 94, ${fadeRatio})`
              };
            } else if (isFood) {
              cellClass += "bg-pink-500 shadow-[0_0_12px_#ec4899] rounded-full scale-75";
            } else {
              cellClass += "bg-transparent";
            }

            return (
              <div 
                key={i} 
                className={cellClass}
                style={cellStyle}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <div className="w-64 h-12 bg-gradient-to-r from-red-500 to-pink-500 mb-2 shadow-[0_0_15px_rgba(239,68,68,0.5)]"></div>
            <p className="text-zinc-300 font-mono mb-6">Final Score: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-mono uppercase tracking-widest rounded border border-zinc-600 hover:border-green-400 hover:text-green-400 transition-all hover:shadow-[0_0_15px_rgba(74,222,128,0.4)]"
            >
              Play Again
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-20">
            <h2 className="text-3xl font-black text-cyan-400 tracking-widest drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">PAUSED</h2>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="mt-6 text-zinc-500 font-mono text-xs text-center">
        Use <span className="text-zinc-300">WASD</span> or <span className="text-zinc-300">Arrow Keys</span> to move<br/>
        Press <span className="text-zinc-300">Space</span> to pause
      </div>
    </div>
  );
}
