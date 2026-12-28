# Sound

Short recordings of real, mechanical things: a switch, a lock, a camera. Quiet, dry, and most are over in a third of a second. No voices and no echo. Only startup has a melody.

## When there is a sound

| Moment | What you hear | File |
| --- | --- | --- |
| A notification | One metal click | `notification.wav` |
| An urgent notification | An old radio switch, twice | `urgent.wav` |
| A timer ending | The hammer of a kitchen timer, four times, a pause, repeated until you stop it or 30 seconds pass | `timer.wav` |
| Taking a screenshot | A camera shutter | `screenshot.wav` |
| Plugging in the charger | A cord pushed into a power supply | `charger.wav` |
| Low battery | A button on a remote control, pressed and released | `low-battery.wav` |
| An external device connecting | A USB plug going in: two clicks, the second one higher | `connecting.wav` |
| An external device disconnecting | The same plug: two clicks, the second one much deeper | `disconnecting.wav` |
| Recording starts | Two buttons of a cassette player, the second one higher | `recording-starts.wav` |
| Recording stops | The same player, the second one lower | `recording-stops.wav` |
| Locking | The lock of a metal briefcase | `locking.wav` |
| Unlocking | Two metal clicks, the second one higher | `unlocking.wav` |
| Startup | A chime: vibraphone bars played with a bow, with two very quiet clicks under it | `startup.wav` |

Nothing else makes a sound: no hover, no button, no error, and nothing that lands after a throw.

![Every sound as a drawing: squares that are higher where the sound is louder.](pictures/sounds.png)

The files are in the `sounds/` folder, and its README names where each one comes from.

**Every external device has these two sounds:** a keyboard, speakers, a USB stick, a MIDI instrument, a display, Bluetooth headphones.

- One thing you plug in is one sound, also a dock with several things in it.
- Nothing is heard for what is built in, for what is already there when you log in, and for what comes back when the computer wakes up.
- Only a Bluetooth device also has a pop-up.

## Choosing a sound

- **Always a recording, never made by a computer.** Clicks can be cut, moved closer together or put in another order, but their pitch stays as it was recorded.
- It has to be free for commercial use without naming anyone (CC0).
- Take the thing itself where there is one: a camera for a screenshot, a plug for a device. Otherwise use a switch, a button or a lock.
- **Moments that belong together share a recording,** like connecting and disconnecting. Something beginning goes up, something ending goes down.
- Two clicks are about 0.2 seconds apart. Only a timer and startup are longer than half a second.
- A new sound is a question for Tomi: find a few and let Tomi choose by ear.

## Loudness

- **All sounds seem equally loud,** also the urgent one. None of them sticks out.
- They are matched by how loud they seem to the ear, not by their peaks: weighted like BS.1770, the average of the loudest 125 ms and the loudest 400 ms is -30 dB.
- A long sound stays level. It doesn't swell, it only fades out at the end.
- In a chime, the mechanical noises are 16 to 20 dB quieter than the notes.
- Never louder than half of the computer's volume.

## Rules

- Everything a sound says is also visible.
- Do not disturb silences everything except a timer and low battery.
- All sounds can be switched off with one setting, and one by one.
- If several things happen at once, only the most important one is heard: low battery, timer, urgent, everything else.

## Set while writing

- The 30 seconds of a timer, its pause of 0.7 seconds, and what do not disturb lets through.
- The exact numbers under Loudness.
