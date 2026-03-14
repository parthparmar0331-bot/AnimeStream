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
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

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
    status: 'Airing'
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
    status: 'Completed'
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
    status: 'Completed'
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
    status: 'Airing'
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
    status: 'Airing'
  }
];

export const SHOP_ITEMS: Product[] = [
  {
    id: 'p1',
    name: 'Neon Odyssey Figurine',
    price: 59.99,
    image: 'https://picsum.photos/seed/figure/500/500',
    category: 'Figures'
  },
  {
    id: 'p2',
    name: 'Starlight Voyage Hoodie',
    price: 45.00,
    image: 'https://picsum.photos/seed/hoodie/500/500',
    category: 'Apparel'
  }
];

export const GENRES = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mecha', 'Mystery', 'Psychological', 'Romance', 'Sci-Fi', 'Slice of Life', 'Supernatural', 'Thriller'];
