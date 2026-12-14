import { Pipe, PipeTransform } from '@angular/core';
// ===== CUSTOM PIPE WORKFLOW =====
// 1. Create a pipe: ng generate pipe pipes/pokemon-name
// 2. Define the pipe name using @Pipe.
// 3. Implement transform() to format the value.
// 4. Import the pipe into the component.
// 5. Apply the pipe in the HTML.


// PIPE - STEP 2: Name used in the HTML.
@Pipe({
  name: 'pokemonName',
})
// PIPE - STEP 3: Receive a value and optional parameter.
// Additional parameters are passed using : in the HTML.
export class PokemonNamePipe implements PipeTransform {
  transform(name: string | number | null | undefined, prefix: string = ''): string {
    if (name === null || name === undefined || String(name).trim() === '') {
      return 'Unknown';
    }

    return prefix ? prefix + ' ' + name : String(name);
  }
}

// PIPE - STEP 4: Add PokemonNamePipe to component imports.
// PIPE - STEP 5: {{ pokemon().name | pokemonName:'Meet' }}
// Pipes can be chained: {{ pokemon().name | pokemonName:'Meet' | titlecase }}
// See pokemon-list-item.ts and pokemon-list-item.html.
