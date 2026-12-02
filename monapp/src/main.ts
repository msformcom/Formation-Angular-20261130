import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Enregistrement dans mon application des informations spécifiques à une langue / pays
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
registerLocaleData(localeFr, 'fr');


bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
