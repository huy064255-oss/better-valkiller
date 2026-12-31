const { randomBytes, timingSafeEqual } = require("node:crypto");
const http = require("node:http");

const host = process.env.DEV_WEAPON_HOST?.trim() || "127.0.0.1";
const port = Number(process.env.DEV_WEAPON_PORT ?? 8787);
const key = randomBytes(32).toString("base64url");
const rateWindowMs = 60_000;
const maxAttempts = 8;
const attemptsByAddress = new Map();

if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new Error("DEV_WEAPON_PORT must be an integer between 0 and 65535.");
}

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(body));
}

function allowAttempt(address) {
  const now = Date.now();
  for (const [ip, entry] of attemptsByAddress) {
    if (now - entry.startedAt >= rateWindowMs) attemptsByAddress.delete(ip);
  }

  const entry = attemptsByAddress.get(address);
  if (!entry || now - entry.startedAt >= rateWindowMs) {
    attemptsByAddress.set(address, { startedAt: now, count: 1 });
    return true;
  }
  if (entry.count >= maxAttempts) return false;
  entry.count++;
  return true;
}

async function readJson(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > 4096) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Expected a JSON request body.");
    error.statusCode = 400;
    throw error;
  }
}

const server = http.createServer(async (request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
  if (request.method === "OPTIONS") {
    sendJson(response, 204, {});
    return;
  }
  if (request.method === "GET" && pathname === "/health") {
    sendJson(response, 200, { ok: true });
    return;
  }
  if (request.method !== "POST" || pathname !== "/api/dev-weapon/unlock") {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  const address = request.socket.remoteAddress ?? "unknown";
  if (!allowAttempt(address)) {
    sendJson(response, 429, { error: "Too many attempts. Try again in a minute." });
    return;
  }

  try {
    const body = await readJson(request);
    const candidate = body && typeof body.key === "string" ? Buffer.from(body.key) : Buffer.alloc(0);
    const expected = Buffer.from(key);
    const valid = candidate.length === expected.length && timingSafeEqual(candidate, expected);
    if (!valid) {
      sendJson(response, 401, { error: "Invalid developer key." });
      return;
    }

    attemptsByAddress.delete(address);
    sendJson(response, 200, { unlocked: true });
  } catch (error) {
    sendJson(response, error.statusCode ?? 400, { error: error.message });
  }
});

server.listen(port, host, () => {
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Could not determine the developer-key server address.");
  }

  console.log(`Developer weapon key: ${key}`);
  console.log(`Listening on http://${host}:${address.port}`);
});

server.on("error", error => {
  console.error(`Developer-key server failed: ${error.message}`);
  process.exitCode = 1;
});
