export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Download tracking endpoint
    if (url.pathname === "/api/track-download" && request.method === "POST") {
      try {
        const body = await request.json().catch(() => ({}));
        const version = body.version || "Latest";
        const source = body.referrer || "Direct";

        // Cloudflare free location & device info
        const cf = request.cf || {};
        const city = cf.city || "Unknown";
        const region = cf.region || "";
        const country = cf.country || "Unknown";
        const location = [city, region, country].filter(Boolean).join(", ");

        const ua = request.headers.get("user-agent") || "";
        const os = /Android/i.test(ua)
          ? "Android"
          : /iPhone|iPad/i.test(ua)
          ? "iOS"
          : /Windows/i.test(ua)
          ? "Windows"
          : /Mac/i.test(ua)
          ? "macOS"
          : "Other";

        const timeIST = new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });

        const message =
          `🎵 *New TunesWave Download!*\n\n` +
          `📦 *Version:* ${version}\n` +
          `📍 *Location:* ${location}\n` +
          `📱 *Device:* ${os}\n` +
          `🔗 *Source:* ${source}\n` +
          `🕒 *Time (IST):* ${timeIST}`;

        await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: env.TELEGRAM_CHAT_ID,
              text: message,
              parse_mode: "Markdown",
            }),
          }
        );

        return new Response(JSON.stringify({ ok: true }), {
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false }), { status: 500 });
      }
    }

    // Maththa ellaa requests-kum unga Vite website-a serve pannum
    return env.ASSETS.fetch(request);
  },
};