import { computed, effect, signal, inject } from '@angular/core';
import { Injectable } from '@angular/core';
import { Pokemon } from '../shared/models/pokemon';
import {APP_CONFIG} from '../config/app-config';
import { HttpClient } from '@angular/common/http';
import { PokemonApi } from '../shared/models/pokemon-api';
import { map, forkJoin, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private config = inject(APP_CONFIG);
  defaultCategory = this.config.defaultCategory;
  apiBaseUrl = this.config.apiBaseUrl;
  private http = inject(HttpClient);
  error = signal<string | null>(null);
  loading = signal(false);
  total = signal(0);

  private apiPokemons = signal<Pokemon[]>([]);
  private storageKey = 'pokemon-explorer.userPokemon';
  private userPokemons = signal<Pokemon[]>(this.loadUserPokemon());

  pokemonList = computed(() => [...this.apiPokemons(), ...this.userPokemons()]);

  pokemonCount = computed(() => this.pokemonList().length);

  constructor() {
    effect(() => {
      console.log('Pokemon Index: ', this.pokemonCount());
    });

    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.userPokemons()));
      } catch {
        // Storage is full
      }
    });

    this.load();
  }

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

  // for the sake of the bonus mark week 4
  /*
  addRandomPokemon(): void {
    const randomPokemon = [
      { id: 7, name: 'Bulbasaur', gender: 'Male', type: 'Grass', generation: 'First' },
      { id: 8, name: 'Vulpix', gender: 'Female', type: 'Fire', generation: 'First' },
      { id: 9, name: 'Psyduck', gender: 'Male', type: 'Water', generation: 'First' },
      { id: 10, name: 'Abra', gender: 'Male', type: 'Psychic', generation: 'First' },
    ];


    const random = Math.floor(Math.random() * randomPokemon.length);

    this.addPokemon(randomPokemon[random]);
  }
*/
  getPokemonFromApi() {
    return this.http
      .get<PokemonApi>(`${this.config.apiBaseUrl}/pokemon/pikachu`)
      .pipe(map((apiPokemon) => this.mapPokemon(apiPokemon)));
  }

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

  load(pageIndex: number = 0, pageSize: number = 20): void {
    this.loading.set(true);
    this.error.set(null);

    this.http
      .get<{
        count: number;
        results: { name: string; url: string }[];
      }>(`${this.config.apiBaseUrl}/pokemon`, {
        params: {
          limit: pageSize,
          offset: pageIndex * pageSize,
        },
      })
      .pipe(
        switchMap((response) => {
          this.total.set(response.count);

          const requests = response.results.map((pokemon) =>
            this.http.get<PokemonApi>(pokemon.url),
          );

          return forkJoin(requests);
        }),
        map((results) => results.map((pokemon) => this.mapPokemon(pokemon))),
      )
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

  private loadUserPokemon(): Pokemon[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]');
    } catch {
      return [];
    }
  }
}
