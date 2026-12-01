# Mobi GUI Helper

A mobile-first, custom-coded Roblox Luau GUI generator for Studio Mobi.

## No external AI API

This version removes OpenAI and all other hosted AI dependencies. The backend is a custom JavaScript rule-and-template engine that interprets common GUI requests and assembles complete Luau scripts. It supports starter layouts for menus, inventories, hotbars, shops, settings, and notifications.

**Honest limitation:** this is not a trained large language model. It does not understand arbitrary requests as flexibly as a hosted LLM. It is a deterministic generator that can be extended with more intent rules and templates. No API key or model subscription is required.

## Deploy from an iPhone

1. Deploy this repository to a Node.js host such as Render.
2. Set the service root directory to `gui-helper`.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. No API key or secret environment variables are needed.
6. Open the deployed service URL on the iPhone.

## Local run

Requires Node.js 20+.

```sh
cd gui-helper
npm install
npm start
```

Open `http://localhost:3000`.

## Studio Mobi workflow

1. Describe the GUI and generate the script.
2. Copy the complete Luau output.
3. Create the corresponding script type using Studio Mobi's supported editor.
4. Paste and test it in the place.

This is a code-generation helper, not a live editor bridge. It does not connect to Delta Executor or claim to modify a live Studio Mobi session. A real live bridge requires a documented Studio Mobi API or official integration with permission to read and modify the active editor DataModel.
