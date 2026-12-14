import { Component, signal } from '@angular/core';
import { PokemonList } from './pokemon-list/pokemon-list';
import { RouterOutlet, RouterLink } from '@angular/router';
import { inject } from '@angular/core';
import { EditGuard } from './services/edit-guard';
import { LoadingService } from './services/loading';
import { ErrorService } from './services/error';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
// ===== RESPONSIVE NAVIGATION WORKFLOW =====
// 1. Import the required Angular Material modules.
// 2. Inject BreakpointObserver.
// 3. Observe the screen size and convert the result to a signal.
// 4. Use @if(isHandset()) in app.html to display mobile navigation.
// 5. Use mat-sidenav for mobile and mat-toolbar for desktop.
@Component({
  selector: 'app-root',
  imports: [
    PokemonList,
    // ROUTING: Required for router-outlet and routerLink.
    RouterOutlet,
    RouterLink,
    // MATERIAL - STEP 1: Import modules used in the HTML.
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // RESPONSIVE - STEP 2: Inject BreakpointObserver.
  private breakpoints = inject(BreakpointObserver);
  // RESPONSIVE - STEP 3: Detect mobile screen sizes.
  // map() extracts the boolean result.
  // toSignal() converts the Observable into a signal.
  isHandset = toSignal(this.breakpoints.observe(Breakpoints.Handset).pipe(map((r) => r.matches)), {
    initialValue: false,
  });
  protected readonly title = signal('adam_taylor_Learning_Angular_F26');
  name = 'Adam Taylor';
  // ROUTE GUARD: Controls access to editing routes.
  editGuard = inject(EditGuard);
  // GLOBAL LOADING / ERROR: Shared services used by interceptors.
  // Display their signals in app.html.
  loadingService = inject(LoadingService);
  errorService = inject(ErrorService);
  //project = 'my-first-project';
}
// RESPONSIVE - STEPS 4 & 5: See app.html.
// MATERIAL THEME: See styles.scss.
// ROUTE GUARDS: See guards/edit-guard.ts.
// INTERCEPTORS: See app.config.ts and interceptors folder.
