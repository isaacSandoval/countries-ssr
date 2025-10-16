import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth',
        loadComponent: () => import('./features/auth/auth')
    },
    {
        path: '',
        loadComponent: () => import('./layouts/main-layout/main-layout'),
        children: [
            { path: 'home', loadComponent: () => import('./features/home/home') },
            { path: 'countries', loadChildren: () => import('./features/countries/countries.routes') },
            { path: '**', redirectTo: 'countries' }
        ]
    }
];
