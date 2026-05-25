/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Habitat, Badge, QuizQuestion } from "../types";

export const HABITATS: Habitat[] = [
  {
    id: "arctic",
    name: "Chilly Arctic",
    icon: "❄️",
    bannerColor: "bg-blue-50 border-blue-200",
    textColor: "text-blue-800",
    accentColor: "blue",
    continent: "North / South Poles",
    description: "Welcome to the freezing top of the world! It is covered in thick snow and ice, with icy cold oceans. Animals here need special white camouflage coats and high-fat layers to stay cozy and warm.",
    animals: [
      {
        id: "polar_bear",
        name: "Polar Bear",
        scientificName: "Ursus maritimus",
        icon: "🐻‍❄️",
        funFact: "Even though their fur looks white, it is actually clear and hollow! Their skin underneath is deep black to absorb heat.",
        adaptations: [
          "Hollow transparent fur that traps warm sunlight",
          "Thick 4-inch layer of blubber (fat) to seal in body heat",
          "Wide webbed paws that act like snowshoes and swimming paddles"
        ],
        diet: "Carnivore",
        favoriteFood: "Seals and fish",
        conservationStatus: "Vulnerable"
      },
      {
        id: "arctic_fox",
        name: "Arctic Fox",
        scientificName: "Vulpes lagopus",
        icon: "🦊",
        funFact: "Their fluffy tails are like warm blankets! They wrap them fully around their snout and paws to sleep snuggly in freezing blizzards.",
        adaptations: [
          "Super thick coat that changes color from brown in summer to snow-white in winter",
          "Compact rounded body and small ears to prevent heat from escaping",
          "Hairy sole-pads on paws that prevent slipping on sheet ice"
        ],
        diet: "Carnivore",
        favoriteFood: "Lemmings and seabird eggs",
        conservationStatus: "Least Concern"
      },
      {
        id: "snowy_owl",
        name: "Snowy Owl",
        scientificName: "Bubo scandiacus",
        icon: "🦉",
        funFact: "Unlike most owls, Snowy Owls are awake during the bright daytime! This is super handy when the Arctic summer sun never sets.",
        adaptations: [
          "Exquisite funnel-shaped facial feathers that direct soft sounds to ears",
          "Densely feathered paws that act like insulated slippers",
          "Silent wing structures enabling stealth hunting"
        ],
        diet: "Carnivore",
        favoriteFood: "Mice, voles, and fish",
        conservationStatus: "Vulnerable"
      }
    ]
  },
  {
    id: "rainforest",
    name: "Lush Rainforest",
    icon: "🌴",
    bannerColor: "bg-emerald-50 border-emerald-200",
    textColor: "text-emerald-800",
    accentColor: "emerald",
    continent: "South America & Africa",
    description: "Discover the warm, wet, and incredibly busy layers of the rainforest canopy! Here it rains almost every single day, and plants grow so close together that animals must climb, camouflage, or mimic colors to survive.",
    animals: [
      {
        id: "jaguar",
        name: "Jaguar",
        scientificName: "Panthera onca",
        icon: "🐆",
        funFact: "Jaguars are stellar swimmers! They love to splash, play, and hunt in rivers like giant water-loving housecats.",
        adaptations: [
          "Beautiful spotted rosette coat that mimics dappled rainforest light",
          "Incredibly muscular shoulders for climbing tall hardwood trunks",
          "Super strong jaw structure capable of cracking open turtle shells"
        ],
        diet: "Carnivore",
        favoriteFood: "Fish, tapirs, and turtles",
        conservationStatus: "Near Threatened"
      },
      {
        id: "toucan",
        name: "Toco Toucan",
        scientificName: "Ramphastos toco",
        icon: "🦤",
        funFact: "Toucans sleep by curling into a cozy ball and tucking their massive beak entirely under their wings to save space and stay warm.",
        adaptations: [
          "Giant, colorful hollow bill that can regulate body heat like a radiator",
          "Zygodactyl feet (two toes pointing forward, two back) for gripping canopy branches",
          "Short, strong wings to navigate dense foliage layers"
        ],
        diet: "Omnivore",
        favoriteFood: "Berries, figs, and insects",
        conservationStatus: "Least Concern"
      },
      {
        id: "sloth",
        name: "Three-Toed Sloth",
        scientificName: "Bradypus tridactylus",
        icon: "🦥",
        funFact: "Sloths crawl so slowly that tiny green algae actually grows inside their fur, creating direct organic camouflage among the leaves!",
        adaptations: [
          "Curved 3-inch talons that let them hang effortlessly without burning muscle energy",
          "Extra long neck vertebrae allowing them to swivel their heads 270 degrees to look around",
          "One of the slowest metabolisms on Earth, requiring very little food to survive"
        ],
        diet: "Herbivore",
        favoriteFood: "Cecropia tree leaves",
        conservationStatus: "Least Concern"
      }
    ]
  },
  {
    id: "desert",
    name: "Sunny Desert",
    icon: "🌵",
    bannerColor: "bg-amber-50 border-amber-200",
    textColor: "text-amber-800",
    accentColor: "amber",
    continent: "Africa & Asia",
    description: "Step into the hot, sandy, dry world of the dunes! Water is incredibly rare here, and daytime is sizzling hot while nights get freezing cold. Desert survivors have unique ways of staying cool, storing food, and saving precious drinking water.",
    animals: [
      {
        id: "camel",
        name: "Bactrian Camel",
        scientificName: "Camelus bactrianus",
        icon: "🐫",
        funFact: "Camels don't store water in their humps! They store fat, which they burn for strength and nourishment during long travels through hot sand.",
        adaptations: [
          "Double row of ultra-long eyelashes and sealable nostrils to block blowing sand",
          "Thick leathery lips that can chew thorny, sharp cacti without pain",
          "Capable of drinking up to 30 gallons of water in just 10 minutes"
        ],
        diet: "Herbivore",
        favoriteFood: "Dry desert shrubs and grasses",
        conservationStatus: "Critically Endangered"
      },
      {
        id: "fennec_fox",
        name: "Fennec Fox",
        scientificName: "Vulpes zerda",
        icon: "🦊",
        funFact: "Fennec foxes have built-in fur socks! Their paws are covered in thick hair to protect them from burning on sizzling dunes.",
        adaptations: [
          "Gigantic 6-inch ears that radiate body heat to keep them cool",
          "Superb hearing capable of tracking beetles crawling deep underground",
          "Pale sandy coat that blends with dunes and reflects hot sunlight"
        ],
        diet: "Omnivore",
        favoriteFood: "Beetles, small lizards, and desert tubers",
        conservationStatus: "Least Concern"
      },
      {
        id: "gila_monster",
        name: "Gila Monster",
        scientificName: "Heloderma suspectum",
        icon: "🦎",
        funFact: "Gila Monsters store water and fatty energy directly in their tails! They can go up to a whole year without eating once.",
        adaptations: [
          "Spend 90% of their lives hiding in cool underground burrows and cracks",
          "Beaded, highly armored pink-and-black skin that warms up quickly in the morning",
          "Using their fork-like tongue to smell and navigate their desert surroundings"
        ],
        diet: "Carnivore",
        favoriteFood: "Eggs, baby rabbits, and mice",
        conservationStatus: "Near Threatened"
      }
    ]
  },
  {
    id: "ocean",
    name: "Deep Ocean",
    icon: "🌊",
    bannerColor: "bg-cyan-50 border-cyan-200",
    textColor: "text-cyan-800",
    accentColor: "cyan",
    continent: "Global Aquatic Oceans",
    description: "Dive deep down under the blue waves! Water supports huge animals, but they must adapt to pressure, search for elusive food, swim masterfully, and hold their breath or extract oxygen directly from wet currents.",
    animals: [
      {
        id: "shark",
        name: "Great White Shark",
        scientificName: "Carcharodon carcharias",
        icon: "🦈",
        funFact: "Sharks have a super sense! They have jelly-filled pores on their nose to feel the tiny electricity of other animals moving nearby.",
        adaptations: [
          "Continuous conveyor belt of up to 3,000 triangular jagged teeth",
          "Rough denticle skin that lowers water resistance to let them swim silent and fast",
          "Excellent countershading (dark grey on top, white below) to camouflage from prey"
        ],
        diet: "Carnivore",
        favoriteFood: "Large fish, seals, and squids",
        conservationStatus: "Vulnerable"
      },
      {
        id: "sea_turtle",
        name: "Green Sea Turtle",
        scientificName: "Chelonia mydas",
        icon: "🐢",
        funFact: "Warm sand makes girls and cool sand makes boys! The temperature of the dark sand decides the sex of baby turtles hatching.",
        adaptations: [
          "Streamlined shell and sturdy paddle-like flippers for traveling thousands of ocean miles",
          "Special glands behind their eyes that sneeze out excess salt from the sea",
          "Can hold their breath for up to 5 hours underwater when sleeping"
        ],
        diet: "Herbivore",
        favoriteFood: "Sea grass and ocean algae",
        conservationStatus: "Endangered"
      },
      {
        id: "blue_whale",
        name: "Blue Whale",
        scientificName: "Balaenoptera musculus",
        icon: "🐋",
        funFact: "A blue whale is the biggest animal to ever live on Earth—bigger than any dinosaur! Its tongue is as heavy as a whole African elephant.",
        adaptations: [
          "A massive filter system made of hundreds of baleen plates instead of teeth",
          "A huge blowhole on top of their head to inhale air in split seconds",
          "Loud, deep song-clicks that can travel across entire oceans to talk to friends"
        ],
        diet: "Filter Feeder",
        favoriteFood: "Tiny shrimp-like krill",
        conservationStatus: "Endangered"
      }
    ]
  }
];

