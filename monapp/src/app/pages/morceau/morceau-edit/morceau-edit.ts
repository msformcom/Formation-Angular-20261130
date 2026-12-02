import { Component, effect, inject, input, OnInit, signal } from '@angular/core';
import { MusiqueService } from '../../../../models/musique-service';
import { MorceauModel } from '../../../../models/morceau';
import { NotificationService } from '../../../services/notification-service';
import { JsonPipe, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Validation } from '../../../controls/validation/validation';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule, JsonPipe, Validation],
  selector: 'monapp-morceau-edit',
  styleUrl: './morceau-edit.scss',
  templateUrl: './morceau-edit.html',
})
export class MorceauEdit {

  constructor() {
    effect(async () => {
      // cette fonction sera automatiquement exécutée lorsque un signal utilisé dans son implémentation
      // change de valeur
      try {
        this.morceau.set(await this.musiqueService.readMorceauAsync(this.cle()));
      } catch (error) {
        this.notificationService.addNotification({ message: "Erreur dans l'accès à cette donnée", criticite: "danger", timeout: 4000 });
        this.location.back();// retour à la page précédente
      }
    });
  }

  // Demander le MusiqueService
  musiqueService = inject(MusiqueService);
  notificationService = inject(NotificationService);
  location = inject(Location); // service qui gère la navigation
  router = inject(Router); // service qui gère la navigation

  // clé sera déduite de la route
  // /morceau/edit/:cle

  // Signal pour la clé
  cle = input.required<string>();

  // Signal pour le morceau à afficher
  morceau = signal<MorceauModel | undefined>(undefined);

  async updateMorceau() {
    try {
      await this.musiqueService.updateMorceauAsync(this.cle(), this.morceau()!);
      this.router.navigateByUrl("/morceau/details/" + this.cle())
    } catch (error) {
      this.notificationService.addNotification({ message: "Erreur dans la mise à jour", criticite: "warning", timeout: 4000 });

    }

  }




  // utiliser la méthode readMorceauAsync(cle)
  // si morceau => Afficher formulaire sinon afficher une erreur => Liste des morceau
  // Attendre que l'utilisateur valide le formulaire
  // => utiliser la updateMorceauAsync


}
