const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');

// --- Web Server (Keep Alive) ---
const app = express();
app.get('/', (req, res) => res.send('Bot Status: Online'));
app.listen(8080);

// --- Bot Setup ---
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const PREFIX = "!"; 

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    let args = message.content.split(" ");
    let command = args[0].toLowerCase();

    // Simple Tax Calculation logic
    if (command === `${PREFIX}tax` || !isNaN(command)) {
        let amount = args[1] || args[0];
        if (isNaN(amount) || amount < 1) return;

        let totalWithTax = Math.floor(amount * (20 / 19) + 1);
        let totalWithMediator = Math.floor(totalWithTax * (20 / 19) + 1);

        message.reply({
            content: `Amount: ${amount}\nWith Tax: ${totalWithTax}\nWith Mediator: ${totalWithMediator}`
        });
    }
});

client.login(process.env.TOKEN); 