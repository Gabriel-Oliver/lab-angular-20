import { Component, computed, inject, signal } from '@angular/core';
import { Poke } from '../../services/poke';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-pokemon-details',
  imports: [],
  templateUrl: './pokemon-details.html',
  styleUrl: './pokemon-details.scss',
})
export class PokemonDetails {
  private poke = inject(Poke);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  pokemonName = signal(this.route.snapshot.params['name']);

  detailResource = this.poke.detail(this.pokemonName);

  detail = computed(() => {
    console.log(this.detailResource.value());
    return this.detailResource.value() ?? undefined;
  });

  goBack() {
    this.router.navigate(['/pokemons']);
  }
}
