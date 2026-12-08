import { CommonModule } from '@angular/common';
import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'app-tab',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section *ngIf="isActive()" data-testid="tab-panel">
      <ng-content></ng-content>
    </section>
  `,
})
export class TabComponent {
  @Input() title = '';
  // A signal inside, so the panel updates even when TabsComponent switches tabs during change detection.
  protected readonly isActive = signal(false);

  get active(): boolean {
    return this.isActive();
  }

  set active(value: boolean) {
    this.isActive.set(value);
  }
}
