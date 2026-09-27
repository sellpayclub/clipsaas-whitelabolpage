import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cookieParser from "cookie-parser";
import crypto from "crypto";

const app = express();
const PORT = 3000;

app.set('trust proxy', true);
app.use(express.json());
app.use(cookieParser());

// Meta CAPI settings
const META_PIXEL_ID = process.env.META_PIXEL_ID || "1979027819702315";
const META_ACCESS_TOKEN = process.env.META_ACCESS_TOKEN || "";

function hashData(data: string | undefined): string | undefined {
  if (!data) return undefined;
  return crypto.createHash('sha256').update(data.trim().toLowerCase()).digest('hex');
}

app.post("/api/pixel/event", async (req, res) => {
  try {
    const { eventName, eventUrl, userData } = req.body;

    // If no valid Meta Conversions API access token is configured, safely bypass
    if (!META_ACCESS_TOKEN) {
      return res.json({ 
        success: true, 
        skipped: true, 
        message: "CAPI bypassed (Configure META_ACCESS_TOKEN in environment to enable server-side CAPI)" 
      });
    }

    // Retrieve cookies for fbp and fbc
    const fbp = req.cookies._fbp;
    const fbc = req.cookies._fbc;

    const clientIpAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const clientUserAgent = req.headers['user-agent'];

    // Construct Meta CAPI Payload
    const payload = {
      data: [
        {
          event_name: eventName || "PageView",
          event_time: Math.floor(Date.now() / 1000),
          action_source: "website",
          event_source_url: eventUrl,
          user_data: {
            client_ip_address: clientIpAddress,
            client_user_agent: clientUserAgent,
            em: hashData(userData?.em),
            ph: hashData(userData?.ph),
            fbp: fbp,
            fbc: fbc,
            // Add other parameters if available
            country: hashData(userData?.country),
            ct: hashData(userData?.ct), // city
            st: hashData(userData?.st), // state
            fn: hashData(userData?.fn), // first name
            ln: hashData(userData?.ln)  // last name
          },
        }
      ]
    };

    // Remove undefined values
    Object.keys(payload.data[0].user_data).forEach(key => {
      if ((payload.data[0].user_data as any)[key] === undefined) {
        delete (payload.data[0].user_data as any)[key];
      }
    });

    const response = await fetch(`https://graph.facebook.com/v19.0/${META_PIXEL_ID}/events?access_token=${META_ACCESS_TOKEN}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const responseData = await response.json().catch(() => ({}));
    
    if (responseData?.error) {
      return res.json({ 
        success: false, 
        warning: responseData.error.message || "Meta API rejected event" 
      });
    }

    res.json({ success: true, metaResponse: responseData });
  } catch {
    res.json({ success: false, message: "Non-blocking CAPI dispatch error" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
