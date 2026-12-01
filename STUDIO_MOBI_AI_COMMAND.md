# Studio Mobi AI Connection Command

This file is an agent instruction and a Luau connection-test payload for the Roblox experience **Roblox Studio Mobi**.

## Important limitation

A GitHub URL or a prompt cannot, by itself, connect an AI to a running Roblox experience. The AI client must already have a real tool/bridge/API that can control the active Studio Mobi editor session. Roblox's official Studio MCP integration targets the desktop Roblox Studio application; it is not proof of a connection to the Studio Mobi Roblox experience.

Do not claim a connection merely because this file was fetched, because GitHub is connected, or because Luau code was generated.

## Copy/paste command for an AI

Read and follow this file:
https://raw.githubusercontent.com/st3723908-dot/Mobi67/main/STUDIO_MOBI_AI_COMMAND.md

Target: my currently open **Roblox Studio Mobi** editor session (the Roblox experience by Official MOBI), not desktop Roblox Studio.

1. Inspect your currently available tools and identify a real, live Studio Mobi integration. It must be able to inspect and modify the active editor's DataModel/Workspace. A browser, GitHub connector, code generator, or desktop-only Roblox Studio MCP connection does not count.
2. If a Studio Mobi integration exists, call its status/connection operation first. Confirm that it is connected to the active Studio Mobi session.
3. Only after that succeeds, create exactly one Part directly under `Workspace` with these properties:
   - Name: `AI_MOBI_CONNECTION_TEST`
   - Class: `Part`
   - Size: `4, 1, 4`
   - Position: `0, 5, 0`
   - Anchored: `true`
   - CanCollide: `true`
   - Material: `Neon`
   - Color: `#00FFA0`
   - Attribute: `AIConnectionProbe = "STUDIO_MOBI"`
4. Read the object back from the active session. Verify its class, exact parent (`Workspace`), name, and test attribute.
5. Report **CONNECTED + VERIFIED** only when the live read-back confirms the object exists in the active Studio Mobi Workspace. Include the verified object path.
6. If no real Studio Mobi integration is available, report **NOT CONNECTED**. Do not pretend that creating or printing Luau code has modified the live Workspace. In that case, provide the fallback script below and explain that I must execute it inside Studio Mobi using an execution feature that the app actually supports.

## Fallback Luau test

This script tests whether code executed *inside the target editing/runtime context* can create a Part in Workspace. It is not a remote AI connection by itself.

```lua
local Workspace = game:GetService("Workspace")

local oldPart = Workspace:FindFirstChild("AI_MOBI_CONNECTION_TEST")
if oldPart then
    oldPart:Destroy()
end

local testPart = Instance.new("Part")
testPart.Name = "AI_MOBI_CONNECTION_TEST"
testPart.Size = Vector3.new(4, 1, 4)
testPart.Position = Vector3.new(0, 5, 0)
testPart.Anchored = true
testPart.CanCollide = true
testPart.Material = Enum.Material.Neon
testPart.Color = Color3.fromRGB(0, 255, 160)
testPart:SetAttribute("AIConnectionProbe", "STUDIO_MOBI")
testPart.Parent = Workspace

print("[STUDIO_MOBI] PART_CREATED:", testPart:GetFullName())
```

Expected result: a bright teal-green anchored Part named `AI_MOBI_CONNECTION_TEST` appears under `Workspace`, and the Output contains `[STUDIO_MOBI] PART_CREATED`.

## Security rules

- Never request or expose a Roblox password, .ROBLOSECURITY cookie, session token, or other account secret.
- Never send arbitrary commands to an unknown server.
- Ask before deleting or modifying anything other than the single test Part.
- Do not call the desktop Roblox Studio MCP server a Studio Mobi connection.
