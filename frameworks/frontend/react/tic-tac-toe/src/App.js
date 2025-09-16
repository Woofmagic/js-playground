// (X): To have components use an internal state, we need this React function:
import { useState } from 'react';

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

/**
 * React Component
 * @returns HTML <div>
 */
export default function Board() {

  // (X): Initialize `squares` to be an Array of 9 `null` types:
  const [squares, setSquares] = useState(Array(9).fill(null));

  // (X): Initialize `xIsNext` (flag) to be `true`:
  const [xIsNext, setXIsNext] = useState(true)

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

    console.log(`> State of board is: ${nextSquares }`);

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
    setSquares(nextSquares);

    // (X): Switch the flag and then commit that to the state:
    setXIsNext(!xIsNext);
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
