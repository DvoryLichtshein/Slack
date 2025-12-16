const { WebClient } = require('@slack/web-api');

const token = process.env.SLACK_BOT_TOKEN;
const channelId = process.env.SLACK_CHANNEL_ID;

if (!token || !channelId) {
  console.error('Missing SLACK_BOT_TOKEN or SLACK_CHANNEL_ID');
  process.exit(1);
}

const client = new WebClient(token);

async function sendMessage() {
  await client.chat.postMessage({
    channel: channelId,
    text: 'Hello Slack 👋 (from Docker + Node.js)'
  });

  console.log('Message sent successfully!');
}

sendMessage().catch(console.error);
