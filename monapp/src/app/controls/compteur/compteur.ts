import { NgStyle, NgClass } from '@angular/common';
import { Component, EventEmitter, input, Input, Output, signal, SimpleChange, SimpleChanges } from '@angular/core';


@Component({
  imports: [NgStyle, NgClass],
  selector: 'monapp-compteur',
  styleUrl: './compteur.scss',
  templateUrl: './compteur.html',
})
export class Compteur {

  // min=input(0); // Crée un input avec valeur par défaut 0
  // max=input(10);

  inputValidity=true;

  @Input()
  min = 0;

  @Input()
  max = 10;

  // Valeur initiale (et locale) du compteur
  @Input() // Cet annotation indique à Angular que ce champs est accessible à partir de la balise du component
  compteurValue = 1;

  get compteurValueValid() {
    return this.compteurValue >=this.min && this.compteurValue<=this.max;
  }

  // Fonction qui va être exécutée chaque fois (unse seule fois) que les Input changent
  ngOnChanges(changes:SimpleChanges){
    if(this.min>this.max){
      //[this.min,this.max]=[this.max,this.min];
      // this.min=changes["min"].previousValue;
      this.inputValidity=false;
    }
    else
    {
      this.inputValidity=true;
    }
  }



  @Output() // Cette annotation permet de rendre l'évènement accessible à partir de la balise du component

  // Permet d'avertir en cas de chanement de valeur du compteur
  // On va emettre la nouvelle valeur de compteurValue quand elle change
  compteurValueChange = new EventEmitter<number>();
  increment(n = 1) {
    this.compteurValue += n;
    // Pour que le code environnant (Le parent => UI) soit averti que la valeur interne a changé
    this.compteurValueChange.emit(this.compteurValue);
  }


  // Un objet qui définit les classes à appliquer dans un élément du template
  get compteurClasses() {
    return {
      "valide": this.compteurValue >= 0,
      "invalide": this.compteurValue < 0
    }
  }

  get labelStyle(): any {
    // Retourne un objet contenant les attributs de sytle à applique
    return {
      "background-color": this.compteurValue < 0 ? 'orange' : 'grey',
      border: 'solid 2px red'
    };
  }
}
