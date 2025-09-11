import { ButtonInteraction, MessageFlags } from "discord.js";
import { games } from "../utils/game.js";
import { createBoard } from "../utils/board.js";
import { checkWin } from "../utils/checkWin.js";
import { createControls } from "../utils/controls.js";

async function handleGameMove(interaction: ButtonInteraction) {
    // Game logic here
    const game = games.get(interaction.message.id);
    if (!game) return;

    // Get the row and column from the button's custom ID
    const [_, row, col] = interaction.customId.split("-").map(Number);

    // Check if the spot is already taken
    if (game.board[row][col] !== " ") {
        await interaction.reply({
            content: "This spot is already taken!",
            flags: [MessageFlags.Ephemeral],
        });
        return;
    }

    // Update the board and switch the player
    game.board[row][col] = game.currentPlayer;
    const winner = checkWin(game.board);
    const controls = createControls();

    if (winner) {
        const finalBoard = createBoard(game.board);
        let message = "";
        if (winner === "DRAW") {
            message = "The game is a draw!";
        } else {
            message = `Player ${winner} wins! 🎉`;
        }
        // End the game
        games.delete(interaction.message.id);
        
        await interaction.update({
            content: message,
            components: [...finalBoard, controls]
        });
        return;
    }

    // Switch to the other player
    game.currentPlayer = game.currentPlayer === "X" ? "O" : "X";

    // Re-create the board with the updated state
    const updatedBoard = createBoard(game.board);

    // Edit the original message
    await interaction.update({
        content: `Player ${game.currentPlayer}'s turn.`,
        components: [...updatedBoard, controls]
    });
}

export async function handleButton(interaction: ButtonInteraction) {
    const customId = interaction.customId;

    // If the button ID starts with 'ttt-', it's a game move
    if (customId.startsWith("ttt-")) {
        await handleGameMove(interaction);
    }
}