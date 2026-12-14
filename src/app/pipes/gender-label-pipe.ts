import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genderLabel',
})

// PIPE: Transform missing or empty values into a fallback.

export class GenderLabelPipe implements PipeTransform {
  transform(gender: string | null | undefined): string {
    if (!gender || gender.trim() === '') {
      return 'Unknown';
    }

    return gender;
  }
}

// Import GenderLabelPipe into the component.
// HTML: {{ pokemon().gender | genderLabel }}
// Chain with a built-in pipe: {{ pokemon().gender | genderLabel | uppercase }}
