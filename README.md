# Lantern Skiff — Dawn Courier

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/mrrrph00/lantern-skiff/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/mrrrph00/lantern-skiff/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

An original browser flight game for the make.fun bounty
[Make the best flight game](https://make.fun/bounty/best-flight-game-20261219-1200).
You pilot a small lantern-courier skiff over a dawn archipelago: fly through
the gold lantern rings in order, watch altitude, speed and heading on the HUD,
then land gently on the lit runway before dawn breaks.

## Play

Open `game/index.html` in a desktop browser. No network, no build step.

- Arrow keys / WASD — roll and pitch
- Shift / Ctrl — throttle up / down, B — brake
- C — cockpit / chase camera, P — pause, R — restart
- Mouse hold — steer toward the pointer

Each ring scores +250 and adds 8 seconds. Landing on the runway with at
least 3 lanterns lit scores a delivery bonus. Too fast on the runway means
go around; hills and sea end the flight.

## Screenshots

![Title](screenshots/1-title.jpg)
![Chase view over the archipelago](screenshots/2-chase-rings.jpg)
![Cockpit instruments](screenshots/3-cockpit.jpg)
![Runway approach](screenshots/4-runway.jpg)

## Source

`main.ts` (Node 22) verifies the static game files and prints a summary.
The game itself is hand-drawn canvas vector art in `game/index.html` —
terrain, islands, lighthouses, rings, aircraft and instruments are all
drawn in code, with procedural engine and chime audio.

MIT licensed. Original idea, art, sounds and names.
