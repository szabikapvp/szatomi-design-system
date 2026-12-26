NavBar is the 46px white box at the top of every szatomi tool: the wordmark, `/ tool-name`, section links and actions on the right. It has 16px corners, so leave 12px around it.

- **Consumer provides:** `logoSrc` (the szatomi wordmark from Logos), `tool` (lowercase), `links` (`{label, href, active}`) and `actions` (ghost icon buttons; `Szatomi.ThemeToggle` is the sun/moon theme switch).
- The current link uses the `inverse` fill. Links keep still on hover, only their fill changes. The wordmark is black. The bar inverts it to white in the dark theme, so pass the file unchanged.
- Below 600px the tool name hides and the links scroll sideways. Keep a tool to 5 links or fewer.
