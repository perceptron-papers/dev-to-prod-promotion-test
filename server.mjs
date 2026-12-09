import { createServer } from "node:http";
import postgres from "postgres";

// Release marker baked into the code. The promotion run changes this
// string between promotions to prove which code each environment runs.
const RELEASE = "release-2";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Missing DATABASE_URL");
const sql = postgres(url, { max: 5 });

function send(res, status, obj) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(obj));
}

async function body(req) {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://x").pathname;
    if (req.method === "GET" && path === "/") {
      return send(res, 200, {
        app: "perceptron-promotion-test",
        release: RELEASE,
        label: process.env.APP_LABEL ?? null,
      });
    }
    if (req.method === "GET" && path === "/notes") {
      const rows = await sql`SELECT id, body, created_at FROM notes ORDER BY id`;
      return send(res, 200, { count: rows.length, notes: rows });
    }
    if (req.method === "POST" && path === "/notes") {
      const b = await body(req);
      if (!b.body) return send(res, 400, { error: "body required" });
      const [row] = await sql`INSERT INTO notes (body) VALUES (${b.body}) RETURNING id, body, created_at`;
      return send(res, 201, row);
    }
    return send(res, 404, { error: "not found" });
  } catch (e) {
    return send(res, 500, { error: String(e && e.message || e) });
  }
});

server.listen(process.env.PORT || 3000);
