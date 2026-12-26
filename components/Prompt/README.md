Prompt is the szatomi command line, the way into terminal-style tools: a muted sigil, an input and a list of matching commands.

- **Consumer provides:** `sigil` (the tool name, lowercase), `hints` (`{cmd, desc}` items, filtered by what the user has typed) and `onSubmit(value)`.
- Keys: ↑/↓ move through hints, Tab completes the highlighted command, Enter runs it, Esc clears the selection. Every hint can also be tapped on touch screens.
- It is a borderless `control` fill, and the hints sit inside the same fill with no divider. With hints it is a panel: `radius-lg` corners, and the highlighted hint is black and stops 4px from the sides and the bottom, with 12px beside the text. Without hints it is a 44px field with `pad-y-lg`/`pad-x-lg` padding. Use it at the top of a desktop tool's home view, one per screen. Don't lead with it on phones, watches or TVs.
- This is the one field in Geist Mono, because a command is code.
- Commands are lowercase verbs (`new`, `open`, `sync`); a description is one short sentence-case phrase with no full stop.
