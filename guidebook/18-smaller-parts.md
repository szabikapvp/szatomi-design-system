# Smaller parts

Parts that nearly every program needs and that no other chapter explains.

## Tabs

For views of the same thing: the overview, the logs and the settings of one server. For a choice, use the black box on a gray track from [Controls](09-controls.md).

- Words next to each other, 30 high, 12 px beside the text, 4 px apart. The current one is black, the others are gray and have no fill until you point at them.
- 2 to 6 of them, one word each. With more, make a list on the side.
- A number behind the word is gray: Messages 3.
- The view changes at once, without movement. Tabs keep still, they never scramble.

## Where you are

- A path is written in gray with a gray slash between its parts: Home / Pictures / Vienna. The last part is black and isn't a link.
- Only from three levels up. With two, a back arrow and the title are enough.

## Tags

- One or two words on control gray, 20 high, 5 px corners, 6 px beside the text, 12 px. Lowercase, because it isn't a sentence and not a button.
- A state has a small square in front of the word: solid, hatched or red. A category has none.
- A tag can't be clicked. If it could, it would be a button.
- What you typed into a field and can take out again is a tag with a small close icon.

![Tabs with the first one black, a path of three parts, and four tags: a category without a mark, running with a solid square, waiting with a hatched one, failed in red.](pictures/small-parts.png)

## Counts

- How many there are is a gray number beside the word. No circle and no red.
- Something new is a black square of 8 px beside the name. It goes away once you've seen it.

## Many pages

- A list keeps loading while you scroll. Page numbers are only for tables with more than 100 rows: 30 × 30, the current one black, arrows at both ends.
- In a narrow place only the arrows and 3 / 12 are left.

## Rows that open

For what most people don't need: details, answers to questions, advanced settings.

- A row of 30 with a small arrow on the left that points right, and down when it's open. The rows below are pushed down.
- What's inside starts under the title, not under the arrow, in normal black text.
- Never hide something that is needed every time.

## Facts about one thing

Name and value under each other, like the details of a file. Names are gray in one column, values are black in the next, both 13 px, 16 px apart. When it gets narrow the name goes above its value.

![A panel of facts about a picture, and a list of three questions with the first one open.](pictures/facts.png)

## Forms

- One column. A label is above its field, 6 px away, and the next label is 16 px further down.
- Two fields share a line only if they are one thing, like a first and a last name.
- Fields are as wide as what goes into them. A year is short, an address is long.
- What isn't needed says so in its label: Phone, optional. There are no stars.
- Mistakes are shown when you leave a field, not while you type. An empty field is a mistake only once you press the button. The way out is written under the field.
- What applies right away has no button. What is sent has one black button at the end, on the left under the last field, and its word says what happens: Send, Order, Sign up. In a question it's at the bottom right.

![A form with a name, an optional phone number, a wrong email address with red words under it, a longer message field, and one black Send button.](pictures/form.png)

## Choosing a day

- A field that opens a month, as a float that covers the field. At its top you can keep typing. Days are squares of 30, on a phone 44.
- The month's name is above the days with an arrow at each side, and the days' names are gray: Mon, Tue.
- Days you can't choose are in `faint`, today too, and the tooltip says why: Closed on Sundays.
- Weeks start on Monday. Today is a red number, the chosen day is black. For a span, the days in between are control gray.
- Typing works too: 24/12, tomorrow, friday.

## Adding a file

- A gray button that says Choose a file, and the whole window takes files you drop on it.
- While you hold a file over it, the place that takes it shows a dashed line, 1 px, with its own corners.
- Then it is a row: icon, name, size, and a close icon. While it loads, a row of squares.

## Messages between people

- Under each other in one column, all on the left. The name is in Medium, the time gray beside it, and the text under both.
- Yours are in a white box and everybody else's sit right on the cream. No speech bubbles, and no colors for people.
- 12 px around each message, 4 between two, and more only when the day changes.
- Someone without a photo has their pattern of dots.

## Code

- A block on control gray, 8 px corners, Geist Mono 12 / 16, with a quiet Copy button at the top right.
- Colors only as in the terminal, and only if the code needs them. Changed lines have a plus or a minus.
- A word of code in a sentence is just Geist Mono.

## Links

- In a text: Medium, with a thin line under it, in the color of the text. Never blue.
- Everywhere else a link looks like a button, a row or a tab.

## A tour or a hint

There are none. If something needs an explanation, its words are wrong. The [first start](25-tools.md) is the only exception.

## Set while writing

- Most of this chapter. Tabs, paths, tags, page numbers, rows that open, facts and code follow the web components. Forms, days, files and messages follow from the other chapters.
