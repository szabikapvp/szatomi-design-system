# Charts and values

Everything that counts is made of squares. All of them are black, or gray for what is less important. The only red is a pointer.

## Which one

| You show | Use |
| --- | --- |
| One value | Large number |
| A value that is part of a whole | Large number and a row of squares |
| A value over time | Columns of square dots |
| A few things to compare | Rows: name, a row of squares, value |
| Time that runs | Dial |
| Something exact, or many things | Table |

![A chart of columns made of square dots, a row of ten squares with seven filled, and three rows that compare apps.](pictures/charts.png)

## Columns of square dots

- Cells of 8: a 6 px square and a 2 px gap. In a small box cells of 4.
- 6 to 12 cells high. A column fills from the bottom, squares that are off are at 14%.
- The newest column is on the right. If one matters more, it is black and the others are gray.
- Two labels are enough: the first and the last time. No axis lines, no grid lines, no legend.
- Pointing at a column shows its value and time in a tooltip.
- The bottom is always zero. The top is the largest value, or the limit if there is one, like 100% or a plan.
- If one value is so large that the others disappear, leave it out and say so: "Without rent".
- **It fills its box.** For a wider one show more time first, then take larger cells. Never stretch the squares.

**Two series** in one chart: black and hatched black. Hatching is lines of 1 px at 45°, 7 px apart. Three don't fit, use two charts.

**More things over time:** one small chart for each, under each other, with the same scale.

**How much on which day,** like a year of days: one square for each day, in four steps from 14% to solid black.

**Never** a pie, a ring, a curve or a filled area. A part of a whole is a row of squares, and everything else is columns, rows or a table.

A map is outside content and keeps its colors. The place it shows is a red pointer.

## A row of squares

- 10 squares, 8 px with a 2 px gap, or 12 with 4 in a large box. Each is a tenth. A wait has 16, because it moves.
- In the bar the battery has 5.
- The number is always near it. Squares are for a glance, the number is exact.
- In rows that compare, ten squares are the whole, so all rows together are ten. Anything above zero has at least one. In these rows they can be 6 px with a 2 px gap.
- Spending against a plan, or anything else with a limit or a goal: ten squares are the limit, whatever the number is, rounded down. Only a few countable things, like three lives or five steps, have one square each. If it goes over, all are black and the words say by how much.

## Dials

For timers, countdowns and one important value.

- A ring of 60 ticks, 1 px wide. Every fifth one is longer. A red pointer, 2 px wide.
- The number is in the middle, in `num-lg` or `num`, with a gray word under it.
- With larger text the number stops growing at 72% of the ring's width, so it never touches the ticks.
- At least 156 px wide. One dial in a view.
- For time, the ticks that have passed are gray and the ones ahead are black.

![Two round boxes: a dial with 18:40 in the middle, a gray word under it and a red pointer, and a clock face.](pictures/dial.png)

**A clock face** is the same ring with only 12 ticks, two black hands and a red second hand. No numbers.

On a board both sit in a round box, 12 px from its edge. See [Boxes and layers](04-boxes-and-layers.md).

## A line that gets shorter

For a countdown that runs against you, such as "Keep these display settings? 12". A 2 px black line that gets shorter from the right, with the seconds in the text.

## Dimension lines

The thin lines an architect draws beside a wall: a 1 px line with short ends and the number in the middle. Only while you are changing a size:

1. selecting an area of the screen
2. resizing a window or a box
3. arranging displays

The guidebook's own drawings use them too, because they explain sizes.

![An area with dimension lines on two sides that say 960 and 540.](pictures/dimension.png)

## Tables

- Numbers are on the right side of their column, with figures of equal width. Text is on the left.
- Column names are 12 px, gray, in sentence case, in a row of 30 right under the title. The selected row has 12 px corners.
- Rows are 30, with a faint line between them.
- Clicking a column name sorts by it. An arrow shows the direction: down when the largest or newest is first.

## Set while writing

- 10 squares in a row, 5 in the bar, 60 ticks on a dial.
- A line for countdowns against you, a dial for timers you started yourself.
- Two series at most, because there are no chart colors.
- What replaces pies, curves and maps with many things on them.
