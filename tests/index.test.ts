import { describe, expect, test } from "bun:test";
import { handleRequest } from "../src/index";

function makeRequest(path: string, method = "GET", body?: unknown): Request {
  const init: RequestInit = { method };
  if (body) {
    init.body = JSON.stringify(body);
    init.headers = { "Content-Type": "application/json" };
  }
  return new Request(`http://localhost:3000${path}`, init);
}

describe("Bookmarks API", () => {
  test("GET /health returns healthy", async () => {
    const res = await handleRequest(makeRequest("/health"));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.data.status).toBe("healthy");
  });

  test("POST /bookmarks creates a bookmark", async () => {
    const res = await handleRequest(
      makeRequest("/bookmarks", "POST", {
        url: "https://example.com",
        title: "Example",
        tags: ["test"],
      }),
    );
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.data.url).toBe("https://example.com");
    expect(json.data.title).toBe("Example");
    expect(json.data.id).toBeDefined();
  });

  test("GET /bookmarks returns list", async () => {
    const res = await handleRequest(makeRequest("/bookmarks"));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(Array.isArray(json.data)).toBe(true);
  });

  test("POST /bookmarks validates input", async () => {
    const res = await handleRequest(
      makeRequest("/bookmarks", "POST", { url: "" }),
    );
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
  });

  test("GET /unknown returns 404", async () => {
    const res = await handleRequest(makeRequest("/unknown"));
    expect(res.status).toBe(404);
  });
});
