# JORJ1989F27: Plush Hill

**Plush Hill: One Too Many** (version 1.0). The frightening one, in two halves: a children’s home with thirteen beds and a Night Nurse who always counts one too many, and then the same house eighty years after Plush Hill, when everybody has been put to bed. https://jorj1989f.github.io/JORJ1989F27/games/plush-hill-one-too-many/index.html

**Plush Hill: Two Weeks** (version 0.4). A whole new game set before the cabin: fourteen days, a cloth city, giant moths, a truck, and a giraffe. https://jorj1989f.github.io/JORJ1989F27/games/plush-hill-two-weeks/index.html

**Plush Hill Beta** (version 1.6). A funny survival horror in a world of stuffed animals. Survive, craft and hide from the plush hill people, with a talking care label that tells you what to do the whole time.

**Watch the whole story:** the entire story as a film of about 24 minutes, in 4K, played live by the toys and told by a recorded British narrator. Choose it on the title page, or open https://jorj1989f.github.io/JORJ1989F27/games/plush-hill-beta/?story=4k

Play: https://jorj1989f.github.io/JORJ1989F27/games/plush-hill-beta/

Produced by Jack Orville Rose Jr

## The play box, 4K and the F10 menu

Every game page here loads `games/shared/screen.js` first. It starts the game in a box half as wide and half as high as the screen, sets the picture to 4K detail (full screen is 3840 x 2160, the box is its share of that), and lowers the detail by itself if a game runs slow. Phones and tablets fill the screen and keep the game's own detail.

**Big picture** (fills the window) and **Full screen** are buttons under the box, in the top right corner when there is no box, and Alt+Enter works everywhere. A game with its own box tells `screen.js` about it through `window.Box` (`set()` with either `third` or `mode`).

Press F10, or the button under the box, for the options menu (`games/shared/options.js`): more than 200 settings that work in every game. They cover game speed (slow motion to 8x, pause, frame by frame), shaders and filters (2x to 12x upscaling, SuperEagle, 2xSaI, xBR, CRT screens, palettes, art styles; `games/shared/shaders.js`), world mods for 3D games, sound, key and controller remapping, turbo, on-screen readouts, pictures, video recording and presets. Everything starts as the game was made.

Save states are in the same menu: they keep the game's saved progress in slots in your browser, and can be exported to a file and imported again, for one game or for all of them. Loading one restarts the game from that progress.

Adding a game: put `<script src="../shared/screen.js" data-game="folder-name"></script>` straight after `<head>`.
