import { Component, inject, OnInit, computed, signal, effect } from '@angular/core';
import { Pokemon } from '../shared/models/pokemon';
import { PokemonListItem } from '../pokemon-list-item/pokemon-list-item';
import { PokemonService } from '../services/pokemon-service';
import {RouterLink} from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Highlight } from '../directive/highlight';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.scss',
  imports: [PokemonListItem, RouterLink, DecimalPipe, Highlight],
})
export class PokemonList implements OnInit {
  private pokemonService = inject(PokemonService);
  loading = this.pokemonService.loading;
  error = this.pokemonService.error;

  //for saving
  private storageKey = 'pokemon-explorer.showTypes';
  showTypes = signal<boolean>(this.loadPreference());

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.showTypes()));
      } catch {
        // Storage is full or blocked.
      }
    });
  }
  ngOnInit(): void {
    this.pokemonService.getPokemonFromApi().subscribe((data) => {
      console.log(data);
    });
  }

  pokemonTypes = computed(() => [...new Set(this.pokemonList().map((pokemon) => pokemon.type))]);

  countByType(type: string): number {
    return this.pokemonList().filter((pokemon) => pokemon.type === type).length;
  }

  protected apiBaseUrl = this.pokemonService.apiBaseUrl;
  protected defaultCategory = this.pokemonService.defaultCategory;

  protected pokemonList = this.pokemonService.pokemonList;
  protected fireTypeCount = this.pokemonService.fireTypeCount;
  protected waterTypeCount = this.pokemonService.waterTypeCount;
  protected grassTypeCount = this.pokemonService.grassTypeCount;
  protected fightingTypeCount = this.pokemonService.fightingTypeCount;
  protected psychicTypeCount = this.pokemonService.psychicTypeCount;

  protected onPokemonOpened(pokemon: Pokemon): void {
    console.log('Pokemon has been opened:', pokemon);
  }

  removePokemon(id: number): void {
    this.pokemonService.removePokemon(id);
  }

  addRandomPokemon(): void {
    this.pokemonService.addRandomPokemon();
  }
  private loadPreference(): boolean {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? 'true');
    } catch {
      return true;
    }
  }
  toggleTypes(): void {
    this.showTypes.update((value) => !value);
  }
}
