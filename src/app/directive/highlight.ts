import { Directive, input, signal } from '@angular/core';
// ===== ATTRIBUTE DIRECTIVE WORKFLOW =====
// 1. Define an attribute selector.
// 2. Define host listeners and property bindings.
// 3. Receive configuration using input().
// 4. Import the directive into the component and apply it.



// DIRECTIVE - STEPS 1 & 2
// (event) listens for events.
// [property] dynamically changes an element property.
@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
    '[style.backgroundColor]': "active() ? (color() || '#F4F1EA') : ''",
  },
})
export class Highlight {
  constructor() {}

  // DIRECTIVE - STEP 3: Accept a custom highlight color.
  color = input('', { alias: 'appHighlight' });
  protected active = signal(false);
}
// DIRECTIVE - STEP 4: Import Highlight into the component.
// Example: <h2 appHighlight="lightblue">Heading</h2>
//
// For an image fallback directive, listen for (error)
// and use a [src] host binding to display a fallback image.
//
// See pokemon-list-item.ts for hostDirectives usage.
