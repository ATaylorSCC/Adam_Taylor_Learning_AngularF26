import { Directive, input, output } from '@angular/core';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'confirmDelete()',
  },
})
export class Confirm {
  private dialog = inject(MatDialog);
  constructor() {}
  question = input('', { alias: 'appConfirm' });
  confirmed = output<void>();

  confirmDelete(): void {
    this.dialog
      .open(ConfirmDialog, {
        data: { message: this.question() },
      })
      .afterClosed()
      .subscribe((ok) => {
        if (ok === true) {
          this.confirmed.emit();
        }
      });
  }
}
