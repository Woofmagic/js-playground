// (X): To have components use an internal state, we need this React function:
import { useState } from 'react';

/**
 * React Component
 * @returns HTML <button> thing
 */
export default function Game() {

  // (X): Initalize `history` to be an *array* with *one* Array of 9 `null` types:
  const [history, setHistory] = useState([Array(9).fill(null)]);

  // (X): Store a Number type which indexes the current move of the game:
  const [currentMove, setCurrentMove] = useState(0);

  // (X): Determine the next move based on parity of index:
  const xIsNext = currentMove % 2 === 0;

  // (X): Compute the current square configuration by indexing the `history` Array:
   const currentSquares = history[currentMove];

  // (X): Please supply functions here:
  function handlePlay(nextSquares) {

    // (X): Update the history property in the state by essentially unpacking the Array of Arrays (`history`)
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];

    // (X): Modify the history array by comitting the new array:
    setHistory(nextHistory);

    // (X): Compute the index of the current move:
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    console.log(`> Request to jump to another move: ${nextMove}.`)
    
    // (X): Use React's corresponding state mutator to mutate `currentMove`:
    setCurrentMove(nextMove);

  }

  /**
   * (X): Notice what is returned here: It's an HTML <button> with a 
   * function that is bounded with the ability to jump to a given move
   * (which is actually an index).
   */
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className = "game">
      <div className = "game-board">
        <Board 
        xIsNext = {xIsNext} 
        squares = {currentSquares} 
        onPlay = {handlePlay}/>
      </div>
      <div className = "game-info">
        <ol>{moves}</ ol>
      </div>
    </div>
  );
}

/**
 * React Component
 * @returns HTML <div>
 */
export function Board({ xIsNext, squares, onPlay }) {

  // (X): Please supply functions here:

  /**
   * This function computes if somebody has won the Tic-Tac-Toe game.
   * @param {Array} squares 
   * @returns 
   */
  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  }

  function handleClick(squareIndex) {

    // (X): If the square is NOT nullish...
    if (squares[squareIndex]) {

      // (X): ... do nothing!
      return;

    }

    if (calculateWinner(squares)) {

      // (X): ... do nothing!
      return;

    }

    // (X): Create a *copy* of the state (important for mutability!):
    const nextSquares = squares.slice();

    console.log(`> State of board is: ${nextSquares}`);

    // (X): If the boolean flag is true, which means it *is* X's turn...
    if (xIsNext) {

      // (X): ... fill that square with an X:
      nextSquares[squareIndex] = "X";
    
    // (X): If it is *not* X's turn...
    } else {

      // (X): ... fill the square with an O:
      nextSquares[squareIndex] = "O";
    }

    // (X): Commit the new Tic-Tac-Toe-data to the state:
    onPlay(nextSquares);

  }

  const winner = calculateWinner(squares);
  let gameStatus;
  if (winner) {
    gameStatus = "Winner: " + winner;
  } else {
    gameStatus = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      <div className="status">{gameStatus}</div>
      <div className="board-row">
        <Square value = {squares[0]} onSquareClick = {() => handleClick(0)} />
        <Square value = {squares[1]} onSquareClick = {() => handleClick(1)} />
        <Square value = {squares[2]} onSquareClick = {() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value = {squares[3]} onSquareClick = {() => handleClick(3)} />
        <Square value = {squares[4]} onSquareClick = {() => handleClick(4)} />
        <Square value = {squares[5]} onSquareClick = {() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value = {squares[6]} onSquareClick = {() => handleClick(6)} />
        <Square value = {squares[7]} onSquareClick = {() => handleClick(7)} />
        <Square value = {squares[8]} onSquareClick = {() => handleClick(8)} />
      </div>
    </>
  )
}


/**
 * React Component
 * @returns HTML <button> thing
 */
function Square({ value, onSquareClick }) {

  /**
   * (X): `null` is to initialize the value of the variable `value`.
   * (X): `value` is the stateful variable:
   * (X): `setValue` is the associated function that changes the variable.
   */
  // const [value, setValue] = useState(null);

  // (X): Please supply functions here:
  function handleClick() {
    console.log(`> Prop is: ${value}`)

    /**
     * [NOTE]: The following sequence of commented-out code below highlighted something
     * interesting: We discovered that the `value` that is printed is actually the *same*
     * both before and after the `setValue()` executes! So, that's a little strange...
     * According to the documentation:
     * > By calling this set function from an onClick handler, you’re telling React to re-render 
     * > that Square whenever its <button> is clicked. After the update, the Square’s value will be 'X',
     * > so you’ll see the “X” on the game board.
     */
    // console.log(`Value of the internal variable to the component BEFORE: ${value}.`);
    // setValue('X')
    // console.log(`Value of the internal variable to the component AFTER: ${value}.`);
  }

  return (
    <button
      className = "square"
      onClick = {onSquareClick}
    >
      { value }
    </button>
  )
}