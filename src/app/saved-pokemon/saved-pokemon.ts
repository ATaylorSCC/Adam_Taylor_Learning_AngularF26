import { Component, inject, computed } from '@angular/core';
import { PokemonService } from '../services/pokemon-service';
import { Saved } from '../services/saved';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-saved-pokemon',
  imports: [RouterLink],
  templateUrl: './saved-pokemon.html',
  styleUrl: './saved-pokemon.scss',
})
export class SavedPokemon {
  private pokemonService = inject(PokemonService);
  private savedService = inject(Saved);

  // FILTERING: Only display Pokemon whose IDs are saved.
  // computed() automatically updates when either signal changes.
  savedPokemon = computed(() =>
    this.pokemonService.pokemonList().filter((pokemon) => this.savedService.isSaved(pokemon.id)),
  );
}
