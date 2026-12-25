Spinner shows that something is running when the remaining time is unknown. It is a terminal spinner: a Space Mono glyph that steps through `| / - \` every 120ms (stepped, never eased), followed by a muted mono label. With reduced motion it holds still.

- It is the only moving element in szatomi. Show it only after about 300ms, so quick actions don't flicker.
- **Consumer provides:** an optional `label` ("Connecting to homelab-01"). Without one, screen readers hear "Loading".
- When progress can be measured, use `Progress`.
