ToastRegion pins `StatusLine`s to the bottom-right corner of the screen (full width at the bottom on phones), newest last, as toasts. It is only a positioned, `aria-live` stack: the toasts themselves are ordinary `StatusLine`s.

- Dismiss `ok` toasts after about 4 seconds and keep errors until the user closes them. Show at most three at once.
- **Consumer provides:** `children` (StatusLines with `onDismiss`). It renders into `document.body`; set `inline` to keep it in place.
