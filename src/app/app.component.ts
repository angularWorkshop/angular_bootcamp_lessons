import { Component } from '@angular/core';

// TODO: Import signal, linkedSignal, computed from '@angular/core'

interface Product {
  id: string;
  name: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly products: Product[] = [
    { id: '1', name: 'Laptop' },
    { id: '2', name: 'Phone' },
    { id: '3', name: 'Tablet' },
  ];

  // TODO: Declare selectedId, editName (resets when the selection changes), originalName and isModified

  protected selectProduct(id: string): void {
    // TODO: set selectedId
  }
}
