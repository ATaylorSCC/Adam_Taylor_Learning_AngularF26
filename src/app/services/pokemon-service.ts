import { computed, effect, signal, inject } from '@angular/core';
import { Injectable } from '@angular/core';
import { Pokemon } from '../shared/models/pokemon';
import {APP_CONFIG} from '../config/app-config';
import { HttpClient } from '@angular/common/http';
import { PokemonApi } from '../shared/models/pokemon-api';
import { map, forkJoin, switchMap } from 'rxjs';


// ===== API WORKFLOW =====
// 1. Define interfaces for the API response and application data.
//    See shared/models/pokemon-api.ts and pokemon.ts.
// 2. Register provideHttpClient() in app.config.ts.
// 3. Inject HttpClient and create signals to store data.
// 4. Make the API request using http.get().
// 5. Transform the response if necessary using map().
// 6. Subscribe and update the signals.
// 7. Inject the service into a component and display the data.
//
// ===== PAGINATION WORKFLOW =====
// 1. Create a total signal in the service.
// 2. Accept pageIndex and pageSize in load().
// 3. Pass pagination parameters to the API.
// 4. Set total from the API response.
// 5. See pokemon-list.ts for page signals and onPage().
// 6. See pokemon-list.html for mat-paginator.
//
// ===== LOCAL STORAGE WORKFLOW =====
// 1. Create a unique storage key.
// 2. Initialize the signal using loadUserPokemon().
// 3. Use effect() to save whenever the signal changes.
// 4. Modify the signal using add, remove and update methods.


@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  // CONFIGURATION: API URL defined in app.config.ts.
  private config = inject(APP_CONFIG);
  defaultCategory = this.config.defaultCategory;
  apiBaseUrl = this.config.apiBaseUrl;
  // API - STEP 3: Inject HttpClient and create signals.
  private http = inject(HttpClient);
  error = signal<string | null>(null);
  loading = signal(false);
  // PAGINATION - STEP 1: Total available API results.
  total = signal(0);

  private apiPokemons = signal<Pokemon[]>([]);
  // LOCAL STORAGE - STEPS 1 & 2
  // Create a key and initialize the signal from saved data.
  private storageKey = 'pokemon-explorer.userPokemon';
  private userPokemons = signal<Pokemon[]>(this.loadUserPokemon());

  // COMPUTED: Combine API data and locally created data.
  pokemonList = computed(() => [...this.apiPokemons(), ...this.userPokemons()]);

  pokemonCount = computed(() => this.pokemonList().length);

  constructor() {
    effect(() => {
      console.log('Pokemon Index: ', this.pokemonCount());
    });

    // LOCAL STORAGE - STEP 3
    // Save automatically whenever userPokemons changes.
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.userPokemons()));
      } catch {
        // Storage is full
      }
    });

    this.load();
  }

  // LOCAL STORAGE - STEP 4: CRUD OPERATIONS
  // Use these patterns for reading list entries.
  // Add = spread, Delete = filter, Edit = map.

  addPokemon(pokemon: Pokemon): void {
    this.userPokemons.update((list) => [...list, pokemon]);
  }
  removePokemon(id: number): void {
    this.apiPokemons.update((list) => list.filter((pokemon) => pokemon.id !== id));

    this.userPokemons.update((list) => list.filter((pokemon) => pokemon.id !== id));
  }
  updatePokemon(pokemon: Pokemon): void {
    this.apiPokemons.update((list) => list.map((p) => (p.id === pokemon.id ? pokemon : p)));

    this.userPokemons.update((list) => list.map((p) => (p.id === pokemon.id ? pokemon : p)));
  }

  // COMPUTED / FILTERING
  // Automatically recalculate when the source signal changes.
  // Use filter() for reading or search .
  // Use sort() on a copied array for client-side sorting.

  fireTypePokemon = computed(() =>
    this.pokemonList().filter((p) => p.type === this.config.defaultCategory),
  );
  fireTypeCount = computed(() => this.fireTypePokemon().length);

  waterTypePokemon = computed(() => this.pokemonList().filter((p) => p.type === 'Water'));
  waterTypeCount = computed(() => this.waterTypePokemon().length);

  grassTypePokemon = computed(() => this.pokemonList().filter((p) => p.type === 'Grass'));
  grassTypeCount = computed(() => this.grassTypePokemon().length);

  electricTypePokemon = computed(() => this.pokemonList().filter((p) => p.type === 'Electric'));
  electricTypeCount = computed(() => this.electricTypePokemon().length);

  fightingTypePokemon = computed(() => this.pokemonList().filter((p) => p.type === 'Fighting'));
  fightingTypeCount = computed(() => this.fightingTypePokemon().length);

  psychicTypePokemon = computed(() => this.pokemonList().filter((p) => p.type === 'Psychic'));
  psychicTypeCount = computed(() => this.psychicTypePokemon().length);

  // SINGLE API REQUEST
  // Replace the hardcoded 'pikachu' with an ID parameter for a single api grab
  // to retrieve details for a specific pokemon.
  // The calling component must subscribe to the result.
  getPokemonFromApi() {
    return this.http
      .get<PokemonApi>(`${this.config.apiBaseUrl}/pokemon/pikachu`)
      .pipe(map((apiPokemon) => this.mapPokemon(apiPokemon)));
  }

  // API - STEP 5: RESPONSE MAPPING
  // Convert the API response interface into our application model.
  // Only necessary if the two data structures differ.
  mapPokemon(apiPokemon: PokemonApi): Pokemon {
    const type = apiPokemon.types[0]?.type.name ?? '';

    return {
      id: apiPokemon.id,
      name: apiPokemon.name,
      type: type.charAt(0).toUpperCase() + type.slice(1),
      gender: '',
      generation: '',
    };
  }

  // ===== MAIN API REQUEST =====
  // PAGINATION - STEP 2: Accept page index and page size.
  load(pageIndex: number = 0, pageSize: number = 20): void {
    // LOADING / ERROR: Reset states before making a request.
    this.loading.set(true);
    this.error.set(null);

    // API - STEP 4: Make the GET request.
    // The generic type describes the expected API response.
    this.http
      .get<{
        count: number;
        results: { name: string; url: string }[];
      }>(`${this.config.apiBaseUrl}/pokemon`, {
        // PAGINATION - STEP 3: Send query parameters.
        // Change these to match the provided API.
        // Search and sort parameters can also be passed here.
        params: {
          limit: pageSize,
          offset: pageIndex * pageSize,
        },
      })
      .pipe(
        // DEPENDENT API REQUESTS
        // switchMap: Make another request using the first response.
        // forkJoin: Wait for multiple HTTP requests to finish.
        // Not needed if the first response contains all required data.
        switchMap((response) => {
          // PAGINATION - STEP 4: Total results, NOT current page length.
          this.total.set(response.count);

          const requests = response.results.map((pokemon) =>
            this.http.get<PokemonApi>(pokemon.url),
          );

          return forkJoin(requests);
        }),
        // API - STEP 5: Transform the returned data.
        map((results) => results.map((pokemon) => this.mapPokemon(pokemon))),
      )
      // API - STEP 6: Execute request and update signals.
      // next handles success; error handles failure.
      .subscribe({
        next: (list) => {
          this.apiPokemons.set(list);
          this.error.set(null);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Could not load Pokemon.');
          this.loading.set(false);
        },
      });
  }
  // LOCAL STORAGE - STEP 2: Retrieve previously saved data.
  // JSON.parse converts stored strings back into objects.
  // Return an empty array if storage is empty or invalid.
  private loadUserPokemon(): Pokemon[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]');
    } catch {
      return [];
    }
  }
}
