# Mobi GUI Helper

A mobile-first AI assistant that generates complete Roblox Luau GUI scripts for use in the Studio Mobi editor.

## What it does

- Generates ScreenGui, LocalScript, Script, and ModuleScript code from a natural-language request.
- Includes mobile-friendly sizing and touch targets.
- Provides starter prompts for menus, inventories, hotbars, settings, notifications, and shops.
- Keeps the OpenAI API key on the server.
- Does not inject code, connect to Delta Executor, or claim to modify a live Studio Mobi session.

## Deploy from an iPhone

1. Open this repository in GitHub and open the `gui-helper` folder.
2. Deploy the repository to a Node.js host such as Render.
3. Set the service root directory to `gui-helper`.
4. Set build command to `npm install`.
5. Set start command to `npm start`.
6. Add these private environment variables in the hosting dashboard:
   - `OPENAI_API_KEY` = He's own OpenAI API key
   - `OPENAI_MODEL` = `gpt-5.5` (optional; default is already set)
7. Deploy. Open the service URL on the iPhone.

Do not put the API key in GitHub files, browser JavaScript, or chat messages. The app will show a clear server configuration error until the environment variable is set.

## Local run

Requires Node.js 20+.

```sh
cd gui-helper
npm install
OPENAI_API_KEY="your-key" npm start
```

Open `http://localhost:3000`.

## Studio Mobi workflow

1. Generate the script.
2. Copy the complete output.
3. In Studio Mobi, create the correct script type using the editor features the app actually supports.
4. Paste the code and test it in the place.

This is a code-generation helper, not a live editor bridge. A real live bridge would require a documented Studio Mobi API or an official integration that can read and write the active editor DataModel.

## Security

- API keys are read only from server environment variables.
- Request body is size-limited and rate-limited.
- Roblox passwords, cookies, and session tokens are never requested.
