# Motion

Movement explains where something came from and where it went. It is quick, and you never have to wait for it. What a hand throws may go a hair too far before it stops. Panels never do.

## Everything that moves is a spring

A fixed animation knows how long it takes. A spring only knows where it wants to go. That is why it can be interrupted:

- **It starts from where the thing is now** and keeps the speed it has. Nothing jumps back to a beginning.
- **You never wait for it.** A second click, a grab or a key gives it a new goal, at any moment. You can click and type in a panel that is still opening.
- **Left and right is one spring, up and down is another.** So a diagonal throw flies straight.

Only colors have a fixed time: 120 ms, with the curve `cubic-bezier(0, 0, 0.58, 1)`. Colors never bounce.

| Spring | How long it feels | Damping | For |
| --- | --- | --- | --- |
| Small | 120 ms | 1 | Dropdowns, right-click menus, switches, rows, a list under the wheel |
| Panel | 180 ms | 1 | The control center, the launcher, the menus of the bar, windows, questions, quick pop-ups |
| Bounce | 180 ms | 0.72 | A notification that arrives or gets wider, and a box dropped on the board |
| Throw | 300 ms | 0.8 | What a hand has thrown |
| Closing | 85 and 125 ms | 1 | The way it opened, backwards. Always faster, never with a bounce |

![Three rows of squares, one every sixtieth of a second. In the first the gaps get smaller until it stops. In the second and third it goes a little past the line and comes back.](pictures/springs.png)

### What may bounce

A little, about 4% too far, and only once.

| Bounces a little | Never bounces |
| --- | --- |
| What you throw | The control center, the launcher and the menus of the bar, when they open or change their size |
| A box you drop on the board | Windows, because you are reading in them |
| A notification that arrives, or gets wider | Questions, because they are serious |
| | What you put down slowly, or move with the keyboard |
| | Buttons, switches, dropdowns, right-click menus, quick pop-ups |
| | Text, colors, anything that closes |

**For something new, ask three questions.** Did a hand let go of it while it was moving? Did a hand drop it into its place? Is it a message that arrives on its own? One yes is enough for a little bounce. Without one, it doesn't bounce.

A bounce answers a hand, or says that something is new. A large panel is opened many times a day, and there it only distracts.

## How things open

- **The button turns into the menu.** It starts with the exact place, size and corners of the button and grows into the panel. The words inside keep their size, and more of them is uncovered as the box grows.
- **Closing is the same backwards.** The panel ends as the button it was, at the place where the button is now, wherever the bar is. Not a single frame is anywhere else.
- **From one bar menu to the next**, it is the same panel. It slides over to the next icon and changes its size.
- **A notification you click** closes, and the time panel grows out of the clock.
- **What is far away from its button** grows out of its own corner.
- **The boxes inside** don't move on their own. They are part of the panel.
- **A page inside a panel** swaps its content at once, and the panel changes to its new size.
- **A question** appears in the middle, together with the dark layer.
- **Rows** that are added or removed push the others.
- **A value** that changes just changes. Its bar, ruler or squares follow, as a small thing.

![A menu in four moments. First only the battery button in the bar. Then the button is a white box that grows upward, and at 180 ms it is the finished menu above the bar.](pictures/grow.png)

### How much moves

Something you see fifty times an hour should be there at once.

| Doesn't move | Moves all the way |
| --- | --- |
| Alt Tab | The launcher and the control center |
| Changing workspaces with the keyboard | The menus of the bar |
| A page in the settings | Notifications and quick pop-ups |
| Selecting a row, typing, scrolling with a touchpad | The power menu and the lock screen |

There is nothing in between. If a movement has to be so short that nobody sees it, leave it out.

## Under your hand

- **Pressing** makes a thing slightly smaller, by 4 px on its longer side. It reacts when you press and acts when you let go. If you move away before that, nothing happens.
- **Dragging** starts after 4 px. From then on the thing stays exactly under the pointer, at the spot where you grabbed it. No spring, no delay.
- **While you hold it**, it is a little smaller, 98%.
- **At the edge** it follows less and less, and comes back when you let go. The end of a list does the same.
- **You can catch it** in the air at any moment.

![A panel dragged past the left edge of the screen. The hand has moved 160 px too far, the panel only 70.](pictures/edge.png)

### Throwing

You throw something to put it somewhere else, or to get rid of it. It never means anything else.

1. When you let go, look at the speed of the last 80 ms.
2. Work out where it would end: its place, plus the distance it would fly in 0.2 seconds.
3. It lands in the allowed place that is nearest to that point, and starts with the speed of your hand.

