import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookForm } from '../book-form/book-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BookForm],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('library-app');
}
