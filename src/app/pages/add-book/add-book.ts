

// src/app/pages/add-book/add-book.ts

import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { HasUnsavedChanges } from '../../guards/pending-changes.guard';
@Component({
  selector: 'app-add-book',
  standalone: true,
 
  templateUrl: './add-book.html',
  styleUrls: ['./add-book.css']
})
export class AddBook implements HasUnsavedChanges {

  private bookService = inject(BookService);
  private router = inject(Router);

  title = signal('');
  author = signal('');
  year = signal(2026);
  genre = signal<'Ficción' | 'Técnico' | 'Historia' | 'Ciencia'>('Técnico');
  rating = signal(3);
  description = signal('');

  // ============================
  // ESTADO DEL FORMULARIO
  // ============================
  private submitted = signal(false);

  // ============================
  // ¿EL FORMULARIO TIENE DATOS?
  // ============================
  private formHasData = computed(() =>
    this.title().trim().length > 0 ||
    this.author().trim().length > 0 ||
    this.description().trim().length > 0
  );

  // ============================
  // MÉTODO DEL GUARD
  // ============================
  hasUnsavedChanges(): boolean {
    // Hay cambios si hay datos Y no se ha enviado
    return this.formHasData() && !this.submitted();
  }

  // ============================
  // GUARDAR LIBRO
  // ============================
  submit() {
    if (!this.title().trim() || !this.author().trim()) return;

    this.bookService.addBook({
      title: this.title(),
      author: this.author(),
      year: this.year(),
      genre: this.genre(),
      rating: this.rating(),
      description: this.description(),
      available: true
    });

    // Marcar como enviado
    this.submitted.set(true);

    // Navegar
    this.router.navigate(['/libros']);
  }
}

