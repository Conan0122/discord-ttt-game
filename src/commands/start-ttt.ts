import {
  SlashCommandBuilder,
  CommandInteraction,
  ButtonBuilder,
  ButtonStyle,
  ActionRowBuilder,
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("start-ttt")
  .setDescription("Starts the tic tac toe game!");

export async function execute(interaction: CommandInteraction) {
  const startButton = new ButtonBuilder()
    .setCustomId("start-button")
    .setLabel("Click Me!")
    .setStyle(ButtonStyle.Primary);

  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(startButton);

  await interaction.reply({
    content: "Welcome to tic tac toe!!!!",
    components: [row],
  });
}