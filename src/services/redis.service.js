import Redis from "ioredis";

export const redis = new Redis({
  host: process.env.REDIS_HOST || "localhost",
  port: process.env.REDIS_PORT || 6379
});

export async function appendHistory(sessionId, data) {
  await redis.rpush(sessionId, JSON.stringify(data));
}

export async function getSessionHistory(sessionId) {
  const items = await redis.lrange(sessionId, 0, -1);
  return items.map(item => JSON.parse(item));
}

export async function clearSession(sessionId) {
  await redis.del(sessionId);
}
