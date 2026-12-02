import { Component, Input } from '@angular/core';
import { SearchResultModel } from '../../../models/search-result';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'monapp-search-results',
  styleUrl: './search-results.scss',
  templateUrl: './search-results.html',
})
export class SearchResults {

  @Input()
  results:SearchResultModel[]| undefined;
}
