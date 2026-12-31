const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const path = require("node:path");
const { test } = require("node:test");

const serverPath = path.join(__dirname, "..", "scripts", "dev-weapon-server.cjs");

function startServer(t) {
  const child = spawn(process.execPath, [serverPath], {
    env: {
      ...process.env,
      DEV_WEAPON_HOST: "127.0.0.1",
      DEV_WEAPON_PORT: "0"
    },
    stdio: ["ignore", "pipe", "pipe"]
  });

  let output = "";
  let errorOutput = "";
  let settled = false;
  let resolveStarted;
  let rejectStarted;
  const started = new Promise((resolve, reject) => {
    resolveStarted = resolve;
    rejectStarted = reject;
  });
  const timeout = setTimeout(() => {
    if (!settled) rejectStarted(new Error(`Server startup timed out. ${errorOutput}`));
  }, 5000);

  child.stdout.setEncoding("utf8");
  child.stderr.setEncoding("utf8");
  child.stdout.on("data", chunk => {
    output += chunk;
    const key = output.match(/Developer weapon key: ([A-Za-z0-9_-]+)/)?.[1];
    const port = output.match(/Listening on http:\/\/127\.0\.0\.1:(\d+)/)?.[1];
    if (key && port && !settled) {
      settled = true;
      clearTimeout(timeout);
      resolveStarted({ key, baseUrl: `http://127.0.0.1:${port}` });
    }
  });
  child.stderr.on("data", chunk => {
    errorOutput += chunk;
  });
  child.once("error", error => {
    if (!settled) {
      settled = true;
      clearTimeout(timeout);
      rejectStarted(error);
    }
  });
  child.once("exit", code => {
    if (!settled) {
      settled = true;
      clearTimeout(timeout);
      rejectStarted(new Error(`Server exited during startup (${code}). ${errorOutput}`));
    }
  });
  t.after(() => {
    clearTimeout(timeout);
    if (child.exitCode === null) child.kill("SIGTERM");
  });

  return started;
}

test("server accepts only the current key and never returns it from health", async t => {
  const { key, baseUrl } = await startServer(t);

  const preflight = await fetch(`${baseUrl}/api/dev-weapon/unlock`, {
    method: "OPTIONS",
    headers: {
      Origin: "null",
      "Access-Control-Request-Method": "POST",
      "Access-Control-Request-Headers": "content-type"
    }
  });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("access-control-allow-origin"), "*");

  const health = await fetch(`${baseUrl}/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true });

  const invalid = await fetch(`${baseUrl}/api/dev-weapon/unlock`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key: "not-the-key" })
  });
  assert.equal(invalid.status, 401);

  const valid = await fetch(`${baseUrl}/api/dev-weapon/unlock`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key })
  });
  assert.equal(valid.status, 200);
  assert.deepEqual(await valid.json(), { unlocked: true });
});

test("a fresh server process generates a different key", async t => {
  const first = await startServer(t);
  const second = await startServer(t);
  assert.notEqual(first.key, second.key);
});
