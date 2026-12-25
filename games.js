// Everything the shop and the boxes say. One payment unlocks every game; the ones marked `free` cost nothing.
// Paste full itch.io page addresses here.
// UNLOCK is the paid page with everything on it. Each free game has its own page in `get`.
// While an address is empty the shop says so instead of showing a button.
const UNLOCK = "";
const PRICE = "$5";
const GAMES = [
  {
    id: "lucky-9-deli", scenes: ["The deli lit up at night", "A customer at the counter", "The deli cat"], title: "Lucky 9 Deli", lines: ["Lucky 9", "Deli"],
    font: "Bungee", size: 148, ink: "#ffe9c9", glow: "0 0 34px #ff3b2f, 0 0 8px #ff3b2f", spine: "#b3201c", back: "#171a2c", accent: "#ff5a45",
    art: "deli-cover.png", focus: "46% 50%", fade: "#0a0e1c", drop: 60,
    tag: "You know the regulars. Some nights, something comes in wearing one of them.",
    text: "You work the overnight shift at a corner deli in Brooklyn. You know the faces, the orders, how they talk. If something is off, tell them you're closed.",
    points: ["Five nights and five endings", "Make the sandwiches, check the notebook, watch the cat", "Ten hidden subway tokens"],
    shots: ["customer.jpg", "cat.jpg", "avenue.jpg"],
    kind: "First-person horror", players: "1 player", runs: "Windows and Mac", warn: "Distorted faces, sudden sounds and flickering lights.",
  },
  {
    id: "hold-hallow-street", scenes: ["The dead on 9th Avenue", "A crowd closing in", "A blast on the avenue"], title: "Hold Hallow Street", lines: ["Hold", "Hallow", "Street"],
    font: "Rubik Dirt", size: 150, ink: "#ffd23f", glow: "0 6px 0 #2a0b06", spine: "#d8a413", spineInk: "#26100a", back: "#2a0f0b", accent: "#ffd23f",
    art: "hold-cover.png", focus: "56% 50%", fade: "#2b1312", drop: 210,
    tag: "The block has turned. Your neighbours haven't.",
    text: "One Brooklyn block, overrun. Grab whatever the deli has, hold the corner, and get the living out before sunrise. Try not to shoot them.",
    points: ["Six chapters, from the deli door to the last bus out", "Eight weapons, including a seltzer siphon and a deli slicer", "Nine neighbours to save, and an ending that depends on them"],
    shots: ["crowd.jpg", "blast.jpg", "landlord.jpg"],
    kind: "First-person survival", players: "1 player", runs: "Windows and Mac", warn: "Zombies, blood, shooting, sudden sounds and flashing lights.",
  },
  {
    id: "nettlewick", scenes: ["Meeting the elephant", "A frightened red panda", "Following paw prints in the storm"], title: "Nettlewick", lines: ["Nettle", "wick"],
    font: "Grandstander", size: 226, ink: "#fffbe8", glow: "0 9px 0 #2f6b3a", spine: "#3f8a4a", back: "#1f4a30", accent: "#ffd166",
    art: "nettle-tall.png", focus: "50% 100%", fade: "#6f9fd0", drop: 190,
    tag: "You have inherited a zoo. The animals have been trying to tell you something.",
    text: "Feed, muck out, play, and learn to read the animals. A red panda on its hind legs is frightened, not cute. Get it right and they start to trust you.",
    points: ["Eight kinds of animal, each with its own body language", "Build better homes, learn skills, fill the journal", "A story in 14 parts, then a zoo that stays open"],
    shots: ["nettle-elephant.jpg", "nettle-panda.jpg", "nettle-storm.jpg"],
    kind: "Zookeeping RPG", players: "1 player", runs: "Mac with Apple Silicon", warn: "One stormy night with lightning flashes.",
  },
  {
    id: "long-final", scenes: ["Heading for the volcano island", "On approach, from the pilot's seat", "Flying home at dusk"], title: "Long Final", lines: ["Long", "Final"],
    font: "Righteous", size: 214, ink: "#fff7e6", glow: "0 6px 0 #e8743b", spine: "#e8743b", back: "#17404f", accent: "#ffb27a",
    art: "long-final/title.png", focus: "79% 100%", fade: "#5f7096", drop: 130,
    tag: "Five airfields. One small plane. Bring it down gently.",
    text: "Learn to fly a light aircraft around a chain of islands, from your first takeoff to an engine failure at dusk. The air is modelled along the wings, so crosswinds, stalls and good landings all feel earned.",
    points: ["Six flights with an instructor in your ear", "Free flight: pick the airfield, the hour and the wind", "Easy flying to start, and Real when you're ready"],
    shots: ["long-final/title.png", "long-final/final.png", "long-final/dusk.png"],
    kind: "Flight simulator", players: "1 player", runs: "Mac with Apple Silicon", warn: "",
  },
  {
    id: "tow-row", scenes: ["Three tugboats towing cargo", "A tow in the cove", "The end of a round"], title: "Tow Row", lines: ["Tow", "Row"], free: true, get: "",
    font: "Lilita One", size: 262, ink: "#ffffff", glow: "0 10px 0 #d8372f", spine: "#e4483d", back: "#0f5f86", accent: "#ffcf3a",
    art: "tow-tall.png", focus: "50% 100%", fade: "#74b9de", drop: 130,
    tag: "Hook it. Tow it. Ram whoever has more.",
    text: "Four tugboats, one cove, not enough cargo. Tow crates home to your dock, and boost into anyone doing better than you.",
    points: ["Two and a half minute rounds", "Play friends on the same network, or the computer", "One treasure chest at a time, and everyone wants it"],
    shots: ["tow-wide.png", "join.png", "end.png"],
    kind: "Boat brawl", players: "1 to 4 players", runs: "Mac with Apple Silicon", warn: "",
  },
  {
    id: "small-mercies", scenes: ["Medicine by the windmill", "A lantern run at dusk", "The storm at 3 a.m."], title: "Small Mercies", lines: ["Small", "Mercies"], free: true, get: "",
    font: "Caprasimo", size: 190, ink: "#fff6e2", glow: "0 5px 26px #1d3a2399", spine: "#ee8f2b", spineInk: "#2b1a08", back: "#23472f", accent: "#ffb04d",
    art: "sm-tall/river.png", focus: "50% 100%", fade: "#33525c", drop: 70,
    tag: "The storm took the bridge. The valley has one drone.",
    text: "Carry medicine, eggs and lanterns across a mountain valley, on a line that swings. Fly smoothly, watch the wind, and set it down softly.",
    points: ["Six jobs, from a clear morning to a storm at 3 a.m.", "Free flight in any weather", "Keyboard, mouse or gamepad"],
    shots: ["sm-wide/river.png", "sm-wide/dusk.png", "sm-wide/storm.png"],
    kind: "Flying and delivering", players: "1 player", runs: "Mac with Apple Silicon", warn: "",
  },
];

