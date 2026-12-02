import { Component, inject, Injector, LOCALE_ID, OnInit, signal, Signal } from '@angular/core';
import { MusiqueService } from '../../../../models/musique-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MorceauModel } from '../../../../models/morceau';
import { NotificationService } from '../../../services/notification-service';
import { App } from '../../../app';
import { DatePipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { OuinonPipe } from '../../../controls/pipes/ouinon-pipe';

@Component({
  imports: [TitleCasePipe, DatePipe, DecimalPipe, OuinonPipe, RouterLink],
  providers:[{provide:LOCALE_ID,useValue:'fr'}],
  selector: 'monapp-morceau-details',
  styleUrl: './morceau-details.scss',
  templateUrl: './morceau-details.html',
})
export class MorceauDetails implements OnInit {


  musiqueService = inject(MusiqueService);
  activatedRoute = inject(ActivatedRoute);
  router=inject(Router);
  // je demande une instance de l'injecteur
  injector=inject(Injector);
  // L'injecteur peut me fournir une instance d'un component parent
  appComponent=inject(App);
  


  // Utilisation d'un objet signal => permetre de mettre à jour l'UI en fonction des changements
  morceau = signal<MorceauModel | undefined>(undefined);

  ngOnInit(): void {
   
    // Rechercher dans la route (url) la clé du morceau
    this.activatedRoute.params // params est un observable (rxjs) => me permet de souscrire aux changements de route
      .subscribe(async params => {
        // cette fonction va être exécutée à chaque changement de route
        // params contient les paramètres trouvés dans la route
        // url /morceau/details/trk_001 avec une route /morceau/details/:cle
        let cle = params["cle"];
        this.morceau.set(undefined);
        // Exécuter readMorceauAsync => Morceau à afficher
        try {
          let m=await this.musiqueService.readMorceauAsync(cle)
          this.morceau.set(m);
          this.appComponent.title.set(m.titre);
        } catch (error:any) {
          // Demande du service NotificationService directement à l'Injector
          // => pour éviter de demander un service dont on a pas forcément besoin
          let notificationService=this.injector.get(NotificationService);
          notificationService.addNotification({message:"Erreur dans l'accès à cette donnée", criticite:"danger", timeout:4000})
          this.router.navigateByUrl("/morceau/search");
        }

      });
  }




}
