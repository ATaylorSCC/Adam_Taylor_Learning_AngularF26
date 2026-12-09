import { Component, effect, inject, input, viewChild, ElementRef, afterNextRender } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PokemonService } from '../services/pokemon-service';
import { pokemonNameValidator } from '../validators/pokemon-name.validator';
import { pokemonGenerationValidator } from '../validators/pokemon-generation.validator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-pokemon-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './pokemon-form.html',
  styleUrl: './pokemon-form.scss',
})
export class PokemonForm {
  id = input<string>();

  private snackBar = inject(MatSnackBar);
  private fb = inject(FormBuilder);
  private pokemonService = inject(PokemonService);
  firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');

  types = [
    'Normal',
    'Fire',
    'Water',
    'Electric',
    'Grass',
    'Ice',
    'Fighting',
    'Poison',
    'Ground',
    'Flying',
    'Psychic',
    'Bug',
    'Rock',
    'Ghost',
    'Dragon',
    'Dark',
    'Steel',
    'Fairy',
  ];

  genders = ['Male', 'Female', 'Unknown'];

  pokemonForm = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(2), pokemonNameValidator]],
      type: ['', Validators.required],
      gender: [''],
      generation: [''],
    },

    {
      validators: pokemonGenerationValidator,
    },
  );

  constructor() {
    // this belongs here because this runs after the form is made. ngOnInit runs before the form is made so it wont have a "target"
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });
    effect(() => {
      const pokemonId = Number(this.id());

      if (this.id()) {
        const pokemon = this.pokemonService.pokemonList().find((p) => p.id === pokemonId);

        if (pokemon) {
          this.pokemonForm.patchValue({
            name: String(pokemon.name),
            type: pokemon.type,
            gender: pokemon.gender ?? '',
            generation: pokemon.generation,
          });
        }
      }
    });
  }
  protected readonly onsubmit = onsubmit;

  onSubmit(): void {
    if (this.pokemonForm.invalid) return;

    const value = this.pokemonForm.getRawValue();

    const pokemon = {
      id: this.id() ? Number(this.id()) : Date.now(),
      name: value.name ?? '',
      type: value.type ?? '',
      gender: value.gender ?? '',
      generation: value.generation ?? '',
    };

    if (this.id()) {
      this.pokemonService.updatePokemon(pokemon);
      this.snackBar.open('Pokemon updated', 'OK', { duration: 2000 });
    } else {
      this.pokemonService.addPokemon(pokemon);
      this.snackBar.open('Pokemon added', 'OK', { duration: 2000 });
    }


    this.pokemonForm.reset();
  }
}