export const BADGES: Badge[] = [
  {
    id: "arctic",
    title: "Arctic Scout",
    description: "Earned by finding all animals in the Chilly Arctic and completing their trivia adventure!",
    icon: "❄️🏅",
    color: "from-blue-400 to-indigo-500",
    borderColor: "border-blue-400"
  },
  {
    id: "rainforest",
    title: "Rainforest Ranger",
    description: "Earned by exploring the canopy layer, building a safe nest, and mastering rainforest trivia!",
    icon: "🌴🏅",
    color: "from-green-400 to-emerald-600",
    borderColor: "border-green-500"
  },
  {
    id: "desert",
    title: "Desert Survivor",
    description: "Earned by helping Fennec Fox survive sandstorms and showing incredible knowledge of arid adaptations!",
    icon: "🌵🏅",
    color: "from-orange-400 to-yellow-600",
    borderColor: "border-orange-400"
  },
  {
    id: "ocean",
    title: "Ocean Deep Diver",
    description: "Earned by sorting predator-vs-herbivore nutrition and completing the ocean depth test!",
    icon: "🌊🏅",
    color: "from-cyan-400 to-blue-600",
    borderColor: "border-cyan-500"
  },
  {
    id: "world_explorer",
    title: "Grand World Explorer",
    description: "The ultimate prize! Awarded for finding all 12 animals and unlocking all 4 habitat badges. Incredible job!",
    icon: "🌍👑",
    color: "from-purple-500 via-pink-500 to-amber-500",
    borderColor: "border-purple-500 animate-pulse"
  }
];

