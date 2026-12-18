import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hai <@${event.user}>!
Welcome to *kibbs den :3*
                
This channel is kibb's personal channel! :yay:
I talk here and share the cool things i do :D

Make sure to check out the https://hackclub.enterprise.slack.com/docs/T0266FRGM/F0CLGCVHC9F canvas!!!`)
        }
    })


    app.message('meow', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`meow mrrp :3`)
        }
    })
    app.message('miau', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`meow mrrp :3`)
        }
    })
    app.message('mreow', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`meow mrrp :3`)
        }
    })
    app.message('purr', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`purrrrrr >w<`)
        }
    })
    app.message('mew', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`meow mrrp :3`)
        }
    })
    app.message(':3c', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`:3c`)
        }
    })


    app.command('/kibb-meow', async ({ command, ack, respond }) => {
        await ack();

        await app.client.chat.postMessage({
        channel: command.channel_id,
        text: "mreow :3"
        });
        
    });


    await app.start(process.env.PORT || 3000);

    app.logger.info('Bot is running')
})();