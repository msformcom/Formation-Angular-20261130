import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ouinon',
})
export class OuinonPipe implements PipeTransform {
  transform(value: boolean, ouiString="Oui",nonString="Non"): string {
    return value ? ouiString:nonString;
  }
}
