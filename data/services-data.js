/*
  SLEEPER MANZ — SERVICES CONTENT CONFIGURATION

  HOW TO CHANGE IMAGES
  1. Put your image files in: assets/images/services/
  2. Enter the relative path in the matching "image" field below.
  3. Leave image: "" to keep the original SM placeholder.
  4. Keep the filename and extension exactly the same as the real file.

  WHAT YOU CAN EDIT HERE
  - hero.backgroundImage: optional Services hero artwork (leave blank for gradient)
  - services: add/remove service accordion items, change text and preview images
  - workflow: change the heading, description, four steps and their icons
  - cta.image: replace the artwork in the bottom Let's Make Something Fun panel

  All paths are relative to the website root.
*/
window.SleeperManzServicesConfig = {
  hero: {
    background: "assets/images/services/services-hero-background.png",
    backgroundPosition: "center 39%"
  },

  services: [
    {
      id: "character-design",
      number: "01",
      title: "CHARACTER DESIGN",
      image: "assets/images/services/akh.png",
      imageAlt: "Character design preview",
      imageLabel: "CHARACTER DESIGN PREVIEW",
      description: "Design memorable characters and stylized game assets with strong visual identity.",
      includesTitle: "INCLUDES:",
      includes: [
        "Main Characters",
        "Outfit & Equipment Variations",
        "NPCs",
        "Expression & Pose Sheets",
        "Enemies & Creatures",
        "Character Turnarounds"
      ],
      initiallyOpen: true
    },
    {
      id: "illustration-visual-development",
      number: "02",
      title: "ILLUSTRATION & VISUAL DEVELOPMENT",
      image: "assets/images/services/service-illustration.png",
      imageAlt: "Illustration preview",
      imageLabel: "ILLUSTRATION PREVIEW",
      description: "Creating compelling illustrations, key art, and environments that build immersive worlds.",
      includesTitle: "INCLUDES:",
      includes: [
        "Backgrounds",
        "Buildings & Structures",
        "Locations & Scenes",
        "Environmental Assets",
        "Props",
        "Tilesets"
      ],
      initiallyOpen: false
    },
    {
      id: "animation-motion",
      number: "03",
      title: "ANIMATION & MOTION",
      image: "assets/images/services/service-animation.png",
      imageAlt: "Animation and motion preview",
      imageLabel: "ANIMATION & MOTION PREVIEW",
      description: "Bring characters and visual elements to life through dynamic 2D animation and game-ready rigs.",
      includesTitle: "INCLUDES:",
      includes: [
        "Frame by Frame",
        "In-Game Animation",
        "2D Spine Animation",
        "2D Animation",
        "Motion Animation"
      ],
      initiallyOpen: false
    },
    {
      id: "game-ui-ux",
      number: "04",
      title: "GAME UI/UX DESIGN",
      image: "assets/images/services/service-game-ui.png",
      imageAlt: "Game UI and UX preview",
      imageLabel: "GAME UI/UX PREVIEW",
      description: "Designing intuitive and visually engaging interfaces that improve the overall player experience.",
      includesTitle: "INCLUDES:",
      includes: [
        "HUD & In-Game UI",
        "Menu & Navigation",
        "UI Assets & Icons",
        "Wireframes & Layouts",
        "UX Flow",
        "UI Style Guide"
      ],
      initiallyOpen: false
    },
    {
      id: "game-development",
      number: "05",
      title: "GAME DEVELOPMENT",
      image: "assets/images/services/gg2.png",
      imageAlt: "Game development preview",
      imageLabel: "GAME DEVELOPMENT PREVIEW",
      description: "Supporting game production through technical implementation, gameplay, systems, and collaborative development.",
      includesTitle: "INCLUDES:",
      includes: [
        "Gameplay Prototyping",
        "Core Game Systems",
        "Unity Implementation",
        "Level & Content Integration",
        "Production Support",
        "Interactive Prototypes"
      ],
      initiallyOpen: false
    }
  ],

  workflow: {
    title: "WORKFLOW",
    description: "A clear and collaborative process to turn your ideas into reality.",
    steps: [
      {
        id: "discovery",
        title: "DISCOVERY",
        description: "Understand your goals, needs, and project scope.",
        icon: "assets/discovery-icon.svg",
        iconAlt: "Discovery"
      },
      {
        id: "concept-planning",
        title: "CONCEPT & PLANNING",
        description: "Shape the concept, visual direction, and production plan.",
        icon: "assets/concept-icon.svg",
        iconAlt: "Concept and planning"
      },
      {
        id: "production",
        title: "PRODUCTION",
        description: "Create, iterate, and keep you in the loop.",
        icon: "assets/production-icon.svg",
        iconAlt: "Production"
      },
      {
        id: "delivery",
        title: "DELIVERY",
        description: "Finalize and deliver the agreed results.",
        icon: "assets/delivery-icon.svg",
        iconAlt: "Delivery"
      }
    ]
  },

  cta: {
    image: "assets/images/services/char only 2.png",
    imageAlt: "Sleeper Manz creative artwork"
  }
};
