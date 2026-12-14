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


// Import everything used within the component's HTML.
@Component({
  selector: 'app-pokemon-list-item',
  templateUrl: './pokemon-list-item.html',
  styleUrl: './pokemon-list-item.scss',
  imports: [
    RouterLink,
    // PIPE - STEP 4: Import built-in and custom pipes.
    TitleCasePipe,
    DecimalPipe,
    UpperCasePipe,
    GenderLabelPipe,
    PokemonNamePipe,

    // DIRECTIVE: Import to use appConfirm in HTML.
    Confirm,
    // MATERIAL: Import modules for cards, buttons and icons.
    MatCardModule,
    MatButtonModule,
    MatIconModule,
  ],
  // HOST DIRECTIVES: Apply a directive to the entire component.
  // Expose appHighlight to the parent using the alias highlightColor.
  hostDirectives: [
    {
      directive: Highlight,
      inputs: ['appHighlight: highlightColor'],
    },
  ],
})
export class PokemonListItem {
  // COMPONENT COMMUNICATION - STEP 1: Receive data from parent.
  // Parent HTML: [pokemon]="pokemon"
  pokemon = input.required<Pokemon>();
  // COMPONENT COMMUNICATION - STEP 2: Define an output event.
  // Parent HTML: (remove)="removePokemon($event)"
  remove = output<number>();
  expanded = false;
  // Toggle conditional content using @if(expanded) in HTML.
  toggle(): void {
    this.expanded = !this.expanded;
  }
  // COMPONENT COMMUNICATION - STEP 3: Emit data to the parent.
  // The parent receives the ID through $event.
  // The parent then calls the service to perform the deletion.
  removePokemon(): void {
    this.remove.emit(this.pokemon().id);
  }
}

// See pokemon-list.html for parent input/output bindings.
// See pokemon-list.ts for handling the emitted event.
// See pokemon-list-item.html for pipes, directives and Material.
