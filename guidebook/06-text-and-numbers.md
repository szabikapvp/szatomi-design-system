# Text and numbers

Geist for everything. Geist Mono only for code, commands and terminal output. No other font, and no text made of dots.

## Sizes

| Name | Size / line | Weight | For |
| --- | --- | --- | --- |
| `h1` | 34 / 38 | Regular | The title of a page |
| `h2` | 27 / 32 | Regular | The title of a large box |
| `h3` | 18 / 24 | Medium | The title of a panel or a question |
| `body-sm` | 14 / 20 | Regular | Normal text in desktop software |
| `action` | 14 / 20 | Medium | Buttons, tabs, names of things |
| `label` | 13 / 18 | Regular | Labels, hints, times, in gray |
| `body` | 16 / 24 | Regular | Reading text on websites and in documents |
| `num` | 44 / 44 | Regular | A large number |
| `num-lg` | 66 / 66 | Regular | The number in a dial, the words of the power menu |

- **A view uses at most four sizes.** The usual four are one title, 14, 13 and one large number.
- Two weights: Regular to read, Medium to press or to name something. Titles and large numbers are Regular.
- Sentence case everywhere. No capitals for labels, nothing underlined except links in a text.
- Large text is set tighter: −0.03 em for titles, −0.05 em for large numbers.
- Text starts on the left. Only the number in a dial and the words of an empty screen are centered.

![A panel that uses its four sizes: Battery in 18, 84% in 44, About 5 hours left in 14, and a gray 13 px line.](pictures/type.png)

## Text that's too long

It is cut with three dots on one line. The tooltip has the whole text.

- File names are cut in the middle, so the ending stays: `holiday-photos-b…2026.zip`.
- Never cut a number, a button or an error. Make room for them.

## Numbers

- Numbers that change or stand under each other have figures of equal width.
- Large numbers are grouped with a thin space: 12 480. The decimal sign is a point: 9.2 GB.
- A unit next to a large number has the same size, in gray: **84**%. In normal text it is just text, with a space before it: 9.2 GB. Percent has no space.
- Use the largest unit that keeps the number under 1 000: 1.4 GB, not 1 400 MB.

![84% in large type: the 84 is black and the percent sign has the same size in gray.](pictures/numbers.png)

## Times and dates

- Time: 21:45. Seconds only where they matter.
- Date, when it stands for itself, like on the bar, in a calendar or on the lock screen: Dec 25, Friday.
- Something that happened today: just now, 5 min ago, 3 h ago.
- Something older shows its date in numbers, day first: 03/12. If it was another year: 03/12/2024.
- A duration: 5 min, 1 h 20 min. A running timer: 18:40, and 1:18:40 from an hour up.

## Set while writing

- File names are cut in the middle.
- "Just now" for the first minute, and hours up to midnight.
- Where the date in words stops and the date in numbers starts: words for the current day, numbers for when something happened.
