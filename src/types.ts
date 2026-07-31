export type ScreenMode = 'menu' | 'hero_scrapbook' | 'photos' | 'music' | 'flowers' | 'cake';

export interface PolaroidPhoto {
  id: string;
  url: string;
  caption?: string;
  date?: string;
  rotation?: number; // e.g. -3 to 3 deg
  tape?: 'top' | 'corners' | 'none';
  partyHat?: boolean;
}

export interface FlowerMessage {
  id: string;
  title: string;
  fullNote: string;
  isOpen?: boolean;
}

export interface SongInfo {
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl?: string;
  youtubeId?: string;
}

export interface ScrapbookData {
  recipientName: string;
  birthdayWish: string;
  letterTitle: string;
  letterBody: string;
  mainPhotoUrl: string;
  photos: PolaroidPhoto[];
  song: SongInfo;
  flowerMessages: FlowerMessage[];
}
