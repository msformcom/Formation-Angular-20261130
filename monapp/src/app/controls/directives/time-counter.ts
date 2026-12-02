import { Directive, ElementRef, HostBinding, HostListener, inject, OnInit, signal } from '@angular/core';

@Directive({
  selector: '[monappTimeCounter]',
  exportAs:"monappTimeCounter" // Permettre d'obtenir une référence vers la directive à partir de l'élément
})
export class TimeCounter implements OnInit {

  // obtenir une référence vers l'objet du DOM associé à cette directive
  elementRef=inject(ElementRef);

  ngOnInit(): void {
    // JS Classique => j'ajoute un gestionnaire d'évènement à l'élément sur lequel la directive est appliquée
   // ( this.elementRef.nativeElement as HTMLElement).addEventListener("mouseenter",this.entree)
  }

  timeEntree: number| undefined;
  totalMs=signal(0);

    @HostListener("mouseenter")
  entree(){
    this.timeEntree=Date.now(); // nb ms depuis 01/01/1970
  }

  //j'ajoute un gestionnaire d'évènement à l'élément sur lequel la directive est appliquée
  @HostListener("mouseleave")
  sortie(){
    this.totalMs.update(t=>t+Date.now()-this.timeEntree!);
    this.timeEntree=undefined;
  }

  @HostBinding("class.mouse-in")
  get isMouseIn(){
    return this.timeEntree!=undefined
  }


}
