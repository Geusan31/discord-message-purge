/**
 * Discord Simple Channel Purge
 * Hanya membersihkan pesan Anda di channel yang sedang aktif terbuka.
 */
(async () => {
    const TOKEN = "TOKEN_DISCORD";
    const CHANNEL_ID = window.location.href.split('/').pop();
    
    // Ambil ID User otomatis
    const userResp = await fetch(`https://discord.com/api/v9/users/@me`, {
        headers: { "Authorization": TOKEN }
    });
    const myData = await userResp.json();
    const myId = String(myData.id);

    console.log(`🕵️ Mencari pesan dari: ${myData.username} di channel ini...`);

    const res = await fetch(`https://discord.com/api/v9/channels/${CHANNEL_ID}/messages?limit=100`, {
        headers: { "Authorization": TOKEN }
    });

    if (res.status === 401) return console.error("❌ Token salah atau expired!");

    const messages = await res.json();
    const myMsgs = messages.filter(m => String(m.author.id) === myId);

    console.log(`✅ Ditemukan ${myMsgs.length} pesan. Menghapus...`);

    for (const m of myMsgs) {
        const del = await fetch(`https://discord.com/api/v9/channels/${CHANNEL_ID}/messages/${m.id}`, {
            method: 'DELETE',
            headers: { "Authorization": TOKEN }
        });
        
        if (del.status === 204) {
            console.log(`🗑️ Terhapus: ${m.id}`);
        } else if (del.status === 429) {
            const retry = (await del.json()).retry_after * 1000;
            await new Promise(r => setTimeout(r, retry + 500));
        }
        await new Promise(r => setTimeout(r, 1200));
    }
    console.log("🏁 Pembersihan channel selesai.");
})();