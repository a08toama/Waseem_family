export interface Media {
  id: string;
  url: string;
  type: 'photo' | 'video';
  year: number;
  event: string;
  caption?: string;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO date string
  title: string;
  content: string;
  category: 'Daily Story' | 'Achievement' | 'Milestone';
}

export interface FamilyMember {
  id: string;
  name: string;
  slug: string;
  dateOfBirth: string; // YYYY-MM-DD format
  avatarUrl: string;
  bio: string;
  colorTheme: string; // e.g. "var(--color-light-blue)"
  gallery: Media[];
  journal: JournalEntry[];
}
