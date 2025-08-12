import { CommonModule } from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
@Component({
  selector: 'book-form',
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.css'],
  imports: [ReactiveFormsModule, CommonModule],
})
export class BookForm {
  bookFormGroup: FormGroup;
  genres = ['Romance', 'Thriller', 'Comedy', 'Sci-Fi', 'Fantasy', 'Horror', 'Non-Fiction', 'Mystery',];
  selectedGenre = 'Thriller';
  
  constructor() {
    this.bookFormGroup = new FormGroup({
      name: new FormControl('The Silent Patient'),
      genre: new FormControl(this.selectedGenre),
      genreList: new FormControl(''),
    });
  }

  onSubmit() {
    console.log(`Book Name: ${this.bookFormGroup.value.name} and Genre: ${this.bookFormGroup.value.genre}`);
    let numbers = [1, 2, 3, 4, 5];
    let doubledNumbers = numbers.map((num) => num * 2);
    console.log(doubledNumbers);
  }

  getGenreList() {
    const genres =  this.genres.map((genre, index) => ({ id: index + 1, name: genre }));
    const genreText = genres.map(genre => `${genre.id} - ${genre.name}`).join('\n');
    console.log(genreText);
    this.bookFormGroup.controls["genreList"].setValue(genreText);
  }
}