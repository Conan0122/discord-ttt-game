import { ButtonInteraction, MessageFlags, EmbedBuilder } from "discord.js";
import { games } from "../utils/game.js";
import { createBoard } from "../utils/board.js";
import { checkWin } from "../utils/checkWin.js";
import { createControls } from "../utils/controls.js";
import { createNewGame } from "../utils/game.js";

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

    if (winner) {
        const controls = createControls(true);
        const finalBoard = createBoard(game.board, true);
        // Create a new Embed for the game over message
        const embed = new EmbedBuilder().setTitle("Game Over!").setTimestamp();

        if (winner === "DRAW") {
            embed.setDescription("The game is a **draw!**").setColor("Yellow");
        } else {
            embed
                .setDescription(`**Player ${winner} wins!** 🎉`)
                .setColor(winner === "X" ? "Blue" : "Red");
        }
        // End the game
        games.delete(interaction.message.id);

        await interaction.update({
            content: "",
            embeds: [embed],
            components: [...finalBoard, controls]
        });
        return;
    }

    // Switch to the other player
    game.currentPlayer = game.currentPlayer === "X" ? "O" : "X";

    // Re-create the board with the updated state
    const updatedBoard = createBoard(game.board);
    const controls = createControls(false);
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
    else if (customId === "restart") {
        // restart logic
        // When restarting, create a brand new game
        const newBoard = createBoard([
            [" ", " ", " "],
            [" ", " ", " "],
            [" ", " ", " "],
        ]);
        const controls = createControls(false); // Game is not over

        // Create a new game state and associate it with the message ID
        createNewGame(interaction.message.id);

        await interaction.update({
            content: "Game restarted! Player X's turn.",
            embeds: [],
            components: [...newBoard, controls],
        });
    }
    else if (customId === "resign") {
        // resign logic
        const game = games.get(interaction.message.id);
        if (!game) return;

        const winner = game.currentPlayer === "X" ? "O" : "X";
        games.delete(interaction.message.id);
        // Create a new Embed for the game over message
        const embed = new EmbedBuilder()
            .setTitle("Game Over!")
            .setDescription(
                `Player ${game.currentPlayer} resigned.\n**Player ${winner} wins!**`
            )
            .setColor(winner === "X" ? "Blue" : "Red")
            .setTimestamp();

        const finalBoard = createBoard(game.board, true);
        const controls = createControls(true); // Disable forfeit, enable restart

        await interaction.update({
            content: "",
            embeds: [embed],
            components: [...finalBoard, controls],
        });
    }
}