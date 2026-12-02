"use strict";
// npm init
// npm i express @types/express
// npm i cors @types/cors
// npm i typescript
// Initialisation de la config de compilation ts
// npx tsc --init
// npx tsc --watch pour lancer la compilation auto des ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const musique_ram_1 = require("./wwwroot/service/musique-ram");
const cors_1 = __importDefault(require("cors"));
// Créer le serveur web
let app = (0, express_1.default)();
let musiqueService = new musique_ram_1.MusiqueRam();
// CORS => Cross Origin Request Security
// Empeche une requete d'un domaine d'aller vers un autre domaine
// avec cors => Autorise
app.use((0, cors_1.default)());
// Ajout du parsing du json contenu dans le body de la requete
app.use(express_1.default.json());
// POST : url => /morceau/edit?cle=trk_001 + morceau en json dans le body
app.post("/morceau/edit", async (req, res) => {
    let cle = req.query["cle"];
    let morceau = req.body; // Je prends l'objet qui est dans le body de la requete
    morceau.dateSortie = new Date(morceau.dateSortie);
    console.log("Edition du morceau " + cle);
    console.log(morceau);
    await musiqueService.updateMorceauAsync(cle, morceau);
    return await musiqueService.readMorceauAsync(cle);
});
app.get("/morceau/details", async (req, res) => {
    let cle = req.query["cle"];
    console.log(cle);
    let resultat = await musiqueService.readMorceauAsync(cle);
    res.send(resultat);
});
// localhost:4201/morceau?text=t&annee=1994
app.get("/morceau", async (req, res) => {
    let text = req.query["text"];
    let annee = req.query["annee"];
    let resultat = await musiqueService.searchMorceauxAsync({ text: text, annee: annee });
    res.send(resultat);
});
// Le server doit distribuer les fichiers dans wwwroot
app.use(express_1.default.static("wwwroot"));
// Ecouter le port 4201
app.listen(4201, () => { console.log("Serveur à l'écoute"); });
