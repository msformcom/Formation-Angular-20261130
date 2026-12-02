import { Component } from '@angular/core';
import { TimeCounter } from '../../controls/directives/time-counter';

@Component({
  imports: [TimeCounter],
  selector: 'monapp-accueil',
  styleUrl: './accueil.scss',
  templateUrl: './accueil.html',
})
export class Accueil {}
