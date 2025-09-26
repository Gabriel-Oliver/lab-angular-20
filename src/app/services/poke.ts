import { Injectable, resource, Signal } from '@angular/core';
import { Pokemon, PokemonListResponse } from '../interfaces/poke';

@Injectable({
  providedIn: 'root',
})
export class Poke {
  api = 'https://pokeapi.co/api/v2/';
  list(params: { limit: Signal<number>; offset: Signal<number> }) {
    return resource({
      params: () => ({ limit: params.limit(), offset: params.offset() }),
      loader: async ({ params, abortSignal }): Promise<PokemonListResponse> => {
        return (
          await fetch(this.api + `pokemon?limit=${params.limit}&offset=${params.offset}`, {
            signal: abortSignal,
          })
        ).json();
      },
    });
  }
  detail(pokemon: Signal<string>) {
    return resource({
      params: () => ({
        pokemon: pokemon(),
      }),
      loader: async ({ params, abortSignal }): Promise<Pokemon> => {
        return (
          await fetch(this.api + '/pokemon/' + params.pokemon, {
            signal: abortSignal,
          })
        ).json();
      },
    });
  }
}
