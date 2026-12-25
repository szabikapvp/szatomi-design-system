Prompt is the szatomi command line, the main way into a tool: a red sigil, a mono input and a list of matching commands.

- **Consumer provides:** `sigil` (the tool name, lowercase), `hints` (`{cmd, desc}` items, filtered by what the user has typed) and `onSubmit(value)`.
- Keys: ↑/↓ move through hints, Tab completes the highlighted command, Enter runs it, Esc clears the selection. Every hint can also be tapped on touch screens.
- It is a borderless `control` fill with `pad-y-lg`/`pad-x-lg` padding (48px tall), and the hints sit inside the same fill with no divider. Use it at the top of a tool's home view, one per screen.
- Commands are lowercase verbs (`new`, `open`, `sync`); a description is one short sentence-case phrase with no full stop.
