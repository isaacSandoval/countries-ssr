import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountriesService } from '../services/countries-service';
import { map, tap } from 'rxjs';
import { DecimalPipe, Location } from '@angular/common';
import { CountryDetailTableComponent } from "./country-detail-table/country-detail-table";
import { CountryDetails } from '../interface/country.interface';
import { Meta, Title } from '@angular/platform-browser';


@Component({
  selector: 'app-country-detail',
  imports: [
    DecimalPipe,
    CountryDetailTableComponent
],
  templateUrl: './country-detail.html',
  styleUrl: './country-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CountryDetailComponent {

  activatedRoute = inject(ActivatedRoute);
  countriesService = inject(CountriesService);
  location = inject(Location);
  title = inject(Title);
  meta = inject(Meta);

  countryCode = signal(this.activatedRoute.snapshot.params['code']);

  countryDetails = signal<CountryDetails | null>(null);

  countryResource = rxResource({
    params: () => ({ code: this.countryCode() }),
    stream: ({ params }) => {
      return this.countriesService.getCountryByCode(params.code).pipe(
        map(countries => countries[0]),
        tap(country => {
          this.title.setTitle(`${country.name.common} details`);
          this.meta.updateTag({ name: 'description', content: `Content of ${country.name.common}` })
        }),
        tap(country => {
          this.countryDetails.set({
            coatOfArms: country.coatOfArms.svg,
            cca3: country.cca3,
            timezone: country.timezones[0]
          })
        })
      );
    }
  });

  goBack(): void {
    this.location.back();
  }

}
