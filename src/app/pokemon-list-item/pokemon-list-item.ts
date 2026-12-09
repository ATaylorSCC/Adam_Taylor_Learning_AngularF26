import { Component, inject, input, output } from '@angular/core';
import { PokemonList } from '../pokemon-list/pokemon-list';
import { Pokemon } from '../shared/models/pokemon';
import {RouterLink} from '@angular/router';
import { TitleCasePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { GenderLabelPipe } from '../pipes/gender-label-pipe';
import { PokemonNamePipe } from '../pipes/pokemon-name-pipe';
import { Highlight } from '../directive/highlight';
import { Confirm } from '../directive/confirm';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';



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
    Confirm,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
  ],
  hostDirectives: [
    {
      directive: Highlight,
      inputs: ['appHighlight: highlightColor'],
    },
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
}

