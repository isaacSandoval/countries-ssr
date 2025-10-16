import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CountriesListComponent } from "../components/countries-list/countries-list";
import { rxResource } from '@angular/core/rxjs-interop'
import { of } from 'rxjs';
import { CountriesService } from '../services/countries-service';

@Component({
  selector: 'app-by-name',
  imports: [
    CountriesListComponent
  ],
  templateUrl: './by-name.component.html',
  styleUrl: './by-name.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ByNameComponent {

  countriesService = inject(CountriesService);
  query = signal(''); 

  countriesResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      if (params.query.length === 0) return of([]);
      return this.countriesService.getCountriesByName(params.query);
    }
  });
}
