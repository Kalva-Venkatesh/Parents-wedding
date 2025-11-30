export enum RitualType {
  WEDDING = 'Wedding Ceremony',
}

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string; // Direct MP4 link or Mega.nz link
  thumbnail: string;
  ritual: RitualType | string;
  duration?: string;
}

export type FavoritesState = Set<string>; // Set of Video IDs