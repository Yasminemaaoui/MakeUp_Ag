import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Marque } from '../model/marque.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-categorie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-categorie.component.html',
  styles: ``
})
export class UpdateCategorieComponent implements OnInit{
  @Input()
marque! : Marque;

@Output()
categorieUpdated = new EventEmitter<Marque>();


ngOnInit(): void {
console.log("ngOnInit du composant UpdateCategorie ",this.marque);
}
saveCategorie(){
  this.categorieUpdated.emit(this.marque);

}
}
