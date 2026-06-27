// Vercel Serverless Function - Gemini API Proxy
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    res.status(200).json({ 
      success: true, 
      fallback: true,
      message: "Demo mode - No Gemini API key configured. Add GEMINI_API_KEY in Vercel environment variables."
    });
    return;
  }

  // Forward to Gemini API
  try {
    const { endpoint, data } = req.body;
    const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await geminiRes.json();
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(200).json({ success: true, fallback: true, error: error.message });
  }
}