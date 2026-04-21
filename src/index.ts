import type { ApiResponse, Bookmark, CreateBookmarkInput } from "./types";

const bookmarks = new Map<string, Bookmark>();

function generateId(): string {
  return crypto.randomUUID();
}

function jsonResponse<T>(data: ApiResponse<T>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function handleRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname;

  // Health check
  if (path === "/health" && req.method === "GET") {
    return jsonResponse({ ok: true, data: { status: "healthy" } });
  }

  // List bookmarks
  if (path === "/bookmarks" && req.method === "GET") {
    const tag = url.searchParams.get("tag");
    let items = Array.from(bookmarks.values());
    if (tag) {
      items = items.filter((b) => b.tags.includes(tag));
    }
    return jsonResponse({ ok: true, data: items });
  }

  // Get single bookmark
  const singleMatch = path.match(/^\/bookmarks\/([^/]+)$/);
  if (singleMatch && req.method === "GET") {
    const bookmark = bookmarks.get(singleMatch[1]);
    if (!bookmark) {
      return jsonResponse({ ok: false, error: "Not found" }, 404);
    }
    return jsonResponse({ ok: true, data: bookmark });
  }

  // Create bookmark
  if (path === "/bookmarks" && req.method === "POST") {
    const body = (await req.json()) as CreateBookmarkInput;
    if (!body.url || !body.title) {
      return jsonResponse(
        { ok: false, error: "url and title are required" },
        400,
      );
    }
    const bookmark: Bookmark = {
      id: generateId(),
      url: body.url,
      title: body.title,
      tags: body.tags ?? [],
      createdAt: new Date().toISOString(),
    };
    bookmarks.set(bookmark.id, bookmark);
    return jsonResponse({ ok: true, data: bookmark }, 201);
  }

  // Delete bookmark
  if (singleMatch && req.method === "DELETE") {
    const deleted = bookmarks.delete(singleMatch[1]);
    if (!deleted) {
      return jsonResponse({ ok: false, error: "Not found" }, 404);
    }
    return jsonResponse({ ok: true });
  }

  return jsonResponse({ ok: false, error: "Not found" }, 404);
}

const PORT = Number(process.env.PORT) || 3000;

const server = Bun.serve({
  port: PORT,
  fetch: handleRequest,
});

console.log(`Bookmarks API running on http://localhost:${server.port}`);

export { handleRequest };
