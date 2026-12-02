import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { routes } from './app.routes';
import { MusiqueService } from '../models/musique-service';
import { MusiqueRam } from './services/musique-ram';
import { NotificationService } from './services/notification-service';
import { MusiqueHttp } from './services/musique-http';

export const appConfig: ApplicationConfig = {
  // Services mis à disposition pour les Component, Directives, tous les éléments utilisés par angular
  providers: [
    provideBrowserGlobalErrorListeners(),
     provideRouter(routes, 
        // Permet d'obtenir les paramètres de routage sous forme de signal dans un component
        withComponentInputBinding(), 
        // permet d'avoir la route après un hash
        withHashLocation()
       ),
    // Le constructeur demande une instance de MusiqueService
    // Mais l'injecteur va instancier MusiqueRam
    {provide:MusiqueService, useClass:MusiqueHttp},
    NotificationService,
    // Ici, j'enregistre une valeur LOCALE_ID correspondant à la clé utilisée pour enregistre la locale
    // dans main.ts
   // {provide:LOCALE_ID, useValue:"fr"}
  ]
};