// Browser games, one box each. `url` is the game's itch.io page. The box art is boxes/<id>-art.jpg.
const BROWSER = [
  { id: "frostline", title: "Frostline", url: "https://yksanjo1.itch.io/frostline", color: "#1d3346", ink: "#eaf4ff" },
  { id: "night-train-to-tokushima", title: "Night Train to Tokushima", url: "https://yksanjo1.itch.io/night-train-to-tokushima", color: "#3a1c14", ink: "#f4e9d6" },
  { id: "east-village-roof", title: "East Village Roof", url: "https://yksanjo1.itch.io/east-village-roof", color: "#3b2a55", ink: "#fff3e4" },
  { id: "clinton-street-records", title: "Clinton Street Records", url: "https://yksanjo1.itch.io/clinton-street-records", color: "#fff4e4", ink: "#1f46a3" },
  { id: "homegame-hat-shop", title: "Homegame Hat Shop", url: "https://yksanjo1.itch.io/homegame-hat-shop", color: "#c4242b", ink: "#ffffff" },
  { id: "the-pastrami-cutter", title: "The Pastrami Cutter", url: "https://yksanjo1.itch.io/the-pastrami-cutter", color: "#1d1710", ink: "#ffe2a0" },
  { id: "royalty-router", title: "Royalty Router", url: "https://yksanjo1.itch.io/royalty-router", color: "#0d1712", ink: "#2ee59d" },
  { id: "sync-sprint", title: "Sync Sprint", url: "https://yksanjo1.itch.io/sync-sprint", color: "#120d1c", ink: "#ff6ab3" },
  { id: "tokyo-license-scout", title: "Tokyo License Scout", url: "https://yksanjo1.itch.io/tokyo-license-scout", color: "#14111f", ink: "#ff8a8a" },
  { id: "label-tycoon", title: "Label Tycoon", url: "https://yksanjo1.itch.io/label-tycoon", color: "#12141a", ink: "#f0b429" },
  { id: "deal-closer", title: "Deal Closer", url: "https://yksanjo1.itch.io/deal-closer", color: "#0f1220", ink: "#4cc2ff" },
  { id: "rift-radio", title: "Rift Radio", url: "https://yksanjo1.itch.io/rift-radio", color: "#0c0b1e", ink: "#8ff5e0" },
  { id: "tailchase", title: "Tailchase", url: "https://yksanjo1.itch.io/tailchase", color: "#1c4f7c", ink: "#ffb266" },
  { id: "blender-bevy-playground", title: "Blender + Bevy Playground", url: "https://yksanjo1.itch.io/blender-bevy-playground", color: "#1a1f2e", ink: "#ffc83d" },
  { id: "deadstock-hunter", title: "Deadstock Hunter", url: "https://yksanjo1.itch.io/deadstock-hunter", color: "#0e0e12", ink: "#f5c542" },
  { id: "skyhook", title: "Skyhook", url: "https://yksanjo1.itch.io/skyhook", color: "#231338", ink: "#4ff0d8" },
  { id: "lantern-river", title: "Lantern River", url: "https://yksanjo1.itch.io/lantern-river", color: "#26305c", ink: "#ffe9a8" },
  { id: "side-b", title: "Side B", url: "https://yksanjo1.itch.io/side-b", color: "#2a1a22", ink: "#ffd27a" },
  { id: "four-little-worlds", title: "Four Little Worlds", url: "https://yksanjo1.itch.io/four-little-worlds", color: "#1f6f6b", ink: "#fff6e4" },
  { id: "rolling-boil", title: "Rolling Boil", url: "https://yksanjo1.itch.io/rolling-boil", color: "#5a1a1a", ink: "#ffc46c" },
  { id: "allen-street-range", title: "Allen Street Range", url: "https://yksanjo1.itch.io/allen-street-range", color: "#241a2e", ink: "#ffc46c" },
  { id: "crumb-circuit", title: "Crumb Circuit", url: "https://yksanjo1.itch.io/crumb-circuit", color: "#2f6b78", ink: "#ffe9a8" },
];
