import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

export function createControls() {
  const restartButton = new ButtonBuilder()
    .setCustomId("restart")
    .setLabel("Restart")
    .setStyle(ButtonStyle.Success); // Green

  const resignButton = new ButtonBuilder()
    .setCustomId("resign")
    .setLabel("Resign")
    .setStyle(ButtonStyle.Danger); // Red

  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    restartButton,
    resignButton
  );

  return row;
}