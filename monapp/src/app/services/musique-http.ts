import { Service } from '@angular/core';
import { MusiqueService } from '../../models/musique-service';
import { MorceauModel } from '../../models/morceau';
import { MorceauSearchModel } from '../../models/morceau-search';
import { SearchResultModel } from '../../models/search-result';

@Service()
export class MusiqueHttp implements MusiqueService {
    async searchMorceauxAsync(search: MorceauSearchModel): Promise<SearchResultModel[]> {
        // lancement de la requete au server
        let reponse = await fetch(`http://localhost:4201/morceau?text=${search.text ?? ''}&annee=${search.annee ?? ''}`);
        // Désérialisation de la repnse en json
        let resultats = await reponse.json() as SearchResultModel[];
        return resultats;
    }
    createMorceauAsync(morceau: MorceauModel): Promise<MorceauModel> {
        throw new Error('Method not implemented.');
    }


    async readMorceauAsync(cle: string): Promise<MorceauModel> {
        // Get /morceau/details?cle=
        let reponse = await fetch(`http://localhost:4201/morceau/details?cle=${cle}`);
        // Désérialisation de la repnse en json
        let resultat = await reponse.json() as MorceauModel;
        return resultat;
    }
    async updateMorceauAsync(cle: string, morceau: MorceauModel): Promise<MorceauModel> {
        // Création du POST vers le server avec en json le morceau
        let requete=await fetch(`http://localhost:4201/morceau/edit?cle=${cle}`,{
            method:"POST",
            body:JSON.stringify(morceau),
            headers:{
                "content-type":"application/json"
            }
        }) ;
        // désérialisation de la réponse du server
        let resultat=await requete.json() as MorceauModel;
        return resultat;
    }
    deleteMorceauAsync(cle: string): Promise<void> {
        throw new Error('Method not implemented.');
    }

}
