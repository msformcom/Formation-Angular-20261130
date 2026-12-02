// npm init
// npm i express @types/express
// npm i cors @types/cors
// npm i typescript
// Initialisation de la config de compilation ts
// npx tsc --init
// npx tsc --watch pour lancer la compilation auto des ts

import  express from "express";
import { MusiqueRam } from "./wwwroot/service/musique-ram";
import cors from "cors";
import { MorceauModel } from "./wwwroot/service/morceau";
// Créer le serveur web
let app=express();
let musiqueService=new MusiqueRam();

// CORS => Cross Origin Request Security
// Empeche une requete d'un domaine d'aller vers un autre domaine
// avec cors => Autorise
app.use(cors())

// Ajout du parsing du json contenu dans le body de la requete
app.use(express.json());
// POST : url => /morceau/edit?cle=trk_001 + morceau en json dans le body
app.post("/morceau/edit",async (req,res)=>{
    let cle=req.query["cle"] as string;
    let morceau=req.body as MorceauModel; // Je prends l'objet qui est dans le body de la requete
    morceau.dateSortie=new Date(morceau.dateSortie);
    console.log("Edition du morceau "+cle);
    console.log(morceau);
    await musiqueService.updateMorceauAsync(cle,morceau);
    return await musiqueService.readMorceauAsync(cle);
})

app.get("/morceau/details",async(req,res)=>{
        let cle=req.query["cle"] as string;
    console.log(cle);
    let resultat=await musiqueService.readMorceauAsync(cle);
    res.send(resultat);
})

// localhost:4201/morceau?text=t&annee=1994
app.get("/morceau",async (req,res)=>{
    let text=req.query["text"] as string;
    let annee=req.query["annee"] as any;
    let resultat= await musiqueService.searchMorceauxAsync({text:text,annee:annee});
    res.send(resultat);
})

// Le server doit distribuer les fichiers dans wwwroot
app.use(express.static("wwwroot"));


// Ecouter le port 4201
app.listen(4201,()=>{console.log("Serveur à l'écoute")});