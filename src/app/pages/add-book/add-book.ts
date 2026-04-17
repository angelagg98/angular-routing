import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BookService } from '../../services/Book.Service';



@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css'
})
export class AddBook {
  private BookService = inject(BookService);
  private router = inject(Router);

  title = signal('');
  author = signal('');
  year = signal(2026);
  genre = signal<'Ficción' | 'Tecnico' | 'Historia' | 'Ciencia'>('Tecnico');
  rating = signal(3);
  description = signal('');

  submit() {
    if (!this.title().trim() || !this.author().trim()) return;

    this.BookService.addBook({
      title: this.title(),
      author: this.author(),
      year: this.year(),
      genre: this.genre(),
      rating: this.rating(),
      description: this.description(),
      available: true
    });

    this.router.navigate(['/libros']);
  }
}
