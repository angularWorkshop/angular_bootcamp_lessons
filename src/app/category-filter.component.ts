import { Component } from '@angular/core';

// TODO: Import input, output from '@angular/core'

@Component({
  selector: 'app-category-filter',
  standalone: true,
  template: `
    <!-- TODO: Implement the filter template -->
    <!-- Button for each category: data-testid="category-{name}" -->
    <!-- Clear button: data-testid="clear-btn" -->
    <div class="filter" data-testid="filter">
      <p>TODO: implement category filter</p>
    </div>
  `,
})
export class CategoryFilterComponent {
  // TODO: Declare the categories signal input and the selected / cleared outputs
}
