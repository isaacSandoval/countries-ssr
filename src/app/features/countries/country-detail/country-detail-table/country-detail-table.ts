import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CountryDetails } from '../../interface/country.interface';

@Component({
  selector: 'app-country-detail-table',
  imports: [],
  templateUrl: './country-detail-table.html',
  styleUrl: './country-detail-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryDetailTableComponent {

  countryDetails = input.required<CountryDetails | null>();

}
