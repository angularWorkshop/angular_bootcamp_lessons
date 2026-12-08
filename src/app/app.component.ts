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
    this.filtersOpen = true;
    this.focusTarget = 'filters-search';
  }

  protected applyFilters(): void {
    this.filtersOpen = false;
    this.liveMessage = 'Showing the filtered results.';
    this.focusTarget = 'results-heading';
  }

  protected cancelFilters(): void {
    this.filtersOpen = false;
    this.liveMessage = 'Filters closed without changes.';
    this.focusTarget = 'open-filters';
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
