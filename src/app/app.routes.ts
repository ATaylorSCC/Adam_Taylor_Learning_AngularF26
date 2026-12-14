import { Routes } from '@angular/router';
import { editGuard } from './guards/edit-guard';

// ===== ROUTING WORKFLOW =====
// 1. Generate the required page components.
// 2. Define lazy-loaded routes in app.routes.ts
// 3. Configure provideRouter in app.config.ts.
// 4. Add router-outlet in app.html.
// 5. Add navigation using routerLink in HTML files.
// 6. Receive route parameters using input() in the destination component.

export const routes: Routes = [
  // LAZY LOADING: Loads the component only when visiting the route.
  // Change the path, import location and component name.
  {
    path: 'pokemon',
    loadComponent: () => import('./pokemon-list/pokemon-list').then((m) => m.PokemonList),
  },
  {
    path: 'pokemon/add',
    loadComponent: () => import('./pokemon-form/pokemon-form').then((m) => m.PokemonForm),
  },
  {
    path: 'pokemon/saved',
    loadComponent: () => import('./saved-pokemon/saved-pokemon').then((m) => m.SavedPokemon),
  },
  {
    path: 'pokemon/edit/:id',
    loadComponent: () => import('./pokemon-form/pokemon-form').then((m) => m.PokemonForm),
    canActivate: [editGuard],
  },
  {
    path: 'pokemon/:id',
    loadComponent: () => import('./pokemon-detail/pokemon-detail').then((m) => m.PokemonDetail),
  },
  {
    path: '',
    redirectTo: 'pokemon',
    pathMatch: 'full',
  },
];
