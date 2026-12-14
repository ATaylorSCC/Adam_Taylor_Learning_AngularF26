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

// ===== REACTIVE FORM WORKFLOW =====
// 1. Import ReactiveFormsModule and inject FormBuilder.
// 2. Create the form group and its controls.
// 3. Apply built-in and custom validators.
// 4. Bind the form to HTML using [formGroup] and formControlName.
// 5. Display validation errors in the HTML.
// 6. Handle submission using (ngSubmit) and onSubmit().
//
// ===== ADD / EDIT WORKFLOW =====
// 1. Receive the optional ID from the route.
// 2. Use effect() and patchValue() to prepopulate in edit mode.
// 3. Validate and retrieve the form values.
// 4. Create the object, preserving the ID if editing.
// 5. Call the appropriate service method.
// 6. Display feedback and reset or navigate away.
@Component({
  selector: 'app-pokemon-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './pokemon-form.html',
  styleUrl: './pokemon-form.scss',
})
export class PokemonForm {
  // ROUTING - STEP 6 / ADD-EDIT - STEP 1
  // ID present = edit mode. No ID = add mode.
  id = input<string>();
  //These injects give the component access to existing services

  // FORM - STEP 1: Inject FormBuilder.
  private snackBar = inject(MatSnackBar);
  private fb = inject(FormBuilder);
  private pokemonService = inject(PokemonService);
  // VIEW CHILD: Access the HTML element marked #firstField.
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

  // FORM - STEPS 2 & 3: Create controls and apply validators.
  // Syntax: field: [defaultValue, validators]
  // required = mandatory field
  // minLength/maxLength = character count
  // min/max = numeric value
  // Use [] to group multiple validators.
  // See validators folder for custom validation.
  pokemonForm = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(2), pokemonNameValidator]],
      type: ['', Validators.required],
      gender: [''],
      generation: [''],
    },

    {
      //This is used between 2 form controls, generation and type. this gets applied to whole form group
      validators: pokemonGenerationValidator,
    },
  );

  constructor() {
    // this belongs here because this runs after the form is made. ngOnInit runs before the form is made so it wont have a "target"
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });
    //When the form is made we want to prefill the information if there is a currently selected pokemon
    effect(() => {
      //this is for the route to update the pokemon id number to match
      const pokemonId = Number(this.id());

      //edit mode check
      if (this.id()) {
        const pokemon = this.pokemonService.pokemonList().find((p) => p.id === pokemonId);

        //patchValue() fills existing form with data. edit or preloading values.
        if (pokemon) {
          this.pokemonForm.patchValue({
            name: String(pokemon.name),
            type: pokemon.type,
            gender: pokemon.gender ?? '', // the ?? '' is a fallback value
            generation: pokemon.generation,
          });
        }
      }
    });
  }
  protected readonly onsubmit = onsubmit;

  //call this from the HTML
  onSubmit(): void {
    // ADD-EDIT - STEP 3: Prevent invalid submissions.
    if (this.pokemonForm.invalid) return;

    //get the values from the form
    const value = this.pokemonForm.getRawValue();

    // ADD-EDIT - STEP 4: Build the object from form values.
    // Preserve existing ID when editing; generate one when adding.
    const pokemon = {
      id: this.id() ? Number(this.id()) : Date.now(), //if were editing preserve the id, if were making a new one make a random now id
      name: value.name ?? '',
      type: value.type ?? '',
      gender: value.gender ?? '',
      generation: value.generation ?? '',
    };
    // ADD-EDIT - STEP 5: Call the appropriate service method.
    // See pokemon-service.ts for add/update implementations.
    if (this.id()) {
      this.pokemonService.updatePokemon(pokemon);
      this.snackBar.open('Pokemon updated', 'OK', { duration: 2000 });
    } else {
      this.pokemonService.addPokemon(pokemon);
      this.snackBar.open('Pokemon added', 'OK', { duration: 2000 });
    }
    // ADD-EDIT - STEP 6: Reset the form after submission.
    // To navigate instead, inject Router and use
    // this.router.navigate(['/pagename']);
    this.pokemonForm.reset();
  }
}
