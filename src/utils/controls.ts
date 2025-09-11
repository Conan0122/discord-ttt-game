import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

export function createControls(isGameOver: boolean = false) {
	const restartButton = new ButtonBuilder()
		.setCustomId("restart")
		.setLabel("Restart")
		.setStyle(ButtonStyle.Success); // Green

	const resignButton = new ButtonBuilder()
		.setCustomId("resign")
		.setLabel("Resign")
		.setStyle(ButtonStyle.Danger); // Red

	// If the game is over, enable Restart and disable Forfeit
	if (isGameOver) {
		restartButton.setDisabled(false);
		resignButton.setDisabled(true);
	} else {
		// If the game is ongoing, disable Restart and enable Forfeit
		restartButton.setDisabled(true);
		resignButton.setDisabled(false);
	}


	const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
		restartButton,
		resignButton
	);

	return row;
}