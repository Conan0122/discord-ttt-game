import { Client, Collection, Events, GatewayIntentBits, MessageFlags } from "discord.js";
import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import { handleButton } from "./components/buttons.js";

// Extend the base Client class to include a commands property
class BotClient extends Client {
	public commands: Collection<string, any>;

	constructor() {
		super({ intents: [GatewayIntentBits.Guilds] });
		this.commands = new Collection();
	}
}

const client = new BotClient();

// COMMAND HANDLER: Dynamically import all command files from the commands directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs
	.readdirSync(commandsPath) // Read all files in the commands directory
	.filter((file) => file.endsWith(".ts")); // Filter for .ts files

// Dynamically import each command file and set it in the client's commands collection
for (const file of commandFiles) {
	const filePath = path.join(commandsPath, file);
	const command = await import(pathToFileURL(filePath).toString()); // <-- The change is here

	if ("data" in command && "execute" in command) {
		client.commands.set(command.data.name, command);
	} else {
		console.log(
			`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`
		);
	}
}

// EVENT LISTENERS

// Log a message when the bot is ready
client.once(Events.ClientReady, (readyClient) => {
	console.log(`Ready! Logged in as ${readyClient.user.tag}`);
});

// Handle interaction creation events (e.g., when a user uses a slash command)
client.on(Events.InteractionCreate, async (interaction) => {
	// Handle slash commands
	if (interaction.isChatInputCommand()) {
		const command = client.commands.get(interaction.commandName);

		if (!command) {
			console.error(
				`No command matching ${interaction.commandName} was found.`
			);
			return;
		}

		try {
			await command.execute(interaction);
		} catch (error) {
			console.error(error);
			await interaction.reply({
				content: "There was an error while executing this command!",
				flags: [MessageFlags.Ephemeral],
			});
		}
	} else if (interaction.isButton()) {
		await handleButton(interaction);
	}
});

// --- LOGIN ---
client.login(process.env.BOT_TOKEN);
