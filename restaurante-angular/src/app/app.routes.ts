import { Routes } from '@angular/router';

import { Inicio } from './pages/inicio/inicio';
import { Menu } from './pages/menu/menu';
import { Nosotros } from './pages/nosotros/nosotros';
import { Contacto } from './pages/contacto/contacto';
import { Reservas } from './pages/reservas/reservas';

export const routes: Routes = [
  { path: 'inicio', component: Inicio },
  { path: 'menu', component: Menu },
  { path: 'nosotros', component: Nosotros },
  { path: 'contacto', component: Contacto },
  { path: 'reservas', component: Reservas },
  { path: '**', redirectTo: 'inicio' }
];