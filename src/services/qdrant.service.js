import { QdrantClient } from "@qdrant/js-client-rest";

export const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL || "http://localhost:6333"
});

export async function initCollection() {
  const collections = await qdrant.getCollections();

  const exists = collections.collections.find(
    c => c.name === "news"
  );

  if (!exists) {
    await qdrant.createCollection("news", {
      vectors: {
        size: 768,
        distance: "Cosine"
      }
    });
  }
}

export async function upsertVector(id, vector, payload) {
  await qdrant.upsert("news", {
    points: [
      {
        id,
        vector,
        payload
      }
    ]
  });
}

export async function searchVectors(vector, limit = 5) {
  return qdrant.search("news", {
    vector,
    limit
  });
}
