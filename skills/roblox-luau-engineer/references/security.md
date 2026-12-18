# Roblox Security Checklist

Assume exploiters can control their client, alter local instances, fire remotes with arbitrary arguments, spoof local state, and manipulate client-side physics.

## Validate every client request

- Confirm argument count, types, and bounds.
- Reject NaN, infinity, negative values, oversized strings/tables, and unexpected Instances.
- Verify the player owns or is permitted to use the requested item/action.
- Verify character exists, is alive, and is in a valid state.
- Verify target is in range and permitted; use server-observed positions and line-of-sight checks when appropriate.
- Enforce cooldowns and rate limits on the server.
- Avoid trusting client timestamps, hit claims, prices, balances, or reward values.
- Avoid yielding between validation and a critical state mutation where another request could race.

## Rate limiting

Use per-player, per-action limits. Choose thresholds based on expected legitimate input. Reject bursts safely and avoid allowing one player's traffic to stall the entire server.

## Data integrity

- Server owns currency, inventory, progression, purchases, damage, and rewards.
- Use idempotent receipt handling for developer products.
- Use schema versions for persistent data.
- Never replace valid data with defaults after a load failure.
- Validate stored data before use and handle missing/older fields.

## Defensive testing

Test malformed payloads, repeated requests, stale targets, respawn races, disconnects, and requests from players without ownership. Keep tests inside a place or environment you own or are explicitly authorized to assess.

## Do not implement

No exploit executors, cheat menus, unauthorized remote abuse, anti-cheat evasion, authentication/session theft, or bypasses against third-party experiences. Offer defensive fixes and controlled tests instead.
