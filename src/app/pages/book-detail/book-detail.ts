import { Component, inject, signal, computed, effect, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../services/Book.Service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css'
})
export class BookDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private bookService = inject(BookService);

  bookId = signal<number>(0);

  book = computed<Book | undefined>(() =>
    this.bookService.getBookById(this.bookId()) as Book | undefined
  );

  bookExists = computed(() => this.book() !== undefined);

  relatedBooks = computed(() => {
    const current = this.book();
    if (!current) return [];
    return this.bookService.books()
      .filter(b => b.genre === current.genre && b.id !== current.id);
  });

  constructor() {
    effect(() => {
      const b = this.book();
      if (b) {
        console.log(`Viendo libro: "${b.title}" de ${b.author}`);
      }
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.bookId.set(id);
    });
  }

  toggleAvailability() {
    this.bookService.toggleAvailability(this.bookId());
  }

  deleteAndGoBack() {
    this.bookService.deleteBook(this.bookId());
    this.router.navigate(['/libros']);
  }
}