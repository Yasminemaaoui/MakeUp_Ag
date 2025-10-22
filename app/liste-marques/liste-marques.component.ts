import { Component } from '@angular/core';
import { Marque } from '../model/marque.model';
import { ProduitService } from '../service/produit.service';
import { CommonModule } from '@angular/common';
import { UpdateCategorieComponent } from '../update-categorie/update-categorie.component';

@Component({
  selector: 'app-liste-marques',
  standalone: true,
  imports: [CommonModule,UpdateCategorieComponent],
  templateUrl: './liste-marques.component.html',
  styles: ``
})
export class ListeMarquesComponent {
  marques! : Marque[];
  updatedCat:Marque = {"id_marque":0,"nom_marque":"","pays_origine":""};
constructor(private produitService : ProduitService) { }
ngOnInit(): void {
this.produitService.listeMarque().subscribe(cats => {this.marques = cats._embedded.marques;
console.log(cats);
});
}

categorieUpdated(cat: Marque) {
  console.log("Cat updated event", cat);
  this.produitService.ajouterMarque(cat).subscribe({
    next: () => this.chargerCategories(),
    error: (err) => console.error('Erreur lors de l\'ajout:', err)
  });
}
chargerCategories(){
  this.produitService.listeMarque().
subscribe(cats => {this.marques = cats._embedded.marques;
console.log(cats);
});
}

}
