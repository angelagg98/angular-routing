export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  genre: 'Ficción' | 'Tecnico' | 'Historia' | 'Ciencia';
  rating: number;
  description: string;
  available: boolean;
}