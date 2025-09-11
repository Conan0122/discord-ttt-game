export function checkWin(board: string[][]): "X" | "O" | "DRAW" | null {
  // All possible winning combinations (row, column, diagonal)
  const winningCombinations = [
    // Rows
    [board[0][0], board[0][1], board[0][2]],
    [board[1][0], board[1][1], board[1][2]],
    [board[2][0], board[2][1], board[2][2]],
    // Columns
    [board[0][0], board[1][0], board[2][0]],
    [board[0][1], board[1][1], board[2][1]],
    [board[0][2], board[1][2], board[2][2]],
    // Diagonals
    [board[0][0], board[1][1], board[2][2]],
    [board[0][2], board[1][1], board[2][0]],
  ];

  // Check if any combination results in a win
  for (const combination of winningCombinations) {
    if (
      combination[0] !== " " &&
      combination[0] === combination[1] &&
      combination[1] === combination[2]
    ) {
      return combination[0] as "X" | "O"; // Return the winner ('X' or 'O')
    }
  }

  // Check for a draw (if the board is full)
  if (board.flat().every((square) => square !== " ")) {
    return "DRAW";
  }

  // If no winner and not a draw, the game is still ongoing
  return null;
}