import { Injectable, effect, signal } from '@angular/core';

export type Theme = 'sombre' | 'clair';

/** Gère le mode sombre / clair et mémorise le choix dans le navigateur. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
    private readonly cle = 'dalal-theme';

    theme = signal<Theme>(this.lire());

    constructor() {
        effect(() => {
            const t = this.theme();
            document.documentElement.classList.toggle('clair', t === 'clair');
            try { localStorage.setItem(this.cle, t); } catch { /* navigation privée */ }
        });
    }

    basculer(): void {
        const html = document.documentElement;
        html.classList.add('theme-transition');
        this.theme.update((t) => (t === 'clair' ? 'sombre' : 'clair'));
        setTimeout(() => html.classList.remove('theme-transition'), 350);
    }

    private lire(): Theme {
        try {
            const v = localStorage.getItem(this.cle);
            if (v === 'clair' || v === 'sombre') return v;
        } catch { /* ignore */ }
        return 'sombre'; // mode actuel par défaut
    }
}