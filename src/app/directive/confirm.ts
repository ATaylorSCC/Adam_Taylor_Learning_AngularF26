import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'confirmDelete()',
  },
})
export class Confirm {
  constructor() {}
  question = input('', { alias: 'appConfirm' });
  confirmed = output<void>();

  confirmDelete(): void {
    if (confirm(this.question())) {
      this.confirmed.emit();
    }
  }
}
