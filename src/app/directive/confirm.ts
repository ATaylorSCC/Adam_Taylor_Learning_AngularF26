import { Directive, input, output } from '@angular/core';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
// ===== CONFIRMATION DIRECTIVE WORKFLOW =====
// 1. Create a directive with an attribute selector.
// 2. Listen for a click using host.
// 3. Receive a confirmation message using input().
// 4. Open the dialog and pass the message.
// 5. Emit an event if the user confirms.
// 6. Apply the directive in the component's HTML.


// DIRECTIVE - STEPS 1 & 2: Attribute selector and host listener.
@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'confirmDelete()',
  },
})
export class Confirm {
  private dialog = inject(MatDialog);
  constructor() {}

  // DIRECTIVE - STEP 3: Receive input and define output.
  // alias allows the selector to also accept a value.
  question = input('', { alias: 'appConfirm' });
  confirmed = output<void>();
  // DIRECTIVE - STEP 4: Open dialog and pass data.
  confirmDelete(): void {
    this.dialog
      .open(ConfirmDialog, {
        data: { message: this.question() },
      })
      // DIRECTIVE - STEP 5: Wait for the dialog result.
      // Only emit if the user explicitly confirms.
      .afterClosed()
      .subscribe((ok) => {
        if (ok === true) {
          this.confirmed.emit();
        }
      });
  }
}
// STEP 6: Import Confirm into the component and use:
// appConfirm="Are you sure?" (confirmed)="removePokemon()"
// See pokemon-list-item.html.
