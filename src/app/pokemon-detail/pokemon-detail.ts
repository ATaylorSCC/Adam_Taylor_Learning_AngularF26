import { Component, input, inject, computed, OnInit, OnDestroy } from '@angular/core';
import {PokemonService} from '../services/pokemon-service';
import { Saved } from '../services/saved';

@Component({
  selector: 'app-pokemon-detail',
  imports: [],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.scss',
})
export class PokemonDetail implements OnInit, OnDestroy {
  // ROUTING - STEP 6: Receive the route parameter.
  // Must match :id in app.routes.ts.
  // Requires withComponentInputBinding() in app.config.ts
  id = input<string>();

  private startTime = Date.now();
  savedService = inject(Saved);

  private pokemonService = inject(PokemonService);

  // ROUTING - STEP 6: Retrieve the item using the route ID.
  // computed() updates when the ID or Pokemon list changes.
  // If the detail page requires a separate API request:
  // Use effect() to call the service method when the ID changes.
  // Subscribe to the response and store the result in a signal.
  // Display the signal's data in the HTML using @if.
  pokemon = computed(() => {
    const pokemonId = Number(this.id());
    return this.pokemonService.pokemonList().find((p) => p.id === pokemonId);
  });

  ngOnInit(): void {
    const id = this.id();

    console.log('[lifecycle] opened: Pokemon ' + id);
  }

  ngOnDestroy(): void {
    const seconds = Math.round((Date.now() - this.startTime) / 1000);
    const name = this.pokemon()?.name;

    console.log('[lifecycle] closed: ' + name + ' after ' + seconds + ' seconds');
  }
}
