import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { MorceauSearch } from './pages/morceau/morceau-search/morceau-search';
import { MorceauDetails } from './pages/morceau/morceau-details/morceau-details';
import { MorceauEdit } from './pages/morceau/morceau-edit/morceau-edit';

export const routes: Routes = [
    {path:"", redirectTo:"accueil", pathMatch:"full"},
    {path:"accueil", component:Accueil},  // domaine.fr/accueil
    {path:"morceau/search",component:MorceauSearch}, // domaine.fr/morceau/search
    {path:"morceau/details/:cle", component:MorceauDetails},// domaine.fr/morceau/details/trk_001
    {path:"morceau/edit/:cle", component:MorceauEdit},
    {path:"**", redirectTo:"accueil"}
];
