import { JsonPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  imports: [JsonPipe],
  selector: 'monapp-validation',
  styleUrl: './validation.scss',
  templateUrl: './validation.html',
})
export class Validation {
  errors=input<any>();
  name=input<string>();

}
