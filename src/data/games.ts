export interface GameWorld {
  id: string;
  index: string;
  name: string;
  summary: string;
  levelRange: string;
  hazards: string;
  accentHex: string;
}

export type CatalogueCategory = 'game' | 'application';

export interface CatalogueEntry {
  slug: string;
  title: string;
  category: CatalogueCategory;
  genre: string;
  status: 'Coming Soon' | 'In Development';
  platforms: string[];
  shortDescription: string;
  description: string;
  keyArt?: string;
  svgArtId?: 'block-crush' | 'snake-game';
  highlights: string[];
  featured?: boolean;
  levelCount?: number;
  worldCount?: number;
  worlds?: GameWorld[];
  detailRoute: string;
  routes?: {
    overview: string;
    support: string;
    privacy: string;
    terms: string;
  };
}

export const CATALOGUE_ENTRIES: CatalogueEntry[] = [
  {
    slug: 'chicken-buddy',
    title: 'Chicken Buddy',
    category: 'game',
    genre: 'Platform Adventure',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Family-friendly 2D platform adventure. Rescue baby chicks and overcome challenging traps across 24 playable levels and four unique worlds.',
    description:
      'Chicken Buddy is a family-friendly 2D platform adventure designed for players of all ages. Guide a brave hen across 24 handcrafted levels spanning four unique worlds—navigating clever mechanical traps, timed obstacles, and elevated pathways to rescue every lost baby chick.',
    keyArt: '/src/assets/images/chicken_buddy_key_art_1797243454965.jpg',
    featured: true,
    levelCount: 24,
    worldCount: 4,
    highlights: [
      '24 playable levels across four distinct worlds',
      'Family-friendly 2D platforming built around rescuing baby chicks',
      'Clever traps, moving platforms, and accessible level pacing',
      'Designed for both Android touchscreens and browser play',
    ],
    worlds: [
      {
        id: 'emerald-canopy',
        index: '01',
        name: 'Sunlit Canopy',
        summary:
          'Elevated timber bridges, mossy stone ledges, and gentle introductory jumps where players master movement and chick rescue routes.',
        levelRange: 'Levels 01–06',
        hazards: 'Swaying rope bridges & crumbling ledges',
        accentHex: '#34D399',
      },
      {
        id: 'amethyst-caverns',
        index: '02',
        name: 'Crystal Caverns',
        summary:
          'Subterranean amethyst chambers lit by luminescent crystal clusters, introducing vertical climbs and precision timing gates.',
        levelRange: 'Levels 07–12',
        hazards: 'Crystal spikes & shifting subterranean lifts',
        accentHex: '#A78BFA',
      },
      {
        id: 'gearwork-canyon',
        index: '03',
        name: 'Clockwork Canyon',
        summary:
          'Suspended canyon scaffolding powered by rotating timber gears, counterweight pulleys, and rhythmic mechanical traps.',
        levelRange: 'Levels 13–18',
        hazards: 'Rotating gearwheels & synchronized trapdoors',
        accentHex: '#FBBF24',
      },
      {
        id: 'sky-citadel',
        index: '04',
        name: 'Cloud Citadel',
        summary:
          'High-altitude temple ruins drifting above the horizon, combining multi-stage platforming sequences for the final rescue.',
        levelRange: 'Levels 19–24',
        hazards: 'Wind currents & vanishing cloud stones',
        accentHex: '#22D3EE',
      },
    ],
    detailRoute: '/chicken-buddy/',
    routes: {
      overview: '/chicken-buddy/',
      support: '/chicken-buddy/support.html',
      privacy: '/chicken-buddy/privacy-policy.html',
      terms: '/chicken-buddy/terms-and-conditions.html',
    },
  },
  {
    slug: 'artsozo',
    title: 'ArtSozo',
    category: 'application',
    genre: 'Drawing and Colouring Application',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'A calm, approachable digital drawing and colouring studio built for sketching, guided colouring pages, and creative play.',
    description:
      'ArtSozo is a drawing and colouring application designed to make digital sketching and colouring welcoming for kids, families, and casual artists. Clean brushes, curated colour palettes, and intuitive layer-free canvases keep focus on creativity.',
    keyArt: '/src/assets/images/artsozo_key_art_1797245570903.jpg',
    highlights: [
      'Freehand drawing canvas alongside structured colouring templates',
      'Curated colour palettes, brush presets, and clean undo history',
      'Distraction-free interface suited for tablets, phones, and browsers',
    ],
    detailRoute: '/games/artsozo/',
  },
  {
    slug: 'candy-blush',
    title: 'Candy Blush',
    category: 'game',
    genre: 'Candy Puzzle',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Colourful match-and-clear confection puzzle featuring crisp board layouts, chain combos, and relaxed stage progression.',
    description:
      'Candy Blush brings straightforward match-and-clear puzzle gameplay together with handcrafted confection artwork. Swap sweets, clear board objectives, and plan cascade combinations across bite-sized puzzle stages.',
    keyArt: '/src/assets/images/candy_blush_key_art_1797245571352.jpg',
    highlights: [
      'Readable 2D puzzle boards with clear visual piece silhouettes',
      'Chain-reaction combos and focused stage objectives',
      'Responsive touch and pointer controls for quick sessions',
    ],
    detailRoute: '/games/candy-blush/',
  },
  {
    slug: 'block-crush-challenge',
    title: 'Block Crush Challenge',
    category: 'game',
    genre: 'Block Puzzle',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Tactile grid placement puzzle where fitting geometric block pieces clears rows and columns under calm strategic pacing.',
    description:
      'Block Crush Challenge is a focused spatial puzzle game centered on smart piece placement. Fit polyomino blocks onto an open grid, clear full horizontal or vertical lines, and keep the board open as long as your strategy holds.',
    svgArtId: 'block-crush',
    highlights: [
      'Clean geometric grid placement with instant row and column clears',
      'No timers or clutter—designed for thoughtful spatial planning',
      'Smooth drag-and-drop and click placement across devices',
    ],
    detailRoute: '/games/block-crush-challenge/',
  },
  {
    slug: 'moksha-patam',
    title: 'Moksha Patam',
    category: 'game',
    genre: 'Traditional Indian Board Game',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'A faithful digital adaptation of the classic Indian board game of ladders, serpents, and family tabletop play.',
    description:
      'Moksha Patam honours the traditional Indian origins of snakes and ladders with warm handcrafted board visuals, cowrie-style throws, and pass-and-play or solo tabletop sessions for families.',
    keyArt: '/src/assets/images/moksha_patam_key_art_1797245571373.jpg',
    highlights: [
      'Inspired by traditional Indian painted wooden game boards',
      'Local pass-and-play and solo play against computer opponents',
      'Clear turn flow suited for all ages',
    ],
    detailRoute: '/games/moksha-patam/',
  },
  {
    slug: 'snake-game',
    title: 'Snake Game',
    category: 'game',
    genre: 'Arcade',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Crisp modern take on the timeless arcade classic with tight directional response, clean grid pacing, and obstacle modes.',
    description:
      'Snake Game strips arcade gameplay back to pure precision. Steer across clean grid arenas, collect pickups to grow longer, and master tight turns across classic endless and stage-based challenges.',
    svgArtId: 'snake-game',
    highlights: [
      'Responsive swipe, D-pad, and keyboard directional controls',
      'Classic arcade rules paired with optional obstacle layouts',
      'Lightweight performance across mobile and desktop browsers',
    ],
    detailRoute: '/games/snake-game/',
  },
  {
    slug: 'zoopcraft',
    title: 'ZOOPCraft',
    category: 'game',
    genre: 'Sandbox and Building',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Creative block-building sandbox where players shape terrain, gather materials, and construct settlements at their own pace.',
    description:
      'ZOOPCraft is an open sandbox and building game focused on creative construction and gentle exploration. Place blocks, build bridges and towers, and shape stylized worlds piece by piece.',
    keyArt: '/src/assets/images/zoopcraft_key_art_1797245573064.jpg',
    highlights: [
      'Freeform block placement and terrain sculpting tools',
      'Accessible building controls tuned for casual sandbox play',
      'Vibrant stylized landscapes built for creative experimentation',
    ],
    detailRoute: '/games/zoopcraft/',
  },
  {
    slug: 'deer-and-tiger',
    title: 'Deer & Tiger',
    category: 'game',
    genre: 'Strategy Board Game',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Asymmetric two-player strategy board game inspired by Bagh-Chal, pitting agile tigers against a coordinated herd of deer.',
    description:
      'Deer & Tiger brings the classic South Asian asymmetric board game to digital play. One side commands tigers seeking captures by leaping across board intersections, while the other coordinates deer to surround and immobilize them.',
    keyArt: '/src/assets/images/deer_tiger_key_art_1797245572547.jpg',
    highlights: [
      'Authentic asymmetric rules with distinct goals for each side',
      'Play solo against AI opponents or pass-and-play with a friend',
      'Carved wood and brass aesthetic with crisp move indicators',
    ],
    detailRoute: '/games/deer-and-tiger/',
  },
  {
    slug: 'sky-and-terrain',
    title: 'Sky & Terrain',
    category: 'game',
    genre: 'Car and Aeroplane Game',
    status: 'Coming Soon',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Arcade vehicle action spanning rugged overland driving tracks and open-sky flight courses in one combined adventure.',
    description:
      'Sky & Terrain pairs off-road terrain driving with agile propeller flight. Navigate winding ridge trails in a rally vehicle, take to the clouds in an aeroplane, and master checkpoints across land and sky.',
    keyArt: '/src/assets/images/sky_terrain_key_art_1797245572818.jpg',
    highlights: [
      'Dual vehicle gameplay featuring both cars and aeroplanes',
      'Checkpoint courses spanning canyon trails and open airspace',
      'Accessible arcade handling for mobile and desktop play',
    ],
    detailRoute: '/games/sky-and-terrain/',
  },
  {
    slug: 'iron-wake',
    title: 'Iron Wake',
    category: 'game',
    genre: 'Naval Combat / Action',
    status: 'In Development',
    platforms: ['Android', 'Browser'],
    shortDescription:
      'Command powerful warships, engage enemy fleets, upgrade weapons and survive intense naval battles in a top-down ocean combat experience.',
    description:
      'Iron Wake is a 2D Naval Ship War title built around tactical top-down ocean combat. Command powerful warships, engage enemy fleets across open waters, upgrade shipborne weapons, and survive intense naval engagements.',
    keyArt: '/src/assets/images/iron_wake_key_art_1797245832450.jpg',
    highlights: [
      'Top-down 2D naval combat featuring armored warships and enemy fleets',
      'Weapon upgrade progression and tactical sea maneuvering',
      'Designed for Android touchscreens and desktop browser play',
    ],
    detailRoute: '/games/iron-wake/',
  },
];

// Backward-compatible alias for Chicken Buddy spotlight
export const GAMES_CATALOGUE = CATALOGUE_ENTRIES;
