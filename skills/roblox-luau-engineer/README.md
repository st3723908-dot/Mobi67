# Roblox Luau Engineer — AI Skill

A reusable coding-agent skill for professional Roblox experience development in Luau.

## Contents

- `SKILL.md` — agent identity, workflow, implementation rules, and security boundaries.
- `references/architecture.md` — Roblox service layout, client/server boundaries, and remote design.
- `references/security.md` — server validation and defensive security checklist.
- `references/ui-input.md` — responsive UI and cross-platform input guidance.
- `references/testing.md` — verification workflow and regression checklist.

## Install

Copy the entire `skills/roblox-luau-engineer` directory into the skills directory supported by your AI coding agent. The agent must support the Agent Skills-style `SKILL.md` format and be configured to load that directory.

## Use

Ask the agent to use the `roblox-luau-engineer` skill for a Roblox task. Examples:

- "Inspect this place and fix the character respawn camera bug."
- "Build a secure server-authoritative inventory and mobile hotbar."
- "Review these RemoteEvents for trust-boundary flaws."
- "Create an R6 ability system using the animations already in the game."

The skill provides instructions; it does not itself connect to Roblox Studio, publish assets, grant API access, or execute tests. Those actions require compatible tools and permissions.

## Safety

Intended for authorized Roblox game development and defensive testing only. It explicitly excludes exploit executors, cheating, unauthorized remote abuse, and bypass development.
