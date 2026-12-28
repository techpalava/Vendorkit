import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// API endpoint to generate promotional WhatsApp Status captions
app.post("/api/generate-captions", async (req: express.Request, res: express.Response) => {
  try {
    const { shopName, slogan, niche, phone, products, vibe, currencySymbol } = req.body;

    if (!shopName) {
      res.status(400).json({ error: "Shop name is required" });
      return;
    }

    // Prepare a descriptive context about the products
    const productContext = (products || [])
      .slice(0, 4)
      .map((p: any) => `- ${p.title}: ${currencySymbol || ""}${Number(p.price).toLocaleString()} (${p.description || ""})`)
      .join("\n");

    const prompt = `
You are a brilliant, highly creative digital marketing copywriter specializing in WhatsApp Status updates and conversational social media for micro-merchants, local boutiques, and retail brands.

Your task is to generate 3 distinct, high-converting, emoji-rich WhatsApp Status captions for a merchant's digital storefront.

Here is the merchant's store configuration:
- Store Name: ${shopName}
- Slogan/Tagline: ${slogan || "Direct Ordering on WhatsApp"}
- Niche/Industry: ${niche || "Bespoke Goods"}
- WhatsApp Phone: ${phone || "N/A"}
- Requested Marketing Vibe/Style: ${vibe || "General Promo"}
- Currency Symbol: ${currencySymbol || "₦"}

Featured Products in Store currently:
${productContext || "General catalog storefront"}

Instructions:
1. Generate exactly 3 WhatsApp Status caption options. Each must be optimized for readability on a mobile screen.
2. Incorporate creative formatting (like bold text using asterisks *like this* for emphasis, since WhatsApp supports bolding via asterisks).
3. Use plenty of expressive, relevant emojis to break up text and catch eyes.
4. Include a clear, persuasive Call-To-Action (CTA) encouraging readers to tap the link, view the digital catalog, and submit orders directly.
5. Tailor the content strongly to the selected Vibe ("${vibe}"). For example:
   - If vibe is 'urgent/exciting', highlight limited stock or immediate delivery.
   - If vibe is 'funny/playful', use witty retail humor or fun relatable scenarios.
   - If vibe is 'discount/deals', highlight special offers, savings, or bundle packs.
   - If vibe is 'bold/aesthetic', make it feel premium, high-fashion, high-quality, or aesthetic.
   - If vibe is 'casual/warm', make it feel like a personal friendly update or recommendation.
6. Make sure to reference the merchant's live store link. (e.g. "Tap to shop now: [Link]" or "Check out our dynamic link: [Link]").

Return the results in structured JSON according to the schema.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              caption: {
                type: Type.STRING,
                description: "The full, emoji-rich, bold-formatted WhatsApp Status caption. Always leave a placeholder like '[Store Link]' or '[Link]' for the shop link.",
              },
              headline: {
                type: Type.STRING,
                description: "A short catchy title describing the focus of this caption (e.g. 'Urgent FOMO Drop', 'Cute Story Update').",
              },
            },
            required: ["caption", "headline"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from Gemini API");
    }

    const data = JSON.parse(text.trim());
    res.json({ captions: data });
  } catch (error: any) {
    console.error("Gemini Caption Generation Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate captions" });
  }
});

// API endpoint to generate custom logo based on store name and niche using Imagen
app.post("/api/generate-logo", async (req: express.Request, res: express.Response) => {
  try {
    const { shopName, niche, style } = req.body;

    if (!shopName) {
      res.status(400).json({ error: "Shop name is required" });
      return;
    }

    const styleDescriptions: Record<string, string> = {
      minimalist: "clean minimalist flat design logo with a elegant modern typography and solid color vector element, neat lines, beautiful branding on a solid clean light grey or white background",
      luxury: "elegant gold metallic and premium marble luxury retail emblem, sophisticated high-end aesthetic brand emblem, detailed fine lines, centered minimalist luxury emblem on clean white studio backdrop",
      playful: "vibrant, colorful, cute and friendly sticker-style playful modern logo, bright pastel tones, cartoonish high-contrast outline on a pure solid white background, cheerful design",
      cyber: "ultra-modern tech cyber electric neon outline vector logo design, futuristic geometric lines, dark background with deep purple or teal color accents, glowing minimalistic emblem",
      handcrafted: "vintage hand-drawn organic and rustic style artisanal badge design, detailed retro engraving, craft paper textured warm color palette, elegant circular seal on cream background"
    };

    const selectedStyleDesc = styleDescriptions[style] || styleDescriptions.minimalist;
    const prompt = `A professional, beautiful and highly eye-catching commercial shop logo or circular emblem for a store named "${shopName}". The store niche is "${niche || "general storefront"}". Specifically, it should follow this artistic style guide: ${selectedStyleDesc}. Ensure there are no realistic photo mockups, no surrounding laptops/tablets, no shadows or perspective grids, and the graphic icon is centered and perfect for a social media profile photo or WhatsApp profile picture.`;

    const response = await ai.models.generateImages({
      model: "imagen-3.0-generate-002",
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: "image/png",
        aspectRatio: "1:1",
      },
    });

    if (response.generatedImages && response.generatedImages[0]) {
      const base64Image = response.generatedImages[0].image.imageBytes;
      res.json({ image: `data:image/png;base64,${base64Image}` });
    } else {
      throw new Error("No image generated from Imagen");
    }
  } catch (error: any) {
    console.error("Gemini Logo Generation Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate custom logo" });
  }
});

// Vite middleware for development or serving assets in production
async function setupVite() {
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
    console.log(`Server running on port ${PORT}`);
  });
}

setupVite();
