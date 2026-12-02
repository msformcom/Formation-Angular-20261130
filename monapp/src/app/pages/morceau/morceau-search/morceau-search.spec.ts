import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MorceauSearch } from './morceau-search';
import { MusiqueService } from '../../../../models/musique-service';
import { MusiqueRam } from '../../../services/musique-ram';
import { provideRouter, RouterModule } from '@angular/router';

describe('MorceauSearch', () => {
  let component: MorceauSearch;
  let fixture: ComponentFixture<MorceauSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers:[
          provideRouter([]),
         {provide:MusiqueService, useClass:MusiqueRam}
      ],
      imports: [MorceauSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(MorceauSearch);
    component = fixture.componentInstance;
   // await fixture.whenStable();
  });

  it('Affiche 4 resultats au départ', async () => {
    // Component créé correctement
    expect(component).toBeTruthy();
   // Résultats pas encore arrivés
    expect(component.resultats()).toBe(undefined);
    // Je m'assure que l'interface a été mise à jour
    fixture.detectChanges();
    // Vérifier la présence du spinner <div class="spinner-border"...
    let spinner=(fixture.nativeElement as HTMLElement).querySelector("div.spinner-border");
    expect(spinner).toBeTruthy();

    // Attente de la fin des opérations asynchrones
    await fixture.whenStable();
    // Vérifier la valeur des résultats dans le component
    expect(component.resultats()).toBeTruthy();
    expect(component.resultats()?.length).toBe(4);
    // Metre à jour l'interface
    fixture.detectChanges();
    // Je vérifie le combre de résultats affiches
    let searchResults=(fixture.nativeElement as HTMLElement).querySelectorAll("[data-test-id='search-result']");
    expect(searchResults.length).toBe(4);
    let libelles=(fixture.nativeElement as HTMLElement).querySelectorAll("[data-test-id='search-result-libelle']");
      expect(searchResults.length).toBe(4);
    let texteLibelle1=libelles[0].innerHTML;
    expect(texteLibelle1).toBe("Around the World")
  });


});
