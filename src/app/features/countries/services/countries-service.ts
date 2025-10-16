import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Country } from '../interface/country.interface';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class CountriesService {

    private http = inject(HttpClient);

    getCountriesByName(query: string): Observable<Country[]> {
        return this.http.get<Country[]>(
            `${environment.API_URL}/name/${query}`
        );
    }

    getCountryByCode(code: string): Observable<Country[]> {
        return this.http.get<Country[]>(
            `${environment.API_URL}/alpha/${code}`
        );
    }

    getCountriesByRegion(region: string): Observable<Country[]> {
        return this.http.get<Country[]>(
            `${environment.API_URL}/region/${region}`
        );
    }

}