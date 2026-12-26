CodeBlock shows code, config or command output exactly, in Geist Mono 13/18 on a `control` fill with `radius-md`. A header line holds the file name (as a `Name`), a muted language label and a ghost Copy button that reads "Copied" for two seconds after a click.

- Long lines scroll sideways; set `wrap` for prose-like output. `lineNumbers` adds muted numbers that aren't copied.
- **Consumer provides:** `code` (a string), optional `title`, `lang`, `lineNumbers`, `wrap`, and `copy={false}` to hide the button.
- For a word of code inside a sentence, use the `mono` style instead.
