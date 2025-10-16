import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { CountriesService } from '../services/countries-service';
import { CountriesListComponent } from '../components/countries-list/countries-list';

@Component({
  selector: 'app-by-region',
  imports: [
    CountriesListComponent
  ],
  templateUrl: './by-region.html',
  styleUrl: './by-region.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ByRegionComponent {

  countriesService = inject(CountriesService);
  region = signal<string>('');

  countriesResource = rxResource({
    params: () => ({ region: this.region() }),
    stream: ({params}) => {
      if (!params.region || params.region.length === 0 ) return of([]);
      return this.countriesService.getCountriesByRegion(params.region);
    }
  });

}
