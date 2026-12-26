# States and feedback

How each state looks on a component is in [Making a new component](02-new-component.md). This chapter is about what software says while it works.

## Loading

| It takes | Show |
| --- | --- |
| Under 300 ms | Nothing. The old content stays |
| Longer, and nobody knows how long | Eight small squares in place of the value |
| Longer, with a known end | A row of squares that fills up, and words |

- **The eight squares** stand in a square of 3 × 3 with nothing in the middle. Each is 6 px with a 2 px gap. A light runs around them once in 960 ms.
- Everything that is already known stays readable. Never cover a whole view because one part loads.
- **The row of squares** has 16 squares, 8 px with a 2 px gap, or 12 with 4 where there is room. Next to it are the percent and the time that's left.
- Something longer than 10 seconds can be stopped, and says so with a button.

![The eight squares with a light running around them, next to a row of 16 squares of which 10 are filled, with 62% and About 2 min left.](pictures/loading.png)

## Empty

- **A small list or panel:** ASCII characters fill it, with one sentence under them. "No notifications."
- **A whole view:** a dotted icon from 72 px up or a large ASCII field, a sentence, and the button that fills the view: "No songs yet. Choose your music folder."
- **A search without a result:** only the sentence: "Nothing found for 'firefix'."

## It worked

- The button says it for 1.5 seconds: Copied.
- If the result is visible anyway, say nothing.
- After something important was sent, like an order or a booking, the form is replaced by a sentence with what was sent, and a button to change it.
- A short message appears only when it offers something, like Undo, or when the result is somewhere else. It is a float at the bottom middle of the window, on a phone 12 px above the bar, 12 px corners, and stays for 6 seconds.

## Something went wrong

- Red words where it happened: what happened, then what to do. A gray button fixes it.
- Only the words are red, and a 1 px line around a field with a wrong value. No red box and no warning sign.
- The technical text is behind a button that says Details. It can be copied.
- Never lose what was typed.

![A row in the Wi-Fi list that says in red That password didn't work, with a Try again button and a gray Details button.](pictures/error.png)

## Warnings

- A warning is black words with a hatched square.
- It turns red only when you are about to lose something: the battery at 5%, a disk that is almost full, a file that can't be saved.

## Live

- A red square, 8 px, that blinks: one second on, one second off.
- Next to it are words that say what is live: "Recording 0:42".
- With reduced motion and in power saver mode, it stays on.

- **Somebody else is doing something,** like typing: the eight squares and gray words, "Bence is typing".

## Not available

- Paler text and the reason next to it: "No microphone connected."
- If it could be made available, the reason is a link to that.
- Something that will never be available here isn't shown at all.

## Set while writing

- 300 ms before a loading sign, 960 ms for one round, 16 squares in a wait.
- One second on and off for the live square.
