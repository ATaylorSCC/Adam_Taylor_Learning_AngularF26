import { Component, inject, OnInit, computed, signal, effect } from '@angular/core';
import { Pokemon } from '../shared/models/pokemon';
import { PokemonListItem } from '../pokemon-list-item/pokemon-list-item';
import { PokemonService } from '../services/pokemon-service';
import {RouterLink} from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Highlight } from '../directive/highlight';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss',
  imports: [
    PokemonListItem,
    RouterLink,
    DecimalPipe,
    Highlight,
    MatProgressBarModule,
    MatButtonModule,
    MatPaginatorModule,
  ],
})
export class PokemonList implements OnInit {
  private snackBar = inject(MatSnackBar);

  // API - STEP 7: Inject the service into the component.
  // Reference service signals directly to keep the UI reactive.
  private pokemonService = inject(PokemonService);
  loading = this.pokemonService.loading;
  error = this.pokemonService.error;

  // PAGINATION - STEP 5: Create pagination signals.
  // total comes from the API response in pokemon-service.ts.
  pageIndex = signal(0);
  pageSize = signal(20);
  total = this.pokemonService.total;

  // LOCAL STORAGE - STEPS 1 & 2: Save a user preference.
  private storageKey = 'pokemon-explorer.showTypes';
  showTypes = signal<boolean>(this.loadPreference());

  constructor() {
    // LOCAL STORAGE - STEP 3: Automatically save changes.
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.showTypes()));
      } catch {
        // Storage is full or blocked.
      }
    });
  }
  // API: Example of subscribing to a service method.
  ngOnInit(): void {
    this.pokemonService.getPokemonFromApi().subscribe((data) => {
      console.log(data);
    });
  }
  // COMPUTED: Generate a list of unique categories.
  // Set removes duplicate values.
  pokemonTypes = computed(() => [...new Set(this.pokemonList().map((pokemon) => pokemon.type))]);

  countByType(type: string): number {
    return this.pokemonList().filter((pokemon) => pokemon.type === type).length;
  }

  protected apiBaseUrl = this.pokemonService.apiBaseUrl;
  protected defaultCategory = this.pokemonService.defaultCategory;

  // API - STEP 7: Expose the service data to the HTML.
  protected pokemonList = this.pokemonService.pokemonList;
  protected fireTypeCount = this.pokemonService.fireTypeCount;
  protected waterTypeCount = this.pokemonService.waterTypeCount;
  protected grassTypeCount = this.pokemonService.grassTypeCount;
  protected fightingTypeCount = this.pokemonService.fightingTypeCount;
  protected psychicTypeCount = this.pokemonService.psychicTypeCount;

  protected onPokemonOpened(pokemon: Pokemon): void {
    console.log('Pokemon has been opened:', pokemon);
  }
  // CRUD: Component calls the service to modify data.
  // MATERIAL: Display a snackbar after the operation.
  removePokemon(id: number): void {
    this.pokemonService.removePokemon(id);
    this.snackBar.open('Pokemon deleted', 'OK', { duration: 2000 });
  }

  // LOCAL STORAGE - STEP 2: Load the saved preference.
  // Defaults to true if no preference exists.
  private loadPreference(): boolean {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? 'true');
    } catch {
      return true;
    }
  }
  // LOCAL STORAGE - STEP 4: Update the signal.
  // The effect in the constructor automatically saves it.
  toggleTypes(): void {
    this.showTypes.update((value) => !value);
  }
  getTypeColor(type: String): string {
    switch (type) {
      case 'Fire':
        return '#FFD6CC';
      case 'Water':
        return '#CCE5FF';
      case 'Grass':
        return '#D4EDDA';
      case 'Electric':
        return '#FFF3B0';
      case 'Psychic':
        return '#F8C8DC';
      case 'Bug':
        return '#E2EDB7';
      case 'Fighting':
        return '#E8B4A0';
      case 'Normal':
        return '#E5E5E5';
      default:
        return '#F4F1EA';
    }
  }
  // PAGINATION - STEP 5: Handle the paginator's page event.
  // Update pagination signals and reload the API results.

  onPage(event: PageEvent): void {
    if (event.pageSize !== this.pageSize()) {
      this.pageIndex.set(0);
    } else {
      this.pageIndex.set(event.pageIndex);
    }

    this.pageSize.set(event.pageSize);

    this.pokemonService.load(this.pageIndex(), this.pageSize());
  }
}
