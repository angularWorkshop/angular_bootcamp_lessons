import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly title = 'Preferences Sync';
  protected readonly storageKey = 'preferences-sync';
  protected readonly theme = signal<'light' | 'dark'>('light');
  protected readonly compactMode = signal(false);
  protected readonly syncedTitle = signal('');
  protected readonly syncedSnapshot = signal('');

  constructor() {
    effect(() => {
      const theme = this.theme();
      const compactMode = this.compactMode();

      document.title = `${theme === 'light' ? 'Light mode' : 'Dark mode'} - ${compactMode ? 'Compact' : 'Comfortable'}`;
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({
          theme,
          compactMode,
        }),
      );
    });
  }

  protected toggleTheme(): void {
    this.theme.update(value => (value === 'light' ? 'dark' : 'light'));
  }

  protected toggleCompactMode(): void {
    this.compactMode.update(value => !value);
  }

  protected readSyncedValues(): void {
    this.syncedTitle.set(document.title);
    this.syncedSnapshot.set(localStorage.getItem(this.storageKey) ?? 'nothing stored');
  }

  protected currentTitleLabel(): string {
    return this.theme() === 'light' ? 'Light mode' : 'Dark mode';
  }

  protected compactModeLabel(): string {
    return this.compactMode() ? 'Compact mode: On' : 'Compact mode: Off';
  }
}
