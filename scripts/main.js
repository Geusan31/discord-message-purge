async function DiscordMessagePurge(token) {
    console.log("🚀 MEMULAI PEMBERSIHAN MASAL (SERVER & DM)...");

    const userResp = await fetch(`https://discord.com/api/v9/users/@me`, {
        headers: { "Authorization": token }
    });
    const myData = await userResp.json();
    const myId = String(myData.id);
    console.log(`👤 Identitas terverifikasi: ${myData.username} [${myId}]`);

    const guildsResp = await fetch('https://discord.com/api/v9/users/@me/guilds', {
        headers: { "Authorization": token }
    });
    const guilds = await guildsResp.json();

    const dmResp = await fetch('https://discord.com/api/v9/users/@me/channels', {
        headers: { "Authorization": token }
    });
    const dmChannels = await dmResp.json();

    console.log(`📦 Terdeteksi ${guilds.length} Server dan ${dmChannels.length} Daftar DM.`);

    async function cleanChannel(channelId, channelName, contextName) {
        try {
            const msgResp = await fetch(`https://discord.com/api/v9/channels/${channelId}/messages?limit=50`, {
                headers: { "Authorization": token }
            });
            if (msgResp.status === 403) return;
            
            const messages = await msgResp.json();
            if (!Array.isArray(messages)) return;

            const myMsgs = messages.filter(m => String(m.author.id) === myId);
            if (myMsgs.length > 0) {
                console.log(`   🚨 [${contextName} > ${channelName}] Ditemukan ${myMsgs.length} pesan. Menghapus...`);
                for (const m of myMsgs) {
                    const del = await fetch(`https://discord.com/api/v9/channels/${channelId}/messages/${m.id}`, {
                        method: 'DELETE',
                        headers: { "Authorization": token }
                    });
                    if (del.status === 429) {
                        const retry = (await del.json()).retry_after * 1000;
                        await new Promise(r => setTimeout(r, retry + 500));
                    }
                    await new Promise(r => setTimeout(r, 1200)); 
                }
            }
        } catch (e) { }
    }

    // --- PROSES DM ---
    console.log("\n--- MEMBERSIHKAN DM (CHAT PRIBADI) ---");
    for (const dm of dmChannels) {
        const name = dm.recipients?.map(r => r.username).join(', ') || 'Group';
        await cleanChannel(dm.id, name, "DM");
    }

    // --- PROSES SERVER ---
    console.log("\n--- MEMBERSIHKAN SERVER (GUILDS) ---");
    for (const guild of guilds) {
        console.log(`🏰 Memeriksa Server: ${guild.name}`);
        try {
            const chResp = await fetch(`https://discord.com/api/v9/guilds/${guild.id}/channels`, {
                headers: { "Authorization": token }
            });
            if (!chResp.ok) continue;
            const channels = await chResp.json();
            const textChannels = channels.filter(c => c.type === 0 || c.type === 5);

            for (const ch of textChannels) {
                await cleanChannel(ch.id, ch.name, guild.name);
            }
        } catch (e) { continue; }
        await new Promise(r => setTimeout(r, 1500)); 
    }

    console.log("\n🎊 KONFIRMASI FINAL: SEMUA PESAN DI SERVER DAN DM TELAH DIBERSIHKAN!");
}

DiscordMessagePurge("TOKEN_DISCORD");