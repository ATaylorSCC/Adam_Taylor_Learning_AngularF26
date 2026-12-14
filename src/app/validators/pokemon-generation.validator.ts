import { AbstractControl, ValidationErrors } from '@angular/forms';

export function pokemonGenerationValidator(control: AbstractControl): ValidationErrors | null {
  const type = control.get('type')?.value;
  const generation = control.get('generation')?.value;

  if (type?.toLowerCase() === 'fairy' && Number(generation) === 1) {
    return { invalidGeneration: true };
  }

  return null;
}
// CROSS-FIELD VALIDATOR
// 1. Retrieve the controls using control.get().
// 2. Check the relationship between their values.
// 3. Return an error object if invalid, or null if valid.
// 4. Apply to the entire form group in pokemon-form.ts.
// 5. Check pokemonForm.hasError('invalidGeneration') in HTML.
