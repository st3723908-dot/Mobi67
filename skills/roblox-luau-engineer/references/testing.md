# Testing and Review Checklist

## Static review
- [ ] Correct script class and service path.
- [ ] No accidental globals or undefined variables.
- [ ] No syntax errors, malformed types, or invalid API assumptions.
- [ ] All required instances and assets are checked before use.
- [ ] No infinite waits without an intentional contract.
- [ ] No deprecated APIs where supported replacements exist.
- [ ] No unbounded loops, runaway task spawning, or unnecessary per-frame work.

## Runtime behavior
- [ ] First join and normal gameplay.
- [ ] Character death and respawn.
- [ ] Player disconnect during active operations.
- [ ] Missing or delayed dependencies.
- [ ] Tool equip/unequip and repeated activation.
- [ ] GUI close/reopen and duplicate initialization.
- [ ] Network latency and rejected remote requests.
- [ ] Server shutdown and persistence.
- [ ] Multiple players interacting concurrently.

## Platform coverage
- [ ] Touch controls and readable UI on phones.
- [ ] Tablet layout.
- [ ] Keyboard and mouse.
- [ ] Gamepad navigation and actions.
- [ ] Safe-area and aspect-ratio behavior.

## Data and security
- [ ] Client cannot grant itself items, currency, damage, or rewards.
- [ ] Invalid remote payloads are rejected.
- [ ] Rate limits and cooldowns are server-enforced.
- [ ] Data load failure does not overwrite saved progress.
- [ ] Purchase receipts are processed idempotently.

## Reporting
Separate:
- Verified in Studio/runtime.
- Verified by static inspection only.
- Not tested because required access/tooling was unavailable.

A successful file write or instance creation is not proof that the feature works end-to-end.
