function showLiveMediaBanner() {
  if (process.stdout.isTTY) console.clear();

  console.log('\x1b[1;32m' + String.raw\`
 _     _             __  __          _ _        
| |   (_)_   _____  |  \\/  | ___  __| (_) __ _ 
| |   | \\ \\ / / _ \\ | |\\/| |/ _ \\/ _\` | |/ _\` |
| |___| |\\ V /  __/ | |  | |  __/ (_| | | (_| |
|_____|_| \\_/ \\___| |_|  |_|\\___|\\__,_|_|\\__,_|
\` + '\x1b[0m');

  console.log('\x1b[0;91m' + String.raw\`
 _____       _            _        _                            _            
| ____|_ __ | |_ ___ _ __| |_ __ _(_)_ __  _ __ ___   ___ _ __ | |_ 
|  _| | '_ \\| __/ _ \\ '__| __/ _\` | | '_ \\| '_ \` _ \\ / _ \\ '_ \\| __|
| |___| | | | ||  __/ |  | || (_| | | | | | | | | | |  __/ | | | |_ 
|_____|_| |_|\\__\\___|_|   \\__\\__,_|_|_| |_|_| |_| |_|\\___|_| |_|\\__|
\` + '\x1b[0m');

  console.log('\x1b[0;90mDEVELOPMENT • AUTOMATION • OPEN SOURCE • AI INNOVATION • DIGITAL SOLUTIONS\x1b[0m\\n');
}

showLiveMediaBanner();

const { default: makeWASocket, useSingleFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require("@whiskeysockets/baileys");
const { Boom } = require('@hapi/boom');
const fs = require("fs");
const path = require("path");
const P = require("pino");

// Load config
const config = require("./config");

// Load all commands
const commands = {};
const commandPath = path.join(__dirname, "commands");
fs.readdirSync(commandPath).forEach(file => {
  if (file.endsWith(".js")) {
    const command = require(path.join(commandPath, file));
    commands[command.name] = command;
  }
});

// Auth State
const { state, saveState } = useSingleFileAuthState('./auth_info.json');

// Main Function
async function startBot() {
  const { version } = await fetchLatestBaileysVersion();
  const sock = makeWASocket({
    version,
    logger: P({ level: 'silent' }),
    printQRInTerminal: true,
    auth: state
  });

  sock.ev.on("creds.update", saveState);

  sock.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === "close") {
      const shouldReconnect = (lastDisconnect.error = Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log("Connection closed. Reconnecting...", shouldReconnect);
      if (shouldReconnect) startBot();
    } else if (connection === "open") {
      console.log("✅ Bot connected!");
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const text = msg.message.conversation || msg.message.extendedTextMessage?.text;
    if (!text || !text.startsWith(config.prefix)) return;

    const [cmdName, ...args] = text.slice(config.prefix.length).trim().split(/\s+/);
    const command = commands[cmdName.toLowerCase()];
    if (command) {
      try {
        await command.run(sock, msg, args);
      } catch (e) {
        console.error("Command error:", e);
        await sock.sendMessage(msg.key.remoteJid, { text: "❌ Command error." });
      }
    }
  });
}

// Start
startBot();
