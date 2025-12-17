import fs from "fs";
import path from "path";
import { embedText } from "./embedding.service.js";
import { upsertVector, initCollection } from "./qdrant.service.js";

export async function ingestNews() {
  await initCollection();

  const filePath = path.resolve("mock-data/news.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const articles = JSON.parse(raw);

  let id = 1;

  for (const article of articles) {
    const embedding = await embedText(article.content);

    await upsertVector(id++, embedding, {
      title: article.title,
      content: article.content
    });
  }

  return articles.length;
}
