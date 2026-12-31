# Text and numbers

Geist for everything. Geist Mono only for code, commands and terminal output. No other font, and no text made of dots.

## Sizes

| Name | Size / line | Weight | For |
| --- | --- | --- | --- |
| `display` | 50 / 53 | Medium | The one title at the top of a website. Below 600 px it is `h1` |
| `h1` | 34 / 38 | Medium | The title of a page |
| `h2` | 27 / 32 | Medium | The title of a large box, and the value in a small box |
| `h3` | 16 / 22 | Medium | The title of a panel or a question |
| `body-sm` | 13 / 18 | Regular | Normal text in desktop software |
| `action` | 13 / 18 | Medium | Buttons, tabs, names of things |
| `label` | 12 / 16 | Regular | Labels, hints, times, in gray |
| `body` | 16 / 24 | Regular | Reading text on websites and in documents |
| `num` | 44 / 44 | Medium | A large number |
| `num-lg` | 66 / 66 | Medium | The number in a dial, the words of the power menu |
| `num-xl` | 88 / 80 | Medium | The one number of an open view |
| `time` | 13 / 18 | Bold | The time at the end of the bar, and nothing else |
| `mono` | 13 / 18 | Regular | Commands, and the terminal |
| `mono-sm` | 12 / 16 | Regular | Blocks of code and long output |

Nothing on a screen has another size, except the clock of the lock screen.

- **A view uses at most four sizes.** The usual four are one title, 13, 12 and one large number.
- Two weights: Regular to read, Medium for everything that stands out. **Titles and large numbers are Medium,** one step bolder than the text around them, and so are buttons and names. Nothing is bolder than Medium, except the time on the bar. It is the one thing there you look for from far away.
- A menu or a panel narrower than 320 has its title in `action`, the size of its text.
- Sentence case everywhere. No capitals for labels, nothing underlined except links in a text.
- Large text is set tighter: −0.03 em for titles, −0.05 em for large numbers, −0.06 em for `num-xl`.
- Text starts on the left. Only the number in a dial and the words of an empty screen are centered.

- **Text can be up to 1.5 times as large.** Icons beside text grow with it, icons alone in a box don't.

![A panel that uses its four sizes: Battery in 16, 84% in 44, About 5 hours left in 13, and a gray 12 px line.](pictures/type.png)

## Text that's too long

It is cut with three dots on one line. The tooltip has the whole text.

- File names are cut in the middle, so the ending stays: `holiday-photos-b…2026.zip`.
- Never cut a number, a button or an error. Make room for them.

## Numbers

- Numbers that change or stand under each other have figures of equal width. The one exception is the time on the [bar](21-bar.md): it has the font's own narrow figures.
- Large numbers are grouped with a thin space, from four digits up: 1 480, 12 480. The decimal sign is a point: 9.2 GB.
- A unit next to a large number has the same size, in gray: **84**%. In normal text it is just text, with a space before it: 9.2 GB. Percent has no space.
- Use the largest unit that keeps the number under 1 000: 1.4 GB, not 1 400 MB.

![84% in large type: the 84 is black and the percent sign has the same size in gray.](pictures/numbers.png)

## Money

- The sign comes after the number, with a space: 12.50 €, 3 500 Ft. It is gray only next to a large number.
- If a currency has cents, all amounts in a list have them. A total in large type can leave them out.
- Amounts are never shortened to 1.4 k.
- Money that comes in has a plus. Money that goes out has no sign if the list is only about spending, otherwise a minus: −12.50 €. Neither is red or green.

## Times and dates

- Time: 21:45, and 09:00 with a zero. Seconds only where they matter. From one to another: 09:00 to 18:00.
- In a conversation every message has its time, not how long ago it was.
- Date, when it stands for itself, like in the time panel, in a calendar or on the lock screen: Dec 25, Friday. On the bar the day has three letters: Dec 25, Fri.
- Something that happened today: just now, 5 min ago, 3 h ago.
- Something older, from yesterday on, and something still to come shows its date in numbers, day first: 03/12. If it was another year: 03/12/2024. Never the word "yesterday".
- On paper, slides and posters a date has its month in words: Dec 26, 2026, or only Dec 2026. The weekday goes after the date when people are meant to come: Jan 16, Saturday, 20:00.
- A day in a week view: Wed 16. A month alone: December. From one day to another: Dec 14 to 20.
- Under a chart: dates in numbers, 21/10.
- A duration: 5 min, 1 h 20 min. A running timer: 18:40, and 1:18:40 from an hour up.

## Set while writing

- Everything about money.
- File names are cut in the middle.
- "Just now" for the first minute, and hours up to midnight.
- Where the date in words stops and the date in numbers starts: words for the current day, numbers for when something happened.
