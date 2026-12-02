import { MorceauModel } from "./morceau";
import { MorceauSearchModel } from "./morceau-search";
import { SearchResultModel } from "./search-result";

// SCRUD sur Morceaux
// Search - Create - Read - Update - Delete
// On remplace interface par classe 100% abstraite car interface n'existe pas en js
export abstract class MusiqueService{
    // Search
    abstract  searchMorceauxAsync(search: MorceauSearchModel):Promise<SearchResultModel[]>
    // Create
     abstract  createMorceauAsync(morceau:MorceauModel):Promise<MorceauModel>
    // Read
     abstract  readMorceauAsync(cle:string):Promise<MorceauModel>
    // Update
     abstract  updateMorceauAsync(cle:string, morceau:MorceauModel):Promise<MorceauModel>
    // Delete
     abstract  deleteMorceauAsync(cle:string):Promise<void>

}