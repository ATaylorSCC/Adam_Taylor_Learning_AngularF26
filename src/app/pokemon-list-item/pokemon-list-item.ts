import { Component, input, output } from '@angular/core';
import { PokemonList } from '../pokemon-list/pokemon-list';
import { Pokemon } from '../shared/models/pokemon';
import {RouterLink} from '@angular/router';
import { TitleCasePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { GenderLabelPipe } from '../pipes/gender-label-pipe';
import { PokemonNamePipe } from '../pipes/pokemon-name-pipe';
import { Highlight } from '../directive/highlight';
import { Confirm } from '../directive/confirm';



@Component({
  selector: 'app-pokemon-list-item',
  templateUrl: './pokemon-list-item.html',
  styleUrl: './pokemon-list-item.scss',
  imports: [
    RouterLink,
    TitleCasePipe,
    DecimalPipe,
    UpperCasePipe,
    GenderLabelPipe,
    PokemonNamePipe,
    Highlight,
    Confirm,
  ],
})
export class PokemonListItem {
  pokemon = input.required<Pokemon>();
  remove = output<number>();
  expanded = false;

  toggle(): void {
    this.expanded = !this.expanded;
  }
  removePokemon(): void {
    this.remove.emit(this.pokemon().id);
  }

  getTypeColor(): string {
    switch (this.pokemon().type) {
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
}

