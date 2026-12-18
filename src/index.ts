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
                Welcome to **kibbs den :3**
                
                This channel is @kibbthefox personal channel!
                I talk here and share the cool things i do :D`)
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Bot is running')
})();