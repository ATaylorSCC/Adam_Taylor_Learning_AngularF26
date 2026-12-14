import { Injectable, signal, effect } from '@angular/core';
// ===== LOCAL STORAGE WORKFLOW =====
// 1. Create a unique storage key.
// 2. Load saved data when initializing the signal.
// 3. Use effect() to automatically save changes.
// 4. Expose a readonly signal to other components.
// 5. Modify the signal using update().
@Injectable({
  providedIn: 'root',
})
export class Saved {
  constructor() {
    // LOCAL STORAGE - STEP 3: Automatically save changes.
    // JSON.stringify converts the array into a string.
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.saved()));
      } catch {
        // Storage is full or blocked.
      }
    });
  }

  // LOCAL STORAGE - STEPS 1 & 2: Define key and load data.
  private storageKey = 'pokemon-explorer.saved';
  private saved = signal<number[]>(this.load());
  // LOCAL STORAGE - STEP 4: Allow reading but not modifying
  // the signal directly from other components.
  savedIds = this.saved.asReadonly();
  // LOCAL STORAGE - STEP 5: Add or remove an ID.
  // filter() removes an item; spread adds an item.
  toggle(id: number): void {
    if (this.isSaved(id)) {
      this.saved.update((ids) => ids.filter((savedId) => savedId !== id));
    } else {
      this.saved.update((ids) => [...ids, id]);
    }
  }
  // Check whether an ID exists in the saved array.
  isSaved(id: number): boolean {
    return this.saved().includes(id);
  }
  // LOCAL STORAGE - STEP 2: Retrieve stored data.
  // JSON.parse converts the string back into an array.
  // Default to an empty array if missing or invalid.
  private load(): number[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]');
    } catch {
      return [];
    }
  }
}
// To store full objects instead of IDs, replace
// number[] with your interface array (e.g. ReadingEntry[]).
// See pokemon-service.ts for adding, editing and deleting objects.
