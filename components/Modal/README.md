Modal asks for a decision or a short input that blocks everything else: confirming a delete, naming a new file. The page is covered by the solid `scrim` (no translucency), and the dialog sits on `surface` with `radius-lg`, no border and no shadow.

- Anatomy: an `h3` title, a ghost close button (Esc also closes), the body, and right-aligned actions with the main one last. Below 600px the dialog sits at the bottom of the screen and the actions stack full-width, with the main one on top.
- Focus moves into the dialog when it opens, stays inside while it is open, and returns to the opening button when it closes. A click on the scrim closes it unless `dismissable` is false.
- **Consumer provides:** `open`, `onClose`, `title`, `children`, `actions` (Buttons), and optional `size` (`sm` 360px, `md` 480px, `lg` 720px) and `alert` for confirmations.
- Titles are questions or verbs ("Delete groceries.md?"), and the main button repeats the verb ("Delete", not "OK"). Use a `danger` button for destructive actions, beside a ghost Cancel.
