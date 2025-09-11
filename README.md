# Discord Tic-Tac-Toe Bot

A fully-featured, interactive Tic-Tac-Toe game bot for Discord, built with TypeScript and Discord.js. This project is open-source and welcomes contributions!



## ✨ Features

* **Interactive Gameplay**: Play Tic-Tac-Toe using a 3x3 grid of buttons.
* **Real-time Updates**: The game board updates in real-time after each move.
* **Win/Draw Detection**: The bot automatically detects and announces when a player wins or the game is a draw.
* **Persistent Controls**: "Restart" and "Resign" buttons provide a seamless user experience.
* **Clean UI**: Uses Discord Embeds for a polished and professional look.

## 🚀 Getting Started

### Prerequisites

* Node.js (v18 or higher)
* A Discord Bot Token

### Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/Conan0122/discord-ttt-game.git](https://github.com/Conan0122/discord-ttt-game.git)
    cd discord-ttt-game
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file** in the root directory and add your bot's credentials:
    ```env
    DISCORD_TOKEN=YourDiscordBotToken
    CLIENT_ID=YourBotClientID
    GUILD_ID=YourTestServerID
    ```

4.  **Register Slash Commands:**
    Run the deploy script once to register the `/start-ttt` command with Discord.
    ```bash
    npm run deploy
    ```

5.  **Run the Bot:**
    ```bash
    npm run dev
    ```

## 🤝 Contributing

Contributions are welcome! Please feel free to open an issue to discuss a new feature or submit a pull request.

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.