import { Routes } from '@angular/router';
import { LandingPage } from './features/landing-page/landing-page';
import { PokemonList } from './features/pokemon-list/pokemon-list';
import { PokemonDetails } from './features/pokemon-details/pokemon-details';

export const routes: Routes = [
  {
    path: '',
    component: LandingPage,
  },
  {
    path: 'pokemons',
    component: PokemonList,
  },
  {
    path: 'pokemon/:name',
    component: PokemonDetails,
  },
];
