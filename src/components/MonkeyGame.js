import React, { useState, useEffect, useRef } from 'react';
import './MonkeyGame.css';

const MonkeyGame = () => {
  // Game state
  const [monkeyLane, setMonkeyLane] = useState(1); // 0=left, 1=middle, 2=right
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [obstacles, setObstacles] = useState([]);
  const [coins, setCoins] = useState([]);

  // Refs for game logic
  const gameLoopRef = useRef(null);
  const obstacleCounterRef = useRef(0);
  const coinCounterRef = useRef(0);
  const obstacleIdRef = useRef(0);
  const coinIdRef = useRef(0);

  // Get base speed from level
  const getSpeed = () => 3 + level;

  // Initialize game
  const initGame = () => {
    setMonkeyLane(1);
    setScore(0);
    setLevel(1);
    setGameOver(false);
    setObstacles([]);
    setCoins([]);
    obstacleCounterRef.current = 0;
    coinCounterRef.current = 0;
    obstacleIdRef.current = 0;
    coinIdRef.current = 0;
  };

  // Handle LEFT button click
  const handleLeftClick = () => {
    if (!gameOver && monkeyLane > 0) {
      setMonkeyLane(monkeyLane - 1);
    }
  };

  // Handle RIGHT button click
  const handleRightClick = () => {
    if (!gameOver && monkeyLane < 2) {
      setMonkeyLane(monkeyLane + 1);
    }
  };

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowLeft') handleLeftClick();
      if (e.key === 'ArrowRight') handleRightClick();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [monkeyLane, gameOver]);

  // Main game loop
  useEffect(() => {
    if (gameOver) return;

    gameLoopRef.current = setInterval(() => {
      const speed = getSpeed();

      // Update obstacles (coconuts)
      setObstacles((prevObstacles) => {
        let newObstacles = prevObstacles.map((obs) => ({
          ...obs,
          height: obs.height + speed,
        }));

        // Remove obstacles that went past bottom
        newObstacles = newObstacles.filter((obs) => obs.height < 105);

        // Spawn new obstacles randomly
        obstacleCounterRef.current++;
        if (obstacleCounterRef.current > 40 - level * 3) {
          const randomLane = Math.floor(Math.random() * 3);
          newObstacles.push({
            id: obstacleIdRef.current++,
            lane: randomLane,
            height: 0,
          });
          obstacleCounterRef.current = 0;
        }

        return newObstacles;
      });

      // Update coins
      setCoins((prevCoins) => {
        let newCoins = prevCoins.map((coin) => ({
          ...coin,
          height: coin.height + speed,
        }));

        // Remove coins that went past bottom
        newCoins = newCoins.filter((coin) => coin.height < 105);

        // Spawn new coins randomly
        coinCounterRef.current++;
        if (coinCounterRef.current > 60 - level * 5) {
          const randomLane = Math.floor(Math.random() * 3);
          newCoins.push({
            id: coinIdRef.current++,
            lane: randomLane,
            height: 0,
          });
          coinCounterRef.current = 0;
        }

        return newCoins;
      });

      // Check collisions with obstacles
      setObstacles((prevObstacles) => {
        for (let obs of prevObstacles) {
          if (obs.lane === monkeyLane && obs.height >= 80 && obs.height <= 95) {
            setGameOver(true);
            return prevObstacles;
          }
        }
        return prevObstacles;
      });

      // Check coin collection
      setCoins((prevCoins) => {
        const newCoins = prevCoins.filter((coin) => {
          if (coin.lane === monkeyLane && coin.height >= 80 && coin.height <= 95) {
            setScore((prevScore) => {
              const newScore = prevScore + 10;
              // Check level up
              if (newScore >= level * 100) {
                setLevel((prevLevel) => prevLevel + 1);
              }
              return newScore;
            });
            return false; // Remove collected coin
          }
          return true;
        });
        return newCoins;
      });
    }, 60); // Update every 60ms for smooth gameplay

    return () => clearInterval(gameLoopRef.current);
  }, [gameOver, monkeyLane, level]);

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>🐒 Monkey Rush Game</h1>
        <div className="stats">
          <div className="stat">
            <span>Score:</span>
            <strong>{score}</strong>
          </div>
          <div className="stat">
            <span>Level:</span>
            <strong>{level}</strong>
          </div>
        </div>
      </div>

      <div className="game-board">
        {/* Game lanes background */}
        <div className="lanes">
          <div className="lane"></div>
          <div className="lane"></div>
          <div className="lane"></div>
        </div>

        {/* Obstacles (Coconuts) */}
        {obstacles.map((obs) => (
          <div
            key={`obs-${obs.id}`}
            className="obstacle"
            style={{
              left: `${obs.lane * 33.33 + 16.67}%`,
              top: `${obs.height}%`,
            }}
          >
            🥥
          </div>
        ))}

        {/* Coins */}
        {coins.map((coin) => (
          <div
            key={`coin-${coin.id}`}
            className="coin"
            style={{
              left: `${coin.lane * 33.33 + 16.67}%`,
              top: `${coin.height}%`,
            }}
          >
            💰
          </div>
        ))}

        {/* Monkey Player */}
        <div
          className="monkey"
          style={{
            left: `${monkeyLane * 33.33 + 16.67}%`,
          }}
        >
          🐒
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={handleLeftClick} className="btn btn-left">
          ⬅️ LEFT
        </button>
        <button onClick={handleRightClick} className="btn btn-right">
          RIGHT ➡️
        </button>
      </div>

      {/* Game Over Modal */}
      {gameOver && (
        <div className="game-over-modal">
          <div className="modal-content">
            <h2>Game Over! 😢</h2>
            <div className="final-stats">
              <p>
                Final Score: <strong>{score}</strong>
              </p>
              <p>
                Final Level: <strong>{level}</strong>
              </p>
            </div>
            <button onClick={initGame} className="btn btn-restart">
              🔄 Restart Game
            </button>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="instructions">
        <p>🎮 Use arrow keys or click buttons to move left/right</p>
        <p>🥥 Avoid coconuts | 💰 Collect coins | Level up at 100 points!</p>
      </div>
    </div>
  );
};

export default MonkeyGame;
