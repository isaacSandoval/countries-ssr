import { Routes } from "@angular/router";

export const countriesRoutes: Routes = [
    {
        path: 'by-name',
        loadComponent: () => import('./by-name/by-name.component')
    },
    {
        path: 'detail/:code',
        loadComponent: () => import('./country-detail/country-detail')
    },
    {
        path: 'by-code',
        loadComponent: () => import('./by-code/by-code')
    },
    {
        path: 'by-region',
        loadComponent: () => import('./by-region/by-region')
    },
    {
        path: '**',
        redirectTo: 'by-name'
    }
]

export default countriesRoutes;