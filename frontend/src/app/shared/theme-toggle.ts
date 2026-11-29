import { Component, inject } from '@angular/core';
import { ThemeService } from '../core/services/theme.service';

/** Bouton flottant ☀️ / 🌙, visible sur toutes les pages. */
@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: `
    <button type="button" (click)="theme.basculer()"
            [attr.aria-label]="clair() ? 'Passer en mode sombre' : 'Passer en mode clair'"
            [title]="clair() ? 'Mode sombre' : 'Mode clair'"
            class="fixed bottom-5 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full
                   border border-noir-600 bg-noir-800 text-neon-bleu shadow-lg backdrop-blur
                   transition hover:scale-110 hover:glow-bleu">
      @if (clair()) {
        <!-- Lune : revenir au sombre -->
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>
        </svg>
      } @else {
        <!-- Soleil : passer au clair -->
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="4.5" fill="currentColor"/>
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
        </svg>
      }
    </button>
  `,
})
export class ThemeToggle {
  theme = inject(ThemeService);
  clair = () => this.theme.theme() === 'clair';
}