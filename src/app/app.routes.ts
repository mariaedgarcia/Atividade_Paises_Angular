import { Routes } from '@angular/router';
import { PaisesList } from './pages/paises-list/paises-list';
import { PaisDetail } from './pages/pais-detail/pais-detail';

export const routes: Routes = [

    {
        path: 'paises',
        component: PaisesList
    },
    {
        path: 'paises/:id',
        component: PaisDetail
    },
    {
        path: '',
        redirectTo: '/paises',
        pathMatch: 'full'
    }
];