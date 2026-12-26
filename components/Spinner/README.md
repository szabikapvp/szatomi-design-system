Spinner shows that something is running when the remaining time is unknown. It is eight squares of 6px around an empty middle, with a light running around them, followed by a muted label. With reduced motion it holds still.

- Show it only after about 300ms, so quick actions don't flicker.
- **Consumer provides:** an optional `label` ("Connecting to homelab-01"). Without one, screen readers hear "Loading".
- When progress can be measured, use `Progress`.
