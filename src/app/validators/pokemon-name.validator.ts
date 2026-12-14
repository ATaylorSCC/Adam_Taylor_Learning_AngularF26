import { AbstractControl, ValidationErrors } from '@angular/forms';

export function pokemonNameValidator(control: AbstractControl): ValidationErrors | null {
  const name = control.value;

  if (name && name.trim().length === 0) {
    return { whitespace: true };
  }

  return null;
}
// INDIVIDUAL FIELD VALIDATOR
// 1. Retrieve the field value using control.value.
// 2. Check the validation condition.
// 3. Return an error object if invalid, or null if valid.
// 4. Add the function to the field's validators in pokemon-form.ts.
// 5. Check controls.name.hasError('whitespace') in HTML.
