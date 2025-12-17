import { appendHistory } from "../services/redis.service.js";
import { askGemini } from "../services/gemini.service.js";
import { embedText } from "../services/embedding.service.js";
import { searchVectors } from "../services/qdrant.service.js";
import { logInfo, logError } from "../utils/logger.js";

export async function chat(req, res, next) {
  const startTime = Date.now();

  try {
    const { sessionId, query } = req.body;

    if (!sessionId || !query) {
      return res.status(400).json({
        error: "sessionId and query are required"
      });
    }

    logInfo("Chat request received", { sessionId, query });

    // 1️⃣ Embed user query
    const queryEmbedding = await embedText(query);

    // 2️⃣ Retrieve relevant docs from Qdrant
    const results = await searchVectors(queryEmbedding, 5);

    const context = results
      .map(r => r.payload.content)
      .join("\n\n");

    // 3️⃣ Build Gemini prompt
    const prompt = `
Use the following context to answer the question.

Context:
${context}

Question:
${query}
`;

    // 4️⃣ Ask Gemini
    const answer = await askGemini(prompt);

    // 5️⃣ Save conversation to Redis
    await appendHistory(sessionId, { role: "user", content: query });
    await appendHistory(sessionId, { role: "assistant", content: answer });

    const responseTime = Date.now() - startTime;

    logInfo("Chat response sent", {
      sessionId,
      responseTime
    });

    res.status(200).json({ answer });
  } catch (error) {
    logError("Chat controller error", {
      error: error.message
    });
    next(error);
  }
}
