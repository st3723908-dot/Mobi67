import express from "express";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = Number(process.env.PORT || 3000);
const MODEL = process.env.OPENAI_MODEL || "gpt-5.5";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");

app.disable("x-powered-by");
app.use(express.json({ limit: "24kb" }));
app.use(express.static(publicDir, { extensions: ["html"] }));

const windows = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;

function rateLimit(req, res, next) {
  const key = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const entry = windows.get(key);

  if (!entry || now - entry.start >= WINDOW_MS) {
    windows.set(key, { start: now, count: 1 });
    return next();
  }

  entry.count += 1;
  if (entry.count > MAX_REQUESTS) {
    return res.status(429).json({ error: "rate limit reached; wait one minute" });
  }
  next();
}

const instructions = `
You are Mobi GUI Helper, a specialist Roblox Luau UI coding assistant.
Generate complete, paste-ready Luau for Roblox Studio Mobi's supported script editor.
The user may be working on a phone, so prefer touch-friendly layouts, large hit targets,
UIScale/constraints where useful, and safe-area-aware positioning.

Rules:
- Return the complete script, not fragments or TODOs.
- Respect the selected output type: LocalScript, Script, or ModuleScript.
- For UI, create the ScreenGui and all descendants in code unless the user explicitly
  asks for a different structure.
- Use modern Roblox APIs and valid Luau. Avoid deprecated APIs.
- Explain exactly where the script belongs and how to test it, briefly.
- Do not claim to connect to, inspect, or modify a live Studio Mobi session.
- Do not generate executor payloads, exploit scripts, injected code, remote execution
  bridges, cookie/token collection, or code that manipulates another player's client.
- For ordinary GUI functionality, use Roblox-supported LocalScripts, RemoteEvents,
  and server validation where required.
- If a requested feature needs a server/client split, provide clearly separated,
  complete scripts and exact placement instructions.
- Put code in fenced \`lua blocks and keep prose concise.
`;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "Mobi GUI Helper", model: MODEL });
});

app.post("/api/generate", rateLimit, async (req, res) => {
  const prompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
  const outputType = ["LocalScript", "Script", "ModuleScript"].includes(req.body?.outputType)
    ? req.body.outputType
    : "LocalScript";
  const context = typeof req.body?.context === "string" ? req.body.context.slice(0, 4000) : "";

  if (!prompt) return res.status(400).json({ error: "describe the GUI or feature first" });
  if (prompt.length > 6000) return res.status(413).json({ error: "request is too long (6,000 characters max)" });
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "server is missing OPENAI_API_KEY; add it as a private environment variable" });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: MODEL,
      instructions,
      input: [
        "Output type: " + outputType,
        context ? "Existing project context:\n" + context : "",
        "User request:\n" + prompt
      ].filter(Boolean).join("\n\n"),
      max_output_tokens: 7000
    });

    const answer = response.output_text?.trim();
    if (!answer) return res.status(502).json({ error: "the model returned no text; try again" });
    res.json({ answer, model: MODEL });
  } catch (error) {
    console.error("generation failed:", error?.status || error?.message || "unknown error");
    const status = Number.isInteger(error?.status) ? error.status : 502;
    res.status(status).json({
      error: status === 401
        ? "the server API key was rejected; check OPENAI_API_KEY"
        : "generation failed; check the server logs and API account"
    });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Mobi GUI Helper listening on port ${PORT}`);
});