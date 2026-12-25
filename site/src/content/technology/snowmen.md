---
title: "The Snowmen"
description: "Two animated snowmen having a snowball fight — now over 13,500 RGB pixels."
heroImage: /images/snowmen_hero.jpg
heroImageAlt: "The two pixel snowmen with \"Next Up Buddy the Elf\" on the grid between them, and the right snowman turned into Buddy the Elf"
cardImage: /images/snowmen_card.jpg
order: 2
navGroup: 1
videos:
  - id: "izzHneju8KY"
    title: "2026"
  - id: "qfDxBuERiq4"
    title: "2026 Midnight Truce (Christmas Eve Countdown)"
  - id: "0W53e9QcRPk"
    title: "2020 (Voter Selectable)"
  - id: "GPOL_nibIAU"
    title: "2019 (all pixels)"
  - id: "PEzZA8v5mrQ"
    title: "2019 Daytime"
  - id: "YY1jnphglgw"
    title: "2012 (Original)"
  - id: "WD2kRBD6h4U"
    title: "2010 (Original)"
  - id: "Z6t6t1zBcxU"
    title: "2008 (Original)"
    thumb: https://img.youtube.com/vi/Z6t6t1zBcxU/hqdefault.jpg
photos:
  - src: "christmas/2016/snowman_card.jpg"
    caption: "Thank You Letter"
    thumb: "christmas/2016/snowman_card_thumb.jpg"
  - src: "christmas/2019/Snowman_Day/day1.jpg"
    caption: "Daytime"
    thumb: "christmas/2019/Snowman_Day/thumbnails/day1.jpg"
  - src: "christmas/2019/Snowman_Day/day2.jpg"
    caption: "Snowmen Grid"
    thumb: "christmas/2019/Snowman_Day/thumbnails/day2.jpg"
  - src: "christmas/2019/Snowman_Day/day3.jpg"
    caption: "Snowmen + Splash"
    thumb: "christmas/2019/Snowman_Day/thumbnails/day3.jpg"
  - src: "christmas/2019/Snowman_Day/day4.jpg"
    caption: "Daytime"
    thumb: "christmas/2019/Snowman_Day/thumbnails/day4.jpg"
  - src: "christmas/2019/Snowman_Day/day5.jpg"
    caption: "Falcon F16 controller in weatherproof enclosure mounted on the snowman frame"
    thumb: "christmas/2019/Snowman_Day/thumbnails/day5.jpg"
  - src: "christmas/2019/snowman_basement.jpg"
    caption: "Construction"
    thumb: "christmas/2019/snowman_basement_120.jpg"
  - src: "christmas/2019/snowmen_close.jpg"
    caption: "Pixels Up Close"
    thumb: "christmas/2019/snowmen_close_120.jpg"
  - src: "christmas/snowmen/IMG_1141.JPG"
    caption: "Original snowmen wire frames during daytime setup"
    thumb: "christmas/snowmen/thumb_IMG_1141.JPG"
  - src: "christmas/snowmen/IMG_2445.JPG"
    caption: "Emily showing the size of the snowmen"
    thumb: "christmas/snowmen/thumb_IMG_2445.JPG"
  - src: "christmas/2002/2002_snowman_3.jpg"
    caption: "Original snowman lit up — rope light body and face, 2002"
    thumb: "christmas/2002/_2002_snowman_3.jpg"
  - src: "christmas/2002/2002_snowman_4.jpg"
    caption: "Arm back to throw — original snowman animation"
    thumb: "christmas/2002/_2002_snowman_4.jpg"
  - src: "christmas/2002/2002_snowman_5.jpg"
    caption: "Arm extended forward — original snowman animation"
    thumb: "christmas/2002/_2002_snowman_5.jpg"
  - src: "christmas/2002/2002_snowman_6.jpg"
    caption: "Snowball splat on the face — original snowman animation"
    thumb: "christmas/2002/_2002_snowman_6.jpg"
sectionSidebars:
  - heading: "Digital Version (2019–present)"
    photoIndices: [6, 1, 2]
    maxPhotos: 3
  - heading: "Original Version (2002–2018)"
    photoIndices: [8, 9, 10, 11]
    maxPhotos: 4
---

