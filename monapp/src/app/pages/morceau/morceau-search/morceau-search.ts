import { Component, OnInit, signal } from '@angular/core';
import { MusiqueService } from '../../../../models/musique-service';
import { MorceauSearchModel } from '../../../../models/morceau-search';
import { SearchResultModel } from '../../../../models/search-result';
import { FormsModule } from '@angular/forms';
import { SearchResults } from '../../../controls/search-results/search-results';

@Component({
  imports: [FormsModule, SearchResults],
  selector: 'monapp-morceau-search',
  styleUrl: './morceau-search.scss',
  templateUrl: './morceau-search.html',
})
export class MorceauSearch implements OnInit {
  // A la construction on demande à l'injecteur de dépendance de nous fournir une instance de MusiqueService
  constructor(private musiqueService: MusiqueService) {

  }

  // Fonction exécutée par angular à l'initialisation du component
  async ngOnInit() {
    let anneeCourante = new Date().getFullYear();
    for (let a = anneeCourante; a > anneeCourante - 100; a--) {
      this.annees.push(a);
    }
    await  this.rechercher();
  }

  // Elements affichés dans l'UI

  // Années affichées dans la liste déroulante remplies dans le constructeur
  annees: number[] = [];

  // Données su fiormulaire de recherche
  search: MorceauSearchModel = {};

  // Tableau des résultats dans un signal pour mettre à jour l'interface sans zone.js
  // zone.js => déprécié car trop consommateur de resources
  resultats = signal<SearchResultModel[] | undefined>(undefined);

  // fonction correspondant à l'appui sur le bouton
  async rechercher() {
    // Effacer dans l'interface les résultats déjà affichés
    this.resultats.set(undefined);
    // Attendre le résultat de la recherche par le service et afficher ces résultats
    this.resultats.set(await this.musiqueService.searchMorceauxAsync(this.search));
  }


}
