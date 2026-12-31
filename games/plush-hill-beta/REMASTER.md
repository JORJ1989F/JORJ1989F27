# Plush Hill Beta 1.6
A funny survival horror about stuffed animals. Green Hill sewn again from cloth, made from Green Hill 5.2. Produced by Jack Orville Rose Jr

The guide (js/guide.js): your care label, a talking tag in the corner. It always shows what to do now, how, which way and how far, and three other things you can do right there. A floating button marks the thing itself. H asks for something else to do; the journal lists everything and has a Guide me button. It turns red when something is after you. In the menus it stitches gold around the row you came for, and after a death it says what to do next time. It names the right buttons for keyboard, controller or touch. Settings, Play: everything, only what to do now, or off.

The script: rewritten from end to end. Harrow was a toy town with glitter in the well. The hill people are its rejects, they are terrifying, and they are your family. Tick has a secret and so does the laundromat.

Things that happen (js/happen.js, js/happenings.js, js/things.js): sixty-one events that turn up while you are playing, in order from day one to the end. Somebody arrives, something is asked of you, and it goes wrong: the delivery man with the wardrobe, the queue in the woods, the milkman, your own shadow asking for a night off. You choose, and it matters. They are kept in the journal. Eleven of them wait at a place on the map.

Better actions (js/knack.js, js/knacks.js): let go on the gold patch for a neat job and a bonus, chain them, swing the axe in time, teach Tick eight tricks, look again where you have looked, and catch twelve things in the lake that are not fish.

Orrin and the cabin (js/orrin.js, js/additions.js): one of the tall ones has been a tree by your woodpile since May. From day two you can make friends with him in seven steps, and every morning he brings a load of pine, cedar, birch, oak, ash, maple, driftwood or piano wood to a rack by the garden. Mark out any of fifteen additions to the cabin and he fetches what it needs: shutters, gutters, weather vane, porch swing, woodshed, Tick's wing, bell, cold pantry, workshop, bathhouse, smokehouse, sun room, spare room, crow's nest and music room. He helps build, stands guard at night, and says 58 recorded lines.

Look: Seamrippers-style stuffed toys in a quilted valley. Teal and plum trees, corduroy trunks, button creek beds, a dyed sky and a button moon. Rules, places, recipes, builds, speeds and damage are Green Hill's.

Cast: you, a tan bear. Tick, a black and white dog. The mare, with yarn mane. Hill people: the big one is a bear, the tall ones are hares, the little ones are mice, the Mother is a horned ewe. Wren is a cat.

Marjorie: before the lockdown you had a wife, and she was a giraffe. She lived in your house with her neck through the roof. She opens the story, she writes, and she turns up at the end. She is modelled for this game in three plush pieces so that she can bend down to people (js/stage.js, mdl/gbody, gneck, ghead).

Twenty-three new scenes (js/scenes.js, js/shows.js, js/svoice.js): acted, filmed and spoken, 155 recorded lines. In the game twelve of them come in order, night by night, and the others wait at a place: the truck, the hot spring, Station 9, Harrow, the lava tube, the Hollow, your first night out, the first hard winter. Each plays only when nothing is after you, and puts you back exactly where you were. Space skips one. Switch them off in Settings. All of them are in the story film too.

More detail in every cutscene (js/dress.js): the house, the office, the motorway and the truck lot are furnished down to the notes on the fridge. Toys breathe, shift their weight and move their paws when they talk; breath shows in the cold; dust hangs in the light; and a cool edge of light keeps everybody out of the dark. The five chapter openings are now acted films with voices instead of still pictures with captions.

Fifteen short films (js/shorts.js): the whole story, about ninety seconds at a time, cut from the story film and the new scenes. Short films on the title screen plays them live. Open index.html?film=shorts to film them all to MP4 on your own computer: drawn at 480 lines like a real camcorder, with the toys moving twelve times a second like stop motion, and the game's own sound engine playing into the file.

The trailer: trailer.mp4, ninety seconds, on the title screen.

Your paws: stuffed, stubby and furry, with a seam up the arm, a sewn-on patch, suede pads, three claws in black thread, and a red knitted sleeve. They were hands. They are not any more.

The camcorder: the story film now looks like a tape somebody left behind, with a shaky hold, tape noise, a REC display and green night shots. Switch it off with Camcorder at the bottom of the film, or in Settings.

The trailer studio (js/film.js, js/filmlist.js): open index.html?film and your own graphics card films the ninety-second trailer from the real game and hands you the MP4. It never touches your save.

Seven things you should not eat (js/trip.js, js/trips.js, js/tripfx.js): a tea, a mushroom, a leaf, a tin of dust, a berry, some taffy and a toad. All invented. Each takes five minutes, and each changes the whole picture, moves the world itself, bends every sound in the game, plays its own tune, brings its own visitors, talks to you, and gives you four things to do. The guide leads you to all of them. In free roam they are in the pause menu under Season, time and weather. Settings, Play: the full five minutes, gentle, or words and music only. Nothing flashes.

One hundred jumpscares (js/fright.js, js/frights.js): thirteen ways of arriving, a hundred different visitors, about eighty different noises, and a dry word from your label after each. The journal keeps count. Settings, Play: all of them, now and then, or none.

One hundred odd jobs (js/deeds.js, js/oddjobs.js): thirty one strange things standing about in the woods, thirty eight things to do out at the places, and the rest wherever you are. The guide offers the nearest and the most timely; the journal lists every one with a Guide me button. Some of them set off the matching jumpscare a few seconds later.

Watch the whole story (js/tell.js, js/reel.js, js/voice.js, voice/): the entire story as a film of about 28 minutes, in fourteen chapters. It is not a video. The game plays it live, with a cast (js/reel.js holds the script, the staging and every camera move), mouths that move with the recorded voices, captions, a lens that focuses, and seven tunes written for it. Title menu, Watch the whole story: Play in 4K runs at Ultra detail and 3840 by 2160 and puts your own settings back afterwards; or play it at your own settings, or start from any chapter. Add ?story=4k to the address to land on it. It never touches a saved game. Space pauses, the arrows change chapter, C hides captions, M mutes, Escape leaves.

Generate (js/gen.js): before the film, and before you play, everything is downloaded and every scene is drawn once behind a progress screen, at the size it will be shown. That builds all the shaders, textures and shapes ahead of time, so nothing stops to load in the middle. Then it measures the graphics card and picks the largest picture that keeps up (Dynamic resolution has to be on for that when you play or use your own settings). The film downloads its 21 voice and music files first and keeps them in memory. It is done once a visit for each picture setting. Start now skips it, Cancel goes back. Settings, Play, Generate first switches it off for the game; the film has its own Play without generating. It gets the film ready to be drawn live; it does not store a video.

New story in the game (js/kin.js): covered plates on the porch some mornings, twelve of them, each from somebody; a page of neighbors in the journal that fills in as they sign their names; suppers at the long table in the Hollow once there is peace; the things Tick can say once you both know; and Rolfe the Collector, who comes for the rest of the set after you give the boy back, with three ways to answer him. The guide knows about all of it. Saved in the game as kn.

Cut screens: one for each of the five chapters (js/cut.js), using lines from the game's own diary.

Settings: 22 picture, 20 sound, 7 play, 6 comfort. Saves: plushhill-beta.v1 and plushhill-beta.set.

Film checks: every shot was looked at as a still, every chapter was run from end to end without drawing, and every spoken line was checked with speech recognition.

Not tested: a full playthrough to each ending, real phones and controllers, sound by ear, frame rate on a graphics card.