The snowmen were added to our display in [2002](/christmas/2002/). The idea came after seeing a video by Drew Heckman of two snowmen having a snowball fight. By [2017](/christmas/2017/), the snowmen were getting rather old and hard to maintain. We initially attempted to fully retire them that year, but after a few requests from the local neighborhood children, we brought them back for the end of 2017 to the delight of the neighborhood kids. Knowing they could not survive another season, we fully rebuilt them in newer technology for [2019](/christmas/2019/).

## Digital Version (2019–present)
During [2019](/christmas/2019/), we completely redesigned the snowmen from the ground up. The snowmen are now made of 5 different [pixel grids](/technology/dmx/) for a total of 13,538 RGB pixels: one 47 × 95 grid for each snowman, one 24 × 48 "splash" grid beside each snowman for snowballs hitting the ground, and a 96 × 24 grid across the top for snowballs in flight, making [the snowman](https://www.youtube.com/watch?v=GPOL_nibIAU) the single largest element in our display until the tunnel was introduced in 2022. In an attempt to balance cost and quality, the bodies of the snowman have pixels separated by 1" while the other parts of the display use 2" spacing. The snowman leverages 5 volt pixels, about 13 power supplies, and a dedicated Falcon F16v3 controller.

A [custom Linux program](https://github.com/ghormann/GregsLights) controls the snowman along with the clock, drawing every frame live and sending it to the controller over [E1.31](/technology/dmx/) (99 universes). The grids are held up by 1" galvanized pipe and numerous guy wires, with a pulley system to move the grids into position on the frame.

These new snowmen are more flexible than the original design. You see better arm and snowball movement, hats that can be knocked off, the ability to stick multiple snowballs on the nose or on the ground, and a neat "duck the snowball" trick. Every so often, one of them has had enough and pulls out a big cannon to fire a massive snowball at the other.

For [2020](/christmas/2020/) we gave the snowman a new ability: viewers can vote on our [voting website](/technology/voting/) for one of 7 different characters to take the place of the snowman on the right. The next time he gets knocked out by the big snowball, the character with the most votes takes his place and voting starts over. Nothing like throwing a snowball at Hans Gruber during the Holiday season!  In the years since 2020, we've been adding new characters (usually 1-2 per year), and there are now 16 to choose from. The newest additions for [2026](/christmas/2026/) are the Grinch, a Minion, and the Gingerbread Man.

For [2026](/christmas/2026/) the characters also got their own personalities. When a character arrives, its catchphrase scrolls across the sky grid ("Bello!" for the Minion, "Good grief!" for Charlie Brown, "Gotta go fast!" for Sonic). Many characters also have a signature move. The Grinch steals the left snowman's hat and keeps it, Buddy the Elf eats every snowball thrown at him, Sonic zooms off and runs around the yard, Tails flies up out of sight and floats back down, and Clark Griswold plugs in 25,000 twinkle lights on the left snowman (and the garage, too). Most characters are still pictures, which means they can't throw snowballs back. The Minion, Red Among Us, Tails, and the Gingerbread Man are instead drawn live in code, so they can throw, duck, and do every move the snowman can.

## Original Version (2002–2018)

The original snowmen were built without wire-frame welding. Instead, the construction used:

- ½" galvanized pipe
- Wire fence (2" × 3" spacing)
- Wire cloth with ½" holes to hold the lights
- Zip ties
- Rope light
- Mini lights (35 and 50 count)
- A crazy amount of hot glue

The snowmen were really just two pieces of galvanized pipe with 4 feet (1.22 m) of wire fence between them. For the face and arms where more density was needed, wire cloth was added on top of the wire fencing for more precise light placement.

These snowmen only required 14 circuits to produce "animation" — important at the time since our display used the [320 controller](/technology/parallel-320/) with limited circuits. It worked by lighting up different sets of lights (representing different arm and snowball positions) in specific orders to give the impression of motion. Each snowman had 7 circuits:

1. Arm back to throw
2. Arm forward to throw
3. "Splat" in the face
4. "Splat" on the ground
5. Upper snowball on the nearest pipe
6. Lower snowball on the nearest pipe
7. Snowball in the middle pipe

The body (rope light) and face (mini lights) were static lights that were always powered.

*Note: Most pictures of the original snowmen were taken before the mini-light cords were covered in black electrical tape to prevent them from being seen. After this tape was added, the wires were not visible at night.*
