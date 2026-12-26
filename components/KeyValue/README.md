KeyValue lists the properties of one thing as label/value pairs: a host's address, OS and last backup. Labels are muted and 12px; values are 13px.

- Two columns from 600px, with labels sized to the longest one; below 600px each label sits above its value.
- **Consumer provides:** `items` (`{ label, value }`). Values can be any node: a `Tag`, a `Name`, a link.
- Use it inside a `Panel`. For many records with the same fields, use `Table`.
