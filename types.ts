
export enum View {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  SONG_FORM = 'SONG_FORM',
  AI_IMPORT = 'AI_IMPORT',
  SONG_DETAIL = 'SONG_DETAIL',
  SETTINGS = 'SETTINGS'
}

export type UserRole = 'admin' | 'user';

export interface User {
  username: string;
  role: UserRole;
}

export interface Song {
  id: string;
  title: string;
  lyrics: string;
  category: string;
  author?: string;
  addedAt: string;
  notes?: string;
  audioUrl?: string;
  pdfUrl?: string;
  imageUrl?: string;
  pdfAnnotations?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  image?: string;
  timestamp: Date;
}

export interface Project {
  name: string;
  description: string;
  language: string;
  platform: string;
}
