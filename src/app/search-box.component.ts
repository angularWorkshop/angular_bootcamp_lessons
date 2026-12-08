import { Component } from '@angular/core';

// TODO: Import viewChild, ElementRef, output from '@angular/core'

@Component({
  selector: 'app-search-box',
  standalone: true,
  template: `
    <!-- TODO: Implement search box template -->
    <!-- Input: #searchInput, data-testid="search-input", placeholder="Type to search..." -->
    <!-- Report every change of the input text to the parent -->
    <!-- Button: data-testid="focus-btn", text "Focus", click calls focusInput() -->
    <!-- Button: data-testid="clear-btn", text "Clear & Focus", click calls clearAndFocus() -->
    <div class="search-box" data-testid="search-box">
      <p>TODO: implement search box</p>
    </div>
  `,
})
export class SearchBoxComponent {
  // TODO: Get the input element with a viewChild signal query
  // TODO: Declare the queryChange output (string)
  // TODO: Add methods for typing, Focus and Clear & Focus
}
