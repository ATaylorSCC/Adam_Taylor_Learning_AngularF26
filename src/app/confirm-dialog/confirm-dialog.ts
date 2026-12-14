import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
// DIALOG - STEP 1: Create a component for the dialog.
// Import MatDialogModule and MatButtonModule.
@Component({
  selector: 'app-confirm-dialog',
  imports: [MatButtonModule, MatDialogModule],
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.scss',
})
export class ConfirmDialog {
  // DIALOG - STEP 2: Receive data passed from dialog.open().
  // See confirm.ts for where the message is passed.
  data = inject<{ message: string }>(MAT_DIALOG_DATA);
}

// NEXT: confirm-dialog.html for displaying data and returning a result.
