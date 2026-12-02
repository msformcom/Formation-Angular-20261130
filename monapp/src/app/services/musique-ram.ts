import { Service } from '@angular/core';
import { MusiqueService } from '../../models/musique-service';
import { MorceauModel } from '../../models/morceau';
import { MorceauSearchModel } from '../../models/morceau-search';
import { SearchResultModel } from '../../models/search-result';

@Service()
export class MusiqueRam implements MusiqueService {
    data: MorceauModel[]=[
  {
    "cle": "trk_001",
    "artiste": "Daft Punk",
    "titre": "Around the World",
    "dureeSecondes": 429,
    "dateSortie": new Date("1997-04-07T00:00:00.000Z"),
    "francais": true
  },
  {
    "cle": "trk_002",
    "artiste": "Christine and the Queens",
    "titre": "Saint Claude",
    "dureeSecondes": 238,
    "dateSortie": new Date( "2014-06-02T00:00:00.000Z"),
    "francais": true
  },
  {
    "cle": "trk_003",
    "artiste": "Fleetwood Mac",
    "titre": "Dreams",
    "dureeSecondes": 257,
    "dateSortie": new Date( "1977-02-04T00:00:00.000Z"),
    "francais": false
  },
  {
    "cle": "trk_004",
    "artiste": "Stromae",
    "titre": "Alors on danse",
    "dureeSecondes": 206,
    "dateSortie": new Date("2009-09-21T00:00:00.000Z"),
    "francais": true
  }
]
    searchMorceauxAsync(search: MorceauSearchModel): Promise<SearchResultModel[]> {
        let r1= this.data
        if(search.text){
            r1=r1.filter(c=>c.artiste.indexOf(search.text!)>-1|| c.titre.indexOf(search.text!)>-1);
        }
        if(search.annee){
            r1=r1.filter(c=>c.dateSortie.getFullYear()==search.annee)
        }
        
        let resultat=r1.map(c=>({   libelle:c.titre, 
                                     indication:c.dateSortie.getFullYear().toString(), 
                                     link:"/morceau/details/"+c.cle} as SearchResultModel))
        return Promise.resolve(resultat);
    }
    createMorceauAsync(morceau: MorceauModel): Promise<MorceauModel> {
        throw new Error('Method not implemented.');
    }
    readMorceauAsync(cle: string): Promise<MorceauModel> {
        let resultat=this.data.find(c=>c.cle==cle);
        // Morceau non trouvé => retour d'une promesse non tenue (excuse)
        if(!resultat){
            return Promise.reject(new Error("Le morceau n'est pas trouvé"));
        }
     
        return new Promise((resolve,reject)=>{
            // Constructeur de Promesse
            // resolve() pour resoudre la promesse
            // reject  pour la rejeter
            setTimeout(() => {
                resolve(resultat);
            }, 500);
        });
    }
    async updateMorceauAsync(cle: string, morceau: MorceauModel): Promise<MorceauModel> {
        morceau.artiste=morceau.artiste.toUpperCase();
        await this.deleteMorceauAsync(cle)

        this.data.push(morceau);
        return morceau;
    }
    deleteMorceauAsync(cle: string): Promise<void> {

        this.data=this.data.filter(m=>m.cle!=cle);
        return Promise.resolve();
    }
    
}
