import { validEvent } from "../analytics/catalog";

export async function onRequest({ request, env }) {
  const reject = status => new Response(null, { status });
  if (request.method !== "POST") return reject(405);
  const origin = new URL(request.url).origin;
  if (origin !== "https://carifukura.com" || request.headers.get("Origin") !== origin) return reject(403);
  if (request.headers.get("Content-Type") !== "application/json") return reject(415);
  const length = Number(request.headers.get("Content-Length"));
  if (!length || length > 512) return reject(413);
  const data = await request.json().catch(() => null);
  if (!validEvent(data)) return reject(400);
  if (!env.ANALYTICS_DB) return reject(503);

  // Persist only validated dimensions and a UTC daily count.
  await env.ANALYTICS_DB.prepare(`
    INSERT INTO daily_events (day, page, event, item) VALUES (date('now'), ?, ?, ?)
    ON CONFLICT(day, page, event, item) DO UPDATE SET total = total + 1
  `).bind(data.page, data.event, data.item).run();
  return reject(204);
}
