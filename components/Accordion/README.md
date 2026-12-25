Accordion hides secondary detail under headings that open in place: settings groups, FAQ entries, log sections. Each heading is a row button with a muted chevron (`arrow-right-s` closed, `arrow-down-s` open) and optional muted `meta` on the right; it fills with `control` on hover. Faint lines separate the headings.

- One section is open at a time unless `multiple` is set. The content is indented to line up with the title.
- **Consumer provides:** `items` (`{ value, title, meta, content }`), optional `defaultOpen` (a value or a list) and `multiple`.
- Don't hide anything the user needs on every visit; put it on the page instead.
