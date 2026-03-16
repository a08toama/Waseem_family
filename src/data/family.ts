import { FamilyMember } from '../types';

export const familyData: FamilyMember[] = [
  {
    id: '1',
    name: 'Ahmad',
    slug: 'ahmad',
    dateOfBirth: '2007-12-23', 
    avatarUrl: '/images/avatars/ahmad.jpg',
    bio: 'Software enthusiast and tech explorer.',
    colorTheme: 'var(--color-light-blue)',
    gallery: [
      { id: 'g1', url: '/images/gallery/ahmad-1.jpg', type: 'photo', year: 2023, event: 'Graduation', caption: 'Graduation Day!' }
    ],
    journal: [
      { id: 'j1', date: '2025-01-15T10:00:00Z', title: 'Start of a new year', content: 'Feeling great about 2025.', category: 'Daily Story' }
    ]
  },
  {
    id: '2',
    name: 'Muhammed',
    slug: 'muhammed',
    dateOfBirth: '2010-03-03',
    avatarUrl: '/images/avatars/muhammed.jpg',
    bio: 'Avid reader and coffee lover.',
    colorTheme: 'var(--color-sage-green)',
    gallery: [],
    journal: []
  },
  {
    id: '3',
    name: 'Asinat',
    slug: 'asinat',
    dateOfBirth: '2011-01-24',
    avatarUrl: '/images/avatars/asinat.jpg',
    bio: 'Creative soul with a passion for art.',
    colorTheme: 'var(--color-warm-beige)',
    gallery: [],
    journal: []
  },
  {
    id: '4',
    name: 'Jad',
    slug: 'jad',
    dateOfBirth: '2016-06-18',
    avatarUrl: '/images/avatars/jad.jpg',
    bio: 'Little explorer of the world.',
    colorTheme: 'var(--color-light-blue)',
    gallery: [],
    journal: []
  },
  {
    id: '5',
    name: 'Eyad',
    slug: 'eyad',
    dateOfBirth: '2020-10-22',
    avatarUrl: '/images/avatars/eyad.jpg',
    bio: 'Sports fanatic and energetic.',
    colorTheme: 'var(--color-sage-green)',
    gallery: [],
    journal: []
  },
  {
    id: '6',
    name: 'Nermin',
    slug: 'nermin',
    dateOfBirth: '1986-11-16',
    avatarUrl: '/images/avatars/nermin.jpg',
    bio: 'Caring soul and family anchor.',
    colorTheme: 'var(--color-warm-beige)',
    gallery: [],
    journal: []
  },
  {
    id: '7',
    name: 'Iman',
    slug: 'iman',
    dateOfBirth: '1964-11-16',
    avatarUrl: '/images/avatars/iman.jpg',
    bio: 'Life of the party.',
    colorTheme: 'var(--color-light-blue)',
    gallery: [],
    journal: []
  },
  {
    id: '8',
    name: 'Waseem',
    slug: 'waseem',
    dateOfBirth: '1976-10-15',
    avatarUrl: '/images/avatars/waseem.jpg',
    bio: 'Tech wizard and problem solver.',
    colorTheme: 'var(--color-sage-green)',
    gallery: [],
    journal: []
  }
];
