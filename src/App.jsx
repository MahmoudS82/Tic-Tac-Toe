// import { useState } from "react";

// function Start({handleStart}) {
//   return (
//     <div>
//       <h3>Start with X | O</h3>
//       <button onClick = {() => handleStart("X")}>X</button>
//       <button onClick = {() => handleStart("O")}>O</button>
//     </div>
//   );
// }

// export default function Board() {

//   const [squares, setSquares] = useState(Array(9).fill(null))
//   const [xIsNext, setXIsNext] = useState(true)
//   const [startIsNow, setStartIsNow] = useState(true)

//   function handleStart(player) {
//     setXIsNext(player === "X")
//     setStartIsNow(!startIsNow)
//   }

//   function handleClick(i) {
//     if (squares[i] || checkWinner(squares)) return
//     const newSquares = squares.slice()
//     if (xIsNext) {
//       newSquares[i] = "X"
//     }
//     else newSquares[i] = "O"
//     setSquares(newSquares)
//     setXIsNext(!xIsNext)
//   }

//   const tie = squares.every(square => square !== null)

//   const winner = checkWinner(squares);
//   let status
//   if (winner) {
//     status = "Winner is: " + winner
//   }
//   else if (tie) {
//     status = "It is a tie"
//   }
//   else {
//     status = "Next Player: " + (xIsNext ? "X" : "O")
//   }

//   return (
//     <>
//       {startIsNow ? (
//         <Start handleStart={handleStart} />
//       ) : (
//         <div>
//           {" "}
//           <div>{status}</div>
//           <div className="board-row">
//             <Square onSquareClick={() => handleClick(0)} value={squares[0]} />
//             <Square onSquareClick={() => handleClick(1)} value={squares[1]} />
//             <Square onSquareClick={() => handleClick(2)} value={squares[2]} />
//           </div>
//           <div className="board-row">
//             <Square onSquareClick={() => handleClick(3)} value={squares[3]} />
//             <Square onSquareClick={() => handleClick(4)} value={squares[4]} />
//             <Square onSquareClick={() => handleClick(5)} value={squares[5]} />
//           </div>
//           <div className="board-row">
//             <Square onSquareClick={() => handleClick(6)} value={squares[6]} />
//             <Square onSquareClick={() => handleClick(7)} value={squares[7]} />
//             <Square onSquareClick={() => handleClick(8)} value={squares[8]} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// function checkWinner(checkedSquares) {
//   const winPatterns = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 4, 8],
//     [2, 4, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 3, 6],
//   ];

//   for(let i = 0; i < winPatterns.length; i++) {
//     const [a, b, c] = winPatterns[i]
//     if (checkedSquares[a] && checkedSquares[a] === checkedSquares[b] && checkedSquares[a] === checkedSquares[c] ) {
//       return checkedSquares[a];
//     }
//   }
//   return null

// }

// function Square({ value, onSquareClick }) {
//   return (
//     <button className="square" onClick={onSquareClick}>
//       {value}
//     </button>
//   );
// }

import { useState } from "react";

function Start({ handleStart }) {
  return (
    <div className="card start-screen">
      <h3>Choose your player</h3>
      <div className="button-group">
        <button className="btn btn-x" onClick={() => handleStart("X")}>
          Play as X
        </button>
        <button className="btn btn-o" onClick={() => handleStart("O")}>
          Play as O
        </button>
      </div>
    </div>
  );
}

function Square({ value, onSquareClick }) {
  const valueClass = value === "X" ? "text-x" : value === "O" ? "text-o" : "";

  return (
    <button className={`square ${valueClass}`} onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [startIsNow, setStartIsNow] = useState(true);

  function handleStart(player) {
    setXIsNext(player === "X");
    setStartIsNow(false);
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setStartIsNow(true);
  }

  function handleClick(i) {
    if (squares[i] || checkWinner(squares)) return;
    const newSquares = squares.slice();
    newSquares[i] = xIsNext ? "X" : "O";
    setSquares(newSquares);
    setXIsNext(!xIsNext);
  }

  const tie = squares.every((square) => square !== null);
  const winner = checkWinner(squares);

  let status;
  let statusClass = "status";

  if (winner) {
    status = "Winner is: " + winner + " 🎉";
    statusClass += " status-win";
  } else if (tie) {
    status = "It's a tie! 🤝";
    statusClass += " status-tie";
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }

  return (
    <div className="app-container">
      {startIsNow ? (
        <Start handleStart={handleStart} />
      ) : (
        <div className="card game-card">
          <div className={statusClass}>{status}</div>

          <div className="board">
            {squares.map((square, i) => (
              <Square
                key={i}
                onSquareClick={() => handleClick(i)}
                value={square}
              />
            ))}
          </div>

          {(winner || tie) && (
            <button className="btn btn-reset" onClick={handleReset}>
              Play Again
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function checkWinner(checkedSquares) {
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], 
    [0, 4, 8],
    [2, 4, 6],
    [1, 4, 7], 
    [2, 5, 8],
    [0, 3, 6], 
  ];

  for (let i = 0; i < winPatterns.length; i++) {
    const [a, b, c] = winPatterns[i];
    if (
      checkedSquares[a] &&
      checkedSquares[a] === checkedSquares[b] &&
      checkedSquares[a] === checkedSquares[c]
    ) {
      return checkedSquares[a];
    }
  }
  return null;
}
