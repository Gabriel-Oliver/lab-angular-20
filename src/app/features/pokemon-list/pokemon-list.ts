import { Component, computed, inject, signal } from '@angular/core';
import { Poke } from '../../services/poke';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pokemon-list',
  imports: [RouterLink],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss',
})
export class PokemonList {
  limit = signal(12);
  offset = signal(0);

  poke = inject(Poke);
  pokemonResource = this.poke.list({ limit: this.limit, offset: this.offset });

  pokemons = computed(() => {
    const response = this.pokemonResource.value()?.results ?? [];
    return response;
  });

  nextPage() {
    this.offset.set(this.offset() + this.limit());
  }

  prevPage() {
    if (this.offset() >= this.limit()) {
      this.offset.set(this.offset() - this.limit());
    }
  }
}
