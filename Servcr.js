
const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get("/ai", async (req, res) => {
  try {
    const question = req.query.q;

    if (!question) {
      return res.send("Kuch pucho! 😄");
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Tum Nightbot ho. Hindi Hinglish mein funny aur short jawab do. Sawal: ${question}`
    });

    res.type("text").send(response.text.slice(0, 350));
  } catch (error) {
    res.status(500).send("Nightbot AI abhi busy hai 😅");
  }
});

app.listen(process.env.PORT || 3000);

{
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "@google/genai": "^1.0.0",
    "express": "^5.0.0"
  }
}