- A light flick goes to the nearer place. Crossing the screen takes a real throw.
- If you hold still before letting go, it isn't a throw. Then it goes to the nearest place, without a bounce.
- Nothing on the screen shows where it will land. A large dashed line would cover the window below. Inside a panel there is only plain ground behind it, so a dragged box does leave its dashed line.
- It lands without a sound.
- With the keyboard, an arrow moves it to the next place, without a bounce.

![A desktop with the six places drawn as dashed lines. A panel is let go a little left of the middle while it moves up and to the right. A line shows where it would end after 0.2 seconds, and small squares show its path to the nearest place, the upper right corner.](pictures/throw.png)

| You can throw | You can only drag | It stays where it is |
| --- | --- | --- |
| The control center, to another place | Widgets on the wallpaper, they sit on their grid | Quick pop-ups |
| A video in a small window, to another corner | Windows, onto a half or a corner of the screen | The menus of the bar |
| Small windows like the timer, to another corner | Boxes on the board | Questions |
| A notification, to the left or right to get rid of it | | |
| The small picture after a screenshot, to get rid of it | | |

Normal windows, widgets and boxes are only dragged, because you want to place them exactly.

## Square by square

The one movement that belongs only to szatomi. A new picture appears in squares, spreading from where you clicked.

- **Only for four rare moments:** locking and unlocking, startup, changing between light and dark, and a new wallpaper.
- 32 squares fit across the screen. They have no gaps and no corners.
- The further away a square is, the later it appears, with a little chance in it: 72% distance, 28% luck. It takes 575 ms.
- Without a click it spreads from the middle, at startup and when the computer locks itself.
- Nowhere else. Used more often, it would get old within a week.

![The screen in three moments while it changes from light to dark. Dark squares spread from the lower right corner, where the click was.](pictures/squares.png)

## Windows, workspaces and lists

- **Windows** glide to their new places, and a new one grows from 86% of its size.
- **Workspaces** change at once with the keyboard. With three fingers they follow your hand, and you can change your mind halfway.
- **The wheel** moves a list by three rows, as a small thing. A touchpad moves it directly.

## What repeats

Only four things may move without you doing anything: a wait, a live square, dots that follow music, and the screensaver. ASCII follows the pointer.

Everything that moves follows the display's own speed, every frame. If it can't keep up, it doesn't move at all. Sound and picture happen in the same moment.

## When there is less movement

- **Less movement is switched on:** things fade in where they belong, in 150 ms. Nothing travels, grows or bounces, and the four rare moments fade too. What you drag still follows your hand. Music dots, ASCII and the scramble stand still.
- **Power saver mode:** everything is just there.
- Software has to be clear without any movement.

## Slower and faster

Movement can be slow, normal or fast. Slow makes every spring and color take 1.5 times as long, fast 0.67 times.

## How to build it

"How long it feels" is the time until you can't see it move anymore. Divided by 1273 it is the spring's **response** in seconds.

| Spring | Response | Stiffness | Friction |
| --- | --- | --- | --- |
| Small | 0.094 | 4443 | 133 |
| Panel | 0.141 | 1975 | 89 |
| Bounce | 0.141 | 1975 | 64 |
| Throw | 0.236 | 711 | 43 |

- Stiffness is `(2π / response)²` and friction is `4π × damping / response`, with a mass of 1.
- **Quickshell and Qt:** the lines below in a `FrameAnimation`. `Szatomi.springPanel` and the others have the response and the damping. Qt's own `SpringAnimation` uses other units.
- **Websites:** `transition: transform var(--motion-panel)`. That is the shape of the spring. For dragging and throwing you need a script, because CSS doesn't know the speed of a hand.
- **Hyprland:** `values/hyprland.lua` has the springs for windows.
- **Past an edge:** `over × size × 0.55 / (size + 0.55 × over)`, where size is the size of what you drag.

### One frame of a spring

This is exact for a frame of any length, so it moves the same on every display. `x` is the distance to the goal, `v` the speed, `t` the seconds since the last frame, and `w` is `2π / response`.

| | Damping 1 | Damping below 1 |
| --- | --- | --- |
| First | `b = v + w·x`, `e = exp(-w·t)` | `z = damping·w`, `q = w·√(1 - damping²)`, `b = (v + z·x) / q`, `e = exp(-z·t)`, `c = cos(q·t)`, `s = sin(q·t)` |
| New distance | `x₂ = e·(x + b·t)` | `x₂ = e·(x·c + b·s)` |
| New speed | `v₂ = b·e - w·x₂` | `v₂ = e·q·(b·c - x·s) - z·x₂` |

It stands still when it is closer than 0.1 px and slower than 6 px a second.

## Set while writing

- The four rare moments: 32 squares across, 575 ms, and where they start without a click.
- What belongs to "you can only drag" and "it stays" beyond the eight things you sorted.
- Fading in 150 ms is for less movement, and nothing at all is for power saver mode.
- The three questions for something new.
