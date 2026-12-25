Name sets an entity name (a hostname, file name, path segment, tool or project ID) in Medium, so it stands out from the sentence, status line or list around it: `homelab-01`, `groceries.md`.

- Use it for every name that identifies a thing: "Couldn’t reach **homelab-01**.", "Saved to **groceries.md**". Don't use it for commands, values, numbers or ordinary words.
- It inherits the font, colour and size of its surroundings, so inside a coloured status line the name takes that line's colour. Emphasis is the weight alone: no underline, quotes, colour or capitals.
- In a `ListRow` title no wrapper is needed.
- **Consumer provides:** `children` (the name as text).
