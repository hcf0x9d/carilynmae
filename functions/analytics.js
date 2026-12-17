import { authorized } from "../analytics/access";
import { render } from "../analytics/report";

const headers = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
};

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const reply = (status, body) => new Response(body, { status, headers });
  if (url.origin !== "https://carifukura.com" || request.method !== "GET" ||
      !await authorized(request, env)) return reply(403, "Access denied");
  const days = Number(url.searchParams.get("days"));
  const period = [7, 30, 90].includes(days) ? days : 30;
  const today = new Date().toISOString().slice(0, 10);
  try {
    const { results } = await env.ANALYTICS_DB.prepare(
      "SELECT * FROM daily_events WHERE day BETWEEN date(?, ?) AND ? ORDER BY day"
    ).bind(today, "-" + (period * 2 - 1) + " days", today).all();
    return reply(200, render(results, today, period));
  } catch {
    return reply(503, "Reports temporarily unavailable.");
  }
}
