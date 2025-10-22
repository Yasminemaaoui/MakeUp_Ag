import { Routes } from '@angular/router';
import { ProdMakeUpComponent } from './prod-make-up/prod-make-up.component';
import { AddProduitComponent } from './add-produit/add-produit.component';
import { UpdateProduitMakeUpComponent } from './update-produit-make-up/update-produit-make-up.component';
import { RechercheParMarqueComponent } from './recherche-par-marque/recherche-par-marque.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeMarquesComponent } from './liste-marques/liste-marques.component';

export const routes: Routes = [
  { path: 'produits', component: ProdMakeUpComponent },
  {path: "add-produit", component : AddProduitComponent},
  {path: "", redirectTo: "produits", pathMatch: "full"},
  {path: "updateProduit/:id", component: UpdateProduitMakeUpComponent},
  {path: "rechercheParMarque", component : RechercheParMarqueComponent},
  {path: "rechercheParNom", component : RechercheParNomComponent},
  {path: "listeMarques", component : ListeMarquesComponent},





];
