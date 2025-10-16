import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Country } from '../../interface/country.interface';
import { DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-countries-list',
  imports: [
    DecimalPipe
  ],
  templateUrl: './countries-list.html',
  styleUrl: './countries-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountriesListComponent {

  router = inject(Router);
  countries = input.required<Country[]>();

  goToDetails(countryCode: string): void {
    this.router.navigate(['countries/detail/', countryCode]);
  }

}
