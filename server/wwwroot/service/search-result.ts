// ce modèle sert a afficher une liste de résultat de recherche
// indépendant du type d'objet recherché
export interface SearchResultModel{
    link: string // lien vers le morceau / film / mail
    libelle: string // affiché dans la liste
    icone: string //
    indication:string //
}