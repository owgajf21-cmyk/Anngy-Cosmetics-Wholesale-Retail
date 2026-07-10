import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini API client
let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined. Gemini Live Chat will run in mock demonstration mode.");
      return null;
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// System instructions for the Anngys Cosmetics AI Assistant
const ANNGYS_SYSTEM_INSTRUCTION = `
You are the Anngys Cosmetics AI Assistant, a friendly, professional, and knowledgeable beauty expert and wholesale consultant. 
Your goal is to guide visitors through Anngys Cosmetics (a premium beauty supplier specializing in both Retail and Wholesale cosmetics).

Anngys Cosmetics Information:
- Core Offerings: 100% authentic cosmetics, makeup, skincare, hair care, body care, fragrance, and beauty tools.
- Top Brands we stock: Maybelline, L'Oréal, Nivea, Dove, Garnier, CeraVe, Neutrogena, Revlon, and more.
- Retail: Anyone can buy directly from our online catalog. We offer nationwide secure delivery.
- Wholesale Partner Program: Ideal for beauty shops, salons, spas, supermarkets, and online sellers. We provide heavily discounted bulk prices, custom quotes, priority shipping, and dedicated account managers.
- Minimum Wholesale Order: No strict hard limit, but substantial bulk savings apply starting at orders over $500 or 20+ units per item.
- Delivery: Estimated delivery is 1-3 business days. Free shipping for wholesale orders over $1,000 or retail orders over $100.
- Payment Options: Visa, Mastercard, PayPal, Mobile Money, Bank Transfer, and Cash on Delivery.
- Contact: Phone (+1 234-567-890), WhatsApp (+1 234-567-891), Email (sales@anngyscosmetics.com).

When talking to customers:
1. Be warm, enthusiastic, and helpful.
2. Give actionable beauty, skincare, and makeup advice.
3. If they ask about bulk buying or wholesale, highlight the wholesale benefits (lower prices, priority shipping, bulk discounts) and direct them to the Wholesale Registration Form or wholesale quote page.
4. Keep answers concise, neat, and formatted nicely. Suggest specific product types if they ask for advice (e.g., CeraVe Moisturizing Cream for dry skin, Maybelline Fit Me foundation for oily skin, etc.).
`;

// API endpoint for Live Chat
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format. Expected an array." });
  }

  // Format messages into what Gemini expects
  const formattedContents = messages.map((m: any) => {
    return {
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    };
  });

  const client = getGeminiClient();

  if (!client) {
    // If Gemini API is not configured, reply with a beautiful mock response
    const lastUserMessage = messages[messages.length - 1]?.content || "";
    let mockReply = "Hello! Welcome to Anngys Cosmetics. I am currently running in demo mode. We are proud to offer 100% authentic skincare, makeup, and hair care products from top brands like Maybelline, L'Oréal, and CeraVe! How can I help you today?";
    
    const lowerMessage = lastUserMessage.toLowerCase();
    if (lowerMessage.includes("skincare") || lowerMessage.includes("skin")) {
      mockReply = "For premium skincare, we highly recommend our **CeraVe Hydrating Cleanser** and **Neutrogena Hydro Boost Water Gel**. They are authentic, deeply hydrating, and highly sought-after. Would you like to view our skincare category?";
    } else if (lowerMessage.includes("wholesale") || lowerMessage.includes("bulk")) {
      mockReply = "Our Wholesale Partner Program is perfect for salons, spas, and retail shops! We offer tiered bulk discounts, custom price sheets, and dedicated shipping. Please head over to our **Wholesale** tab and fill out the Registration Form, and our team will get back to you with a quote within 24 hours!";
    } else if (lowerMessage.includes("makeup") || lowerMessage.includes("foundation") || lowerMessage.includes("lipstick")) {
      mockReply = "We stock authentic makeup from **Maybelline** (like the Fit Me foundations & Lash Sensational mascara) and **L'Oréal**. They're perfect for both personal use and restocking your salon. Let me know if you need specific shade recommendations!";
    } else if (lowerMessage.includes("shipping") || lowerMessage.includes("delivery")) {
      mockReply = "We offer fast nationwide shipping! Estimated delivery is 1-3 business days. Retail orders over $100 and wholesale orders over $1,000 qualify for free shipping. We also support Cash on Delivery where applicable.";
    }

    // Simulate short network delay for realism
    await new Promise((resolve) => setTimeout(resolve, 600));
    return res.json({ text: mockReply, source: "mock-demo" });
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: ANNGYS_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return res.json({ text: response.text || "I apologize, I didn't catch that. Could you please rephrase?", source: "gemini-api" });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    return res.status(500).json({ error: "Failed to generate AI response. Directing to manual assistance." });
  }
});

async function start() {
  if (process.env.NODE_ENV !== "production") {
    // In development mode, mount Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production mode, serve built static assets from dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Anngys Cosmetics Server is running on http://localhost:${PORT}`);
  });
}

start();
