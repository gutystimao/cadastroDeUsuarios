import { Routes } from '@angular/router';
import { Clientes } from './clientes/clientes';
import { App } from './app';
import { Usuarios } from './usuarios/usuarios';
import { Products } from './products/products';



export const routes: Routes = [
    // { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '', component: App },
    { path: 'clientes', component: Clientes },
    { path: 'usuarios', component: Usuarios },
    { path: 'products', component: Products}
];
