import { AfterViewChecked, Component, ElementRef, inject } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewChecked {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly title = 'Filters and Results Focus Flow';
  protected filtersOpen = false;
  protected liveMessage = 'Results are ready.';
  protected focusTarget = 'open-filters';
  private focusedTarget = this.focusTarget;

  protected openFilters(): void {
    // TODO: open the filters panel and move the focus target inside it.
  }

  protected applyFilters(): void {
    // TODO: close the panel, announce the updated results, and move focus to the results heading.
  }

  protected cancelFilters(): void {
    // TODO: close the panel and restore focus to the button that reopens filters.
  }

  // Ready-made: after each render, moves real focus to the element named in focusTarget.
  ngAfterViewChecked(): void {
    if (this.focusTarget === this.focusedTarget) {
      return;
    }
    const element = this.host.nativeElement.querySelector<HTMLElement>(`[data-testid="${this.focusTarget}"]`);
    if (element) {
      element.focus();
      this.focusedTarget = this.focusTarget;
    }
  }
}
