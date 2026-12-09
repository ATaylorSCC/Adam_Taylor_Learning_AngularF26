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
  private pokemonService = inject(PokemonService);
  loading = this.pokemonService.loading;
  error = this.pokemonService.error;

  //pagination
  pageIndex = signal(0);
  pageSize = signal(20);
  total = this.pokemonService.total;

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
    this.snackBar.open('Pokemon deleted', 'OK', { duration: 2000 });
  }

  /*
  addRandomPokemon(): void {
    this.pokemonService.addRandomPokemon();
  }
  */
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
