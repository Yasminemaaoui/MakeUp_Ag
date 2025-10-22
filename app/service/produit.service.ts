import { Injectable } from '@angular/core';
import { ProduitMakeUp } from '../model/produit.model';
import { Marque } from '../model/marque.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MarqueWrapper } from '../model/MarqueWrapped.model';
import { map } from 'rxjs/operators';

const httpOptions = {
headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  produits!: ProduitMakeUp[];
  produit!: ProduitMakeUp;
 marques!:Marque[];
 apiURL: string = 'http://localhost:8080/prodMakeUp/api';
apiURLMarque: string = 'http://localhost:8080/prodMakeUp/api/Marque';





  constructor(private http : HttpClient) {
    /*this.marques = [ {id_marque : 1, nom_marque : "L’Oréal Paris",pays_origine:"France"},
      {id_marque : 2, nom_marque : "Maybelline",pays_origine:"États-Unis"}
    ]; */
    /*this.produits = [

      {
        code_Produit: 1, designation: "Gloss brillant", tarif: 22.350, date_expiration: new Date("01/14/2025"),marque : {id_marque : 1, nom_marque : "L’Oréal Paris",pays_origine:"France"}
      },
      {
        code_Produit: 2, designation: "Eyeliner waterproof", tarif: 57.5, date_expiration: new Date("12/17/2025"),marque:{id_marque : 2, nom_marque : "Maybelline",pays_origine:"États-Unis"}
      },
      {
        code_Produit: 3, designation: "Mascara volumateur", tarif: 36.8, date_expiration: new Date("02/20/2025"),marque : {id_marque : 1, nom_marque : "L’Oréal Paris",pays_origine:"France"}
      }
    ];*/
  }


listeProduit(): Observable<ProduitMakeUp[]>{
return this.http.get<ProduitMakeUp[]>(this.apiURL);
}

 /* ajouterProduitMakeUp(m: ProduitMakeUp) {
    this.produits.push(m);
  }*/

  ajouterProduitMakeUp( prod: ProduitMakeUp):Observable<ProduitMakeUp>{
return this.http.post<ProduitMakeUp>(this.apiURL, prod, httpOptions);
}

  /*supprimerProduit(prod: ProduitMakeUp) {
    //supprimer le produit prod du tableau produits
    const index = this.produits.indexOf(prod, 0);
    if (index > -1) {
      this.produits.splice(index, 1);
    }
    //ou Bien
    /* this.produits.forEach((cur, index) => {
    if(prod.idProduit === cur.idProduit) {
    this.produits.splice(index, 1);
    }
    });} */
  

  supprimerProduit(id : number) {
    const url = `${this.apiURL}/${id}`;
    return this.http.delete(url, httpOptions);
}

  /*consulterProduit(id: number): ProduitMakeUp {
    this.produit = this.produits.find(p => p.code_produit == id)!;
    return this.produit;
  }*/

  consulterProduit(id: number): Observable<ProduitMakeUp> {
    const url = `${this.apiURL}/${id}`;
    return this.http.get<ProduitMakeUp>(url);
}

  /*updateProduit(prod: ProduitMakeUp) {
    //chercher le produit prod du tableau produits
    const index = this.produits.indexOf(prod, 0);
    if (index > -1) {
      this.produits.splice(index, 1); //supprimer l'ancien éléments
      this.produits.splice(index, 0, prod); // insérer le nouvel élément
    }
  }*/
 updateProduit(prod :ProduitMakeUp) : Observable<ProduitMakeUp>
{
    return this.http.put<ProduitMakeUp>(this.apiURL, prod, httpOptions);
}

  /*listeMarque():Marque[] {
    return this.marques;
}
consulterMarque(id:number): Marque{
return this.marques.find(mrq => mrq.id_marque == id)!;
}*/
    listeMarque():Observable<MarqueWrapper>{
      return this.http.get<MarqueWrapper>(this.apiURLMarque);
   }
rechercherParCategorie(idCat: number): Observable<ProduitMakeUp[]> {
  // Utilisez apiURL au lieu de apiURLMarque
  const url = `${this.apiURL}/prodscat/${idCat}`;
  return this.http.get<ProduitMakeUp[]>(url);
}

rechercherParNom(nom: string):Observable< ProduitMakeUp[]> {
const url = `${this.apiURL}/prodsByName/${nom}`;
return this.http.get<ProduitMakeUp[]>(url);
}

ajouterMarque( cat: Marque):Observable<Marque>{
      return this.http.post<Marque>(this.apiURLMarque, cat, httpOptions);
     }

}
