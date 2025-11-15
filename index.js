require("dotenv").config();
const { Telegraf } = require("telegraf");

// Check token
if (!process.env.TELEGRAM_BOT_TOKEN) {
  console.error("❌ ERROR: Telegram bot token not found in .env file");
  process.exit(1);
}

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply(`🚀 Bot is working!\nWelcome ${ctx.from.first_name}`);
});

bot.launch()
  .then(() => console.log("✔ Bot started successfully"))
  .catch((err) => console.error("❌ Bot failed to start:", err));
