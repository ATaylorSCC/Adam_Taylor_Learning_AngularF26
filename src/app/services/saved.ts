import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Saved {
  constructor() {
    effect(() => {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(this.saved()));
      } catch {
        // Storage is full or blocked.
      }
    });
  }
  private storageKey = 'pokemon-explorer.saved';
  private saved = signal<number[]>(this.load());
  savedIds = this.saved.asReadonly();

  toggle(id: number): void {
    if (this.isSaved(id)) {
      this.saved.update((ids) => ids.filter((savedId) => savedId !== id));
    } else {
      this.saved.update((ids) => [...ids, id]);
    }
  }

  isSaved(id: number): boolean {
    return this.saved().includes(id);
  }

  private load(): number[] {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? '[]');
    } catch {
      return [];
    }
  }
}
