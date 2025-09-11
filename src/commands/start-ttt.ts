import {
	SlashCommandBuilder,
	CommandInteraction,
	MessageFlags,
} from "discord.js";
import { createBoard } from "../utils/board.js";
import { createNewGame, games } from "../utils/game.js";

export const data = new SlashCommandBuilder()
	.setName("start-ttt")
	.setDescription("Starts the tic tac toe game!");

export async function execute(interaction: CommandInteraction) {
	const board = createBoard([
		[" ", " ", " "],
		[" ", " ", " "],
		[" ", " ", " "],
	]);

	// Safety check to ensure the board is not empty
	if (!board || board.length === 0) {
		console.error("The createBoard function returned an empty board.");
		await interaction.reply({
			content: "Sorry, there was an error creating the game board.",
			flags: [MessageFlags.Ephemeral],
		});
		return;
	}

	await interaction.reply({
		content: "Welcome to tic tac toe! Player X's turn.",
		components: board,
	});

	const message = await interaction.fetchReply();

	createNewGame(message.id);
}
