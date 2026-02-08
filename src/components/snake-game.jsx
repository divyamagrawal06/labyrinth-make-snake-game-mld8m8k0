
export default function SnakeGame() {
  const [snake, setSnake] = React.useState([{ x: 1, y: 1 }]);
  const [food, setFood] = React.useState({ x: Math.floor(Math.random() * 10), y: Math.floor(Math.random() * 10) });
  const [direction, setDirection] = React.useState('right');
  const [score, setScore] = React.useState(0);

  const handleKeyPress = (e) => {
    if (e.key === 'ArrowUp' && direction !== 'down') setDirection('up');
    if (e.key === 'ArrowDown' && direction !== 'up') setDirection('down');
    if (e.key === 'ArrowLeft' && direction !== 'right') setDirection('left');
    if (e.key === 'ArrowRight' && direction !== 'left') setDirection('right');
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleMove = () => {
    const head = { x: snake[snake.length - 1].x, y: snake[snake.length - 1].y };
    let newHead;
    switch (direction) {
      case 'up':
        newHead = { x: head.x, y: head.y - 1 };
        break;
      case 'down':
        newHead = { x: head.x, y: head.y + 1 };
        break;
      case 'left':
        newHead = { x: head.x - 1, y: head.y };
        break;
      case 'right':
        newHead = { x: head.x + 1, y: head.y };
        break;
    }

    if (newHead.x < 0 || newHead.x >= 10 || newHead.y < 0 || newHead.y >= 10 || snake.find((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
      alert('Game Over!');
      return;
    }

    if (newHead.x === food.x && newHead.y === food.y) {
      setScore(score + 1);
      setFood({ x: Math.floor(Math.random() * 10), y: Math.floor(Math.random() * 10) });
    } else {
      setSnake(snake.slice(0, -1));
    }

    setSnake((prevSnake) => [newHead, ...prevSnake]);
  };

  React.useEffect(() => {
    const interval = setInterval(handleMove, 1000);
    return () => clearInterval(interval);
  }, [direction, food]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
      }}>
        <div style={{
          width: 20,
          height: 20,
          backgroundColor: 'green',
          position: 'absolute',
          top: snake[0].y * 20,
          left: snake[0].x * 20,
        }}></div>
        <div style={{
          width: 20,
          height: 20,
          backgroundColor: 'red',
          position: 'absolute',
          top: food.y * 20,
          left: food.x * 20,
        }}></div>
      </div>
      <div style={{
        fontSize: 24,
        fontWeight: 'bold',
        margin: 10,
      }}>
        Score: {score}
      </div>
    </div>
  );
}