export const QUIZZES: Record<string, QuizQuestion[]> = {
  arctic: [
    {
      id: "q_arc_1",
      question: "What color is a Polar Bear's skin underneath their thick fur?",
      options: ["Pink", "Deep Black", "Snow White", "Bright Blue"],
      correctIndex: 1,
      explanation: "A Polar Bear's skin is actually deep black! This helps them absorb and trap as much solar heat as possible from the pale Arctic sun."
    },
    {
      id: "q_arc_2",
      question: "How does the Arctic Fox adapt when the transition from summer mud to winter snow occurs?",
      options: [
        "It flies south where there is no snow",
        "It changes its thick coat from brown to snow-white",
        "It curls up and hibernates until summer",
        "It swims underwater like a seal"
      ],
      correctIndex: 1,
      explanation: "Its amazing thick coat changes color completely: brown in the summer to match mud, and snow-white in winter to blend with deep physical snow drifts!"
    },
    {
      id: "q_arc_3",
      question: "Unlike most typical night owls, when is the Snowy Owl awake and hunting?",
      options: ["Only at midnight", "During the bright daytime", "Only during thunderstorms", "They never wake up in summer"],
      correctIndex: 1,
      explanation: "Snowy Owls are active during the daytime! This is an amazing evolutionary adaptation for the Arctic summer, when the sun stays up for 24 hours."
    }
  ],
  rainforest: [
    {
      id: "q_rain_1",
      question: "Why do tiny green algae plants grow right inside the sloth's slow-moving fur?",
      options: [
        "Because sloths love to bathe in swamp green slime",
        "It helps camouflage them to look exactly like leafy tree branches to stay safe from predators",
        "Because the sloth eats the green algae for dinner",
        "It has no purpose and is a mistake"
      ],
      correctIndex: 1,
      explanation: "The growing green algae serves as a genius layer of organic camouflage, blending the crawling sloth seamlessly into the wet green rainforest leaves."
    },
    {
      id: "q_rain_2",
      question: "What does the Toco Toucan's massive, bright, hollow beak help them regulate?",
      options: ["Their water level", "Their body heat like a radiator", "Their flying speed", "Their deep voice frequency"],
      correctIndex: 1,
      explanation: "The Toucan's spectacular bill is packed with tiny blood vessels. It cools them down by radiating heat away from their body in the humid jungle!"
    },
    {
      id: "q_rain_3",
      question: "How does the Jaguar's unique rosette-spotted coat help it catch food?",
      options: [
        "It glows in the dark to frighten monkeys",
        "It acts like armor to block pointy thorns",
        "It mimics dappled sunlight on forest floors so they can sneak up unnoticed",
        "It keeps them warm during seasonal snowfalls"
      ],
      correctIndex: 2,
      explanation: "The unique rose-like spots act as beautiful camo, copying the patterns of sunlight filtered through high trees onto the leafy dark jungle floor."
    }
  ],
  desert: [
    {
      id: "q_des_1",
      question: "What is actually stored inside the Bactrian Camel's humps?",
      options: ["Pure fresh drinking water", "Nutritious rich fat", "Sand piles", "Cool cold air"],
      correctIndex: 1,
      explanation: "It stores rich fat! Running hot trials, the fat is converted to food and high-strength energy when provisions and grazing are unavailable during long desert caravans."
    },
    {
      id: "q_des_2",
      question: "Why does the cute Fennec Fox have such enormous 6-inch ears?",
      options: [
        "To fly across sand dunes to escape snakes",
        "To radiate unwanted body heat to stay cool, and listen for termites underground",
        "To shade their eyes from sandstorms",
        "To fan their puppies when they are feeling hot"
      ],
      correctIndex: 1,
      explanation: "Those huge ears are fantastic! They act like heat release vents to keep them cool, and let them hear bugs clicking far beneath the loose sand dunes."
    },
    {
      id: "q_des_3",
      question: "Where do Gila Monsters spend 90% of their lives to beat the scorching desert heat?",
      options: ["In deep rivers", "Sleeping on top of prickly pear cacti", "Safely underground in cool caves and rock burrows", "Under palm tree shadows"],
      correctIndex: 2,
      explanation: "They spend almost all of their lives underground in cool damp slots, avoiding intense sun heat and conserving precious moisture."
    }
  ],
  ocean: [
    {
      id: "q_oce_1",
      question: "What decides if a baby Green Sea Turtle hatchling is born a boy or a girl?",
      options: [
        "The deep ocean current speed",
        "The heat temperature of the nest sand where eggs were laid",
        "The size of the shell when they hatch",
        "Random chance from of the tides"
      ],
      correctIndex: 1,
      explanation: "Perfect reading of the shore! Warm, warm sand nests produce mostly girl hatchlings, while cool sand nests produce boy hatchlings."
    },
    {
      id: "q_oce_2",
      question: "What are the tiny scales on Great White Shark skins called, which help them glide smoothly?",
      options: ["Dermal denticles", "Feathery slots", "Stretchy armor plates", "Slippery sea scales"],
      correctIndex: 0,
      explanation: "They are called dermal denticles, resembling tiny microscopic teeth pointed backwards! They minimize resistance to zoom completely silent."
    },
    {
      id: "q_oce_3",
      question: "A Blue Whale's tongue is so incredibly massive that it is as heavy as which other land animal?",
      options: ["A fully grown African Elephant", "A giant Tyrannosaurus Rex", "An adult horse", "Ten lion cubs"],
      correctIndex: 0,
      explanation: "The blue whale's tongue is as heavy as an entire African Elephant! It is the grandest mammal to ever swim or walk our planet."
    }
  ]
};
