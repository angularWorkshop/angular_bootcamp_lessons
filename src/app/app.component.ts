import { Component } from '@angular/core';

// TODO: Import signal, resource, inject from '@angular/core'
// TODO: Import ProductService

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // TODO: Inject ProductService

  protected readonly productIds = [1, 2, 3];

  // TODO: Declare the selectedId signal (product 1 by default)

  // TODO: Declare productResource with resource(): it reloads when selectedId changes

  protected selectProduct(id: number): void {
    // TODO: set selectedId
  }
}
