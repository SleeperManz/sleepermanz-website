/*
  SLEEPER MANZ — HOME CONTENT CONFIGURATION

  IMAGE GUIDE
  - Copy image files into the matching assets/images/ folder.
  - Enter the relative path in the image/cover/avatar/gallery field.
  - Leave a field as "" to keep the existing built-in placeholder style.
  - Add/remove objects in each array to control how many items appear.

  HOME SECTIONS
  1. hero.slides  = Home hero slideshow
  2. games        = Our Games cards and each game's modal gallery
  3. specialization = Numbered studio focus points (text only)
  4. skills         = Our Skills image cards
     Each skill image belongs to its matching id (game-art, illustration,
     animation, game-development). Reordering items will not swap images.
     Example: image: "assets/images/home/002%20Skills/game-art.png"
  5. team           = Meet Our Team portraits
*/
window.SleeperManzHomeConfig = {
  hero: {
    autoplay: true,
    interval: 5000,
    transition: "fade",
    slides: [
      { image: "assets/images/home/hero-01.webp", alt: "Home hero artwork 1" },
      { image: "assets/images/home/hero-02.webp", alt: "Home hero artwork 2" },
      { image: "assets/images/home/hero-03.webp", alt: "Home hero artwork 3" }
    ]
  },

  games: [
    
    {
      id: "feather-rogue",
      title: "Feather Rogue",
      status: "In Dev",
      statusType: "dev",
      tags: ["Turn Base", "Cards", "Roguelike"],
      description: "A tactical card roguelike where elemental reactions shape every encounter.",
      cover: "assets/images/home/001 Game/002 Feather Rogue/0 Cover FR.png",
      coverClass: "pink",
      gallery: ["assets/images/home/001 Game/002 Feather Rogue/ss_6f663fcdbea46b12525fd3f6e291f73b94d1a93d.1920x1080.jpg", "assets/images/home/001 Game/002 Feather Rogue/ss_790c7c8991a3de7e72c24129475465782ea2990e.1920x1080.jpg", "assets/images/home/001 Game/002 Feather Rogue/ss_76595503f80c864f64417d751921d32e9a0314c1.1920x1080.jpg"]
    },
    {
      id: "harvestbound",
      title: "Harvestbound",
      status: "In Dev",
      statusType: "dev",
      tags: ["Roguelike", "Action", "Fantasy"],
      description: "A colorful puzzle experience built around flow, shape, and satisfying problem-solving.",
      cover: "assets/images/home/001 Game/007 Harvestbond/0 Cover Harvestbound.png",
      coverClass: "",
      gallery: ["assets/images/home/001 Game/007 Harvestbond/Movie_003_-_frame_at_0m0s.jpg", "assets/images/home/001 Game/007 Harvestbond/Movie_003_-_frame_at_0m0s.jpg", "assets/images/home/001 Game/007 Harvestbond/Movie_003_-_frame_at_0m10s.jpg", "assets/images/home/001 Game/007 Harvestbond/Movie_003_-_frame_at_0m53s.jpg", "assets/images/home/001 Game/007 Harvestbond/Movie_003_-_frame_at_1m37s.jpg"]
    },
    {
      id: "lets-open",
      title: "Let's Open",
      status: "In Dev",
      statusType: "dev",
      tags: ["Casual", "Adventure", "Indie"],
      description: "A playful game concept about discovery, curiosity, and unexpected surprises.",
      cover: "assets/images/home/001 Game/003 Let's Open/0 Cover Let's Open.png",
      coverClass: "orange",
      gallery: ["assets/images/home/001 Game/003 Let's Open/03Xqxs.jpg", "assets/images/home/001 Game/003 Let's Open/Mockup-01.png", "assets/images/home/001 Game/003 Let's Open/Mockup-03.png"]
    },
    {
      id: "block-flow",
      title: "Block Flow",
      status: "In Dev",
      statusType: "dev",
      tags: ["Puzzle", "Casual", "Indie"],
      description: "A colorful puzzle experience built around flow, shape, and satisfying problem-solving.",
      cover: "assets/images/home/001 Game/001 Block Flow/0 Cover Block Flow.png",
      coverClass: "",
      gallery: ["assets/images/home/001 Game/001 Block Flow/Banner_Game-SS-03.png", "assets/images/home/001 Game/001 Block Flow/Image Sequence (4).jpg", "assets/images/home/001 Game/001 Block Flow/Image Sequence (3).jpg", "assets/images/home/001 Game/001 Block Flow/Image Sequence (5).jpg", "assets/images/home/001 Game/001 Block Flow/Image Sequence (2).jpg"]
    },
    {
      id: "last-hope-emily",
      title: "Last Hope: Emily",
      status: "On Hold",
      statusType: "hold",
      tags: ["Adventure", "Story", "2D"],
      description: "A character-driven adventure with a mysterious world and emotional stakes.",
      cover: "assets/images/home/001 Game/004 Last Hope Emily/0 Cover Emily.png",
      coverClass: "blue",
      gallery: []
    },
    {
      id: "last-bell",
      title: "Last Bell",
      status: "Prototype",
      statusType: "demo",
      tags: ["Management", "Strategy", "Simulation"],
      description: "A school-life management concept with rivalries, gangs, and strategy.",
      cover: "assets/images/home/001 Game/005 Last Bell/0 Cover Last Bell.png",
      coverClass: "pink",
      gallery: []
    },
    {
      id: "hand-royal",
      title: "Hand Royal",
      status: "On Hold",
      statusType: "hold",
      tags: ["Strategy", "Casual", "Indie"],
      description: "A light-hearted strategy game concept with a distinctive cast and style.",
      cover: "assets/images/home/001 Game/006 Hand Royal/0 Cover Hand Royal.png",
      coverClass: "gold",
      gallery: []
    }
  ],

  specialization: [
    {
      id: "character-driven-games",
      title: "Character-Driven Games",
      description: "Creating playful game experiences with expressive characters and memorable identities."
    },
    {
      id: "2d-art-animation",
      title: "2D Art & Animation",
      description: "Stylized characters, environments, UI and gameplay animation."
    },
    {
      id: "indie-game-development",
      title: "Indie Game Development",
      description: "Small-to-mid scale games focused on strong gameplay identity."
    },
    {
      id: "prototyping",
      title: "Prototyping",
      description: "Turning game ideas into playable prototypes."
    }
  ],

  skills: [
    {
      id: "game-art",
      title: "Game Art",
      description: "Character Design, Environment, Concept Art",
      image: "assets/images/home/002 Skills/game-art.png",
      visualClass: ""
    },
    {
      id: "illustration",
      title: "Illustration",
      description: "Digital Illustration, Key Visual, Promotional Art",
      image: "assets/images/home/002 Skills/Illustration.png",
      visualClass: "alt"
    },
    {
      id: "animation",
      title: "Animation",
      description: "2D Animation, Spine, Motion Graphics",
      image: "assets/images/home/002 Skills/Animation.png",
      visualClass: "grey"
    },
    {
      id: "game-development",
      title: "Game Development",
      description: "Gameplay, Game Systems, Prototyping",
      image: "assets/images/home/002 Skills/game dev.png",
      visualClass: "blue"
    }
  ],

  team: [
    { id: "nal", name: "Nai", role: "Team Lead", avatar: "assets/images/home/003 About Us/nai2.jpg" },
    { id: "mel", name: "Mel", role: "Lead Artist", avatar: "assets/images/home/003 About Us/mel.jpg" },
    { id: "dhaf", name: "Dhaf", role: "Programmer", avatar: "assets/images/home/003 About Us/oyek3.jpg" },
    { id: "sav", name: "Sav", role: "Animator", avatar: "assets/images/home/003 About Us/sava.jpg" },
    { id: "may", name: "May", role: "Artist", avatar: "assets/images/home/003 About Us/may.png" },
    { id: "gus", name: "Gus", role: "Animator", avatar: "assets/images/home/003 About Us/naogus.png" },
    { id: "afi", name: "Afi", role: "Animator", avatar: "assets/images/home/003 About Us/khadafi.jpg" }
  ]
};
