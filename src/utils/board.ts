import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

export function createBoard(boardState: string[][], isGameOver: boolean = false) {
    const components = [];

    // Create 3 rows of buttons
    for (let row = 0; row < 3; row++) {
        const actionRow = new ActionRowBuilder<ButtonBuilder>();
        // Create 3 buttons in each row
        for (let col = 0; col < 3; col++) {
            const square = boardState[row][col];
            const button = new ButtonBuilder()
                .setCustomId(`ttt-${row}-${col}`);

            // Set the button label, style, and disabled state based on the board state
            if (square === "X") {
                button.setLabel("X").setStyle(ButtonStyle.Primary).setDisabled(true); // Blue X, disabled
            } else if (square === "O") {
                button.setLabel("O").setStyle(ButtonStyle.Danger).setDisabled(true); // Red O, disabled
            } else {
                // Empty square: invisible label, secondary style (grey), enabled
                button.setLabel("\u200B").setStyle(ButtonStyle.Secondary).setDisabled(false);
            }

            // If the game is over, disable all buttons
            if (isGameOver) {
                button.setDisabled(true);
            }

            actionRow.addComponents(button);
        }
        components.push(actionRow);
    }

    return components;
}