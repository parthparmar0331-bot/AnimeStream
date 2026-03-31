export interface Episode {
  number: number;
  title: string;
  thumbnail: string;
  duration: string;
  description: string;
}

export interface Season {
  number: number;
  title: string;
  episodes: Episode[];
}

export interface Anime {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  genres: string[];
  type: 'Series' | 'Movie';
  rating: string;
  releaseYear: number;
  isPremium: boolean;
  isFreeForLimitedTime?: boolean;
  status: 'Airing' | 'Completed';
  views: number;
  audioLanguages: string[];
  subtitleLanguages: string[];
  seasons: Season[];
  airingDay?: string;
  airingTime?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Figures' | 'Apparel' | 'Collectibles' | 'Media';
  description?: string;
}

export interface SubscriptionTier {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular?: boolean;
  color: string;
}

const generateEpisodes = (seasonNum: number, count: number): Episode[] => {
  return Array.from({ length: count }, (_, i) => ({
    number: i + 1,
    title: `Episode ${i + 1}: The Journey Begins`,
    thumbnail: `https://picsum.photos/seed/ep${seasonNum}-${i}/320/180`,
    duration: '24:00',
    description: 'A thrilling episode where the characters face their greatest fears and uncover ancient secrets.'
  }));
};

export const ANIME_DATA: Anime[] = [
  {
    id: '1',
    title: 'Neon Odyssey',
    description: 'In a futuristic city where magic and technology collide, a young pilot must protect the last remaining star.',
    coverImage: 'https://picsum.photos/seed/shonen/400/600',
    genres: ['Action', 'Sci-Fi', 'Magic'],
    type: 'Series',
    rating: 'PG-13',
    releaseYear: 2024,
    isPremium: false,
    status: 'Airing',
    airingDay: 'Monday',
    airingTime: '10:00 PM JST',
    views: 1250000,
    audioLanguages: ['Japanese', 'English', 'Spanish', 'German', 'French'],
    subtitleLanguages: ['English', 'Spanish', 'French', 'Portuguese', 'Italian'],
    seasons: [
      { number: 1, title: 'Season 1: Awakening', episodes: generateEpisodes(1, 12) },
      { number: 2, title: 'Season 2: Retribution', episodes: generateEpisodes(2, 12) }
    ]
  },
  {
    id: '2',
    title: 'Silent Echoes',
    description: 'A psychological thriller about a student who discovers they can hear the thoughts of ghosts.',
    coverImage: 'https://picsum.photos/seed/scifi/400/600',
    genres: ['Mystery', 'Psychological', 'Supernatural'],
    type: 'Series',
    rating: 'R-17',
    releaseYear: 2023,
    isPremium: true,
    status: 'Completed',
    views: 890000,
    audioLanguages: ['Japanese', 'English'],
    subtitleLanguages: ['English', 'Spanish'],
    seasons: [
      { number: 1, title: 'Season 1', episodes: generateEpisodes(1, 24) }
    ]
  },
  {
    id: '3',
    title: 'Starlight Voyage',
    description: 'Join the crew of the SS Celestia as they travel across galaxies in search of a new home.',
    coverImage: 'https://picsum.photos/seed/anime1/400/600',
    genres: ['Adventure', 'Sci-Fi', 'Space'],
    type: 'Movie',
    rating: 'G',
    releaseYear: 2024,
    isPremium: true,
    status: 'Completed',
    views: 2100000,
    audioLanguages: ['Japanese', 'English', 'Spanish', 'French'],
    subtitleLanguages: ['English', 'Spanish', 'French', 'Chinese'],
    seasons: [
      { number: 1, title: 'Movie', episodes: generateEpisodes(1, 1) }
    ]
  },
  {
    id: '4',
    title: 'Sakura Dreams',
    description: 'A heartwarming story about two childhood friends rediscovering their bond during the cherry blossom season.',
    coverImage: 'https://picsum.photos/seed/slice/400/600',
    genres: ['Romance', 'Slice of Life'],
    type: 'Series',
    rating: 'PG',
    releaseYear: 2024,
    isPremium: false,
    isFreeForLimitedTime: true,
    status: 'Airing',
    airingDay: 'Friday',
    airingTime: '6:30 PM JST',
    views: 540000,
    audioLanguages: ['Japanese', 'English'],
    subtitleLanguages: ['English', 'Spanish', 'Portuguese'],
    seasons: [
      { number: 1, title: 'Season 1', episodes: generateEpisodes(1, 12) }
    ]
  },
  {
    id: '5',
    title: 'Iron Valkyrie',
    description: 'Elite warriors known as Valkyries defend Earth against an invading mechanical swarm.',
    coverImage: 'https://picsum.photos/seed/cyber/400/600',
    genres: ['Mecha', 'Action', 'Military'],
    type: 'Series',
    rating: 'PG-13',
    releaseYear: 2024,
    isPremium: true,
    status: 'Airing',
    airingDay: 'Sunday',
    airingTime: '11:00 PM JST',
    views: 1800000,
    audioLanguages: ['Japanese', 'English', 'Spanish'],
    subtitleLanguages: ['English', 'Spanish', 'French'],
    seasons: [
      { number: 1, title: 'Initial Deployment', episodes: generateEpisodes(1, 13) }
    ]
  }
];

export const SHOP_ITEMS: Product[] = [
  {
    id: 'p1',
    name: 'Neon Odyssey Figurine',
    price: 59.99,
    image: 'https://picsum.photos/seed/figure1/500/500',
    category: 'Figures',
    description: '1/7 scale hand-painted Kaito figurine.'
  },
  {
    id: 'p2',
    name: 'Starlight Voyage Hoodie',
    price: 45.00,
    image: 'https://picsum.photos/seed/hoodie1/500/500',
    category: 'Apparel',
    description: 'Premium cotton blend with custom embroidery.'
  },
  {
    id: 'p3',
    name: 'Cyberpunk Katana Replica',
    price: 120.00,
    image: 'https://picsum.photos/seed/sword/500/500',
    category: 'Collectibles',
    description: 'High-quality steel replica from Iron Valkyrie.'
  },
  {
    id: 'p4',
    name: 'Silent Echoes Vinyl',
    price: 34.99,
    image: 'https://picsum.photos/seed/vinyl/500/500',
    category: 'Media',
    description: 'Special edition purple marbled vinyl soundtrack.'
  },
  {
    id: 'p5',
    name: 'Anime Art Book 2024',
    price: 29.99,
    image: 'https://picsum.photos/seed/book/500/500',
    category: 'Media',
    description: 'Behind the scenes art from this year\'s top hits.'
  },
  {
    id: 'p6',
    name: 'Realm Emblem Cap',
    price: 22.50,
    image: 'https://picsum.photos/seed/cap/500/500',
    category: 'Apparel',
    description: 'Adjustable strap-back with embroidered logo.'
  }
];

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'free',
    name: 'Fan',
    price: '$0',
    period: 'Forever',
    features: [
      'Watch with ads',
      'Access to library',
      '720p resolution',
      'Single device'
    ],
    color: 'bg-secondary'
  },
  {
    id: 'premium',
    name: 'Mega Fan',
    price: '$9.99',
    period: 'per month',
    features: [
      'No ads',
      'Unlimited library access',
      'New episodes 1 hour after Japan',
      'Offline viewing',
      '1080p resolution',
      'Stream on 4 devices'
    ],
    isPopular: true,
    color: 'bg-primary'
  },
  {
    id: 'ultimate',
    name: 'Ultimate Fan',
    price: '$14.99',
    period: 'per month',
    features: [
      'Everything in Mega Fan',
      '15% off in the Shop',
      'Exclusive annual swag bag',
      'Early access to events',
      '4K Ultra HD resolution',
      'Stream on 6 devices'
    ],
    color: 'bg-accent'
  }
];

export const GENRES = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mecha', 'Mystery', 'Psychological', 'Romance', 'Sci-Fi', 'Slice of Life', 'Supernatural', 'Thriller'];
