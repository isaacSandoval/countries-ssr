import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CountriesService } from '../services/countries-service';
import { of } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-by-code',
  imports: [],
  templateUrl: './by-code.html',
  styleUrl: './by-code.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ByCodeComponent {
  
  countriesService = inject(CountriesService);
  router = inject(Router);

  code = signal<string>('');

  countriesResource = rxResource({
    params: () => ({ code: this.code() }),
    stream: ({ params }) => {
      if (params.code.length == 0) return (of([]));
      return this.countriesService.getCountryByCode(params.code);
    }
  });

  goToDetails(): void {
    if (this.countriesResource.hasValue()) {
      this.router.navigateByUrl(`/countries/detail/${this.code()}`);
    }
  }

}
