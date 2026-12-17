// Pages may return a complete MP3 for Range requests, disabling native seeking.
// Only buffer the small sample when a single byte range needs to be synthesized.
export async function onRequestGet({ request, next }) {
  const response = await next();
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("Range") || "");
  if (!range || (!range[1] && !range[2]) || response.status !== 200 ||
      !response.headers.get("Content-Type")?.startsWith("audio/")) return response;

  const validator = request.headers.get("If-Range");
  if (validator && validator !== response.headers.get("ETag") &&
      validator !== response.headers.get("Last-Modified")) return response;

  const data = await response.arrayBuffer();
  const size = data.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }

  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(data.slice(start, end + 1), { status: 206, headers });
}
