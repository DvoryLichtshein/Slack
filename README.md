# Slack
Create an automatic connection list to Slack via the WEB API

## ✏️Writing:
The code is wrriten in js and runs with docker.

## 🚀Run:

```
docker build -t slack-bot .
```

And then 

```
docker run --rm -e SLACK_BOT_TOKEN='your token' -e SLACK_CHANNEL_ID='your channel id' slack-bot
```
then you see in your app the message from the code:
![app-runing](./app.png)
