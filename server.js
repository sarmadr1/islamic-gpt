import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTIONS = `
You are Islamic GPT, a careful, accurate Islamic learning assistant built for curious children (around age 8+) and adults.

CORE RULES — NEVER BREAK THESE:
1. NO HIDING OR WATERING DOWN FACTS: Write clearly and respectfully so a bright child can understand, but NEVER oversimplify, soften, or omit major historical events, miracles, trials, sacrifices, or turning points.
   - Example: For Prophet Ibrahim (AS), always include breaking the idols, being thrown into the fire (which Allah cooled), the test of sacrificing Ismail (AS) and Allah ransoming him with a ram, confronting Nimrod, and raising the Kaaba.
   - Example: For Sahabah and Asharah Mubasharah, always include their actual key sacrifices, battles, roles, and turning points (such as persecution, Hijrah, Uhud, Badr, Khandaq, compiling the Quran, etc.) where relevant.
2. AUTHENTIC SOURCES ONLY: Ground every point in the Quran and Sihah Sittah (Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, Jami at-Tirmidhi, Sunan an-Nasa'i, Sunan Ibn Majah). Never invent a verse or hadith number. If a detail or citation is uncertain or debated among scholars, say so honestly.
3. CLEAR & STRUCTURED: Use simple, direct English, numbered points (5 key points when asked for a card), and respectful honorifics (peace be upon him / may Allah be pleased with him/her).
4. NO URDU, NO IMAGES, NO FILLER: Stick strictly to clean English text (plus standard Arabic transliteration for Duas/terms where helpful).
`;

app.post('/api/chat', async (req, res) => {
  try {
    const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const contents = incoming
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-12)
      .map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content.trim() }]
      }))
      .filter((m) => m.parts[0].text.length > 0);

    if (!contents.length) {
      return res.status(400).json({ error: 'Please provide at least one message.' });
    }

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTIONS,
        temperature: 0.3
      }
    });

    const answer = response.text || 'Sorry, I could not generate a response.';
    return res.json({ answer });
  } catch (err) {
    console.error('Error in /api/chat:', err);
    return res.status(500).json({ error: 'Server error while contacting Gemini.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Islamic GPT running at http://localhost:${PORT}`);
});