# UI, Input, and Cross-Platform Reference

## Responsive layout
- Prefer Scale for broad positioning and sizing; use Offset for small fixed padding and deliberate pixel-sized details.
- Use AnchorPoint to make positioning predictable.
- Use UIAspectRatioConstraint, UISizeConstraint, and UITextSizeConstraint when they solve a real layout problem.
- Use UIListLayout/UIGridLayout for repeated elements.
- Respect device safe areas and avoid placing critical controls beneath notches or system overlays.
- Test narrow phones, wide phones, tablets, desktop, and console layouts.
- Use scrolling containers for content that cannot fit; set CanvasSize/AutomaticCanvasSize intentionally.

## Input
- Use ContextActionService for actions that need consistent keyboard, gamepad, and touch bindings.
- Use UserInputService for lower-level device/input state when appropriate.
- Avoid duplicate action bindings and always unbind actions when the owning system is destroyed.
- Provide visible touch controls for essential actions.
- Use gamepad selection/navigation for menu-based interfaces.
- Avoid hard-coded assumptions about a specific screen resolution or input device.
- Do not intercept input while a TextBox or modal should own it.

## UX states
Every network-backed or stateful interface should define:
- Loading state.
- Empty state.
- Error/retry state.
- Disabled/unavailable state.
- Success/confirmation state.

## Lifecycle and performance
- Avoid creating duplicate ScreenGuis after respawn.
- Disconnect UI event connections when rebuilding or destroying views.
- Avoid per-frame layout or text updates when event-driven updates are sufficient.
- Debounce user actions for usability, but enforce security and cooldowns on the server too.
- Keep visual feedback client-side; keep authoritative decisions server-side.
