# Roblox Architecture Reference

## Recommended placement

| Responsibility | Typical location | Notes |
|---|---|---|
| Authoritative gameplay | ServerScriptService | Damage, currency, inventory, rewards, match state |
| Server-only modules | ServerScriptService | Never replicate secrets |
| Shared modules/config | ReplicatedStorage | Assume clients can inspect all contents |
| Client input/camera | StarterPlayerScripts | Local presentation and input |
| Character-bound client logic | StarterCharacterScripts | Recreated on each spawn |
| Player UI | StarterGui / PlayerGui | Handle ResetOnSpawn intentionally |
| Player tools | StarterPack / Backpack | Validate every server action |
| World content | Workspace | Do not trust client physics claims |

## Remote contract design

For every remote, document:
- Name and direction.
- Expected argument types and maximum sizes.
- Server-side authorization rules.
- Rate limit and cooldown.
- Required player state and distance.
- Response/error behavior.
- Whether the operation is idempotent.

Prefer intent-based requests. Example: client asks to activate ability "Dash"; server verifies the equipped ability, cooldown, character state, and resource cost, then applies the authoritative effect. Do not let the client send final damage, currency, target health, or reward amounts.

## Lifecycle

Handle at least:
- PlayerAdded and PlayerRemoving.
- CharacterAdded and CharacterRemoving.
- Character death and respawn.
- Tool equip and unequip.
- GUI creation and teardown.
- Match start, end, and cancellation.
- Server shutdown.

Avoid duplicate listeners when a character respawns. Keep per-player and per-character connections in separate cleanup scopes.

## Module design

- Keep modules cohesive and narrowly scoped.
- Avoid circular requires.
- Avoid requiring server-only modules from client code.
- Keep public module APIs explicit and typed.
- Use dependency injection for services/config when it reduces hidden coupling.
- Avoid a single oversized "Manager" module that owns unrelated systems.
