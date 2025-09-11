// This Map will store the state of all active games, using the message ID as the key.
export const games = new Map();

export function createNewGame(messageId: string) {
  games.set(messageId, {
    board: [
      [" ", " ", " "],
      [" ", " ", " "],
      [" ", " ", " "],
    ],
    currentPlayer: "X",
  });
}