import { Component } from '@angular/core';

type PageState = 'loading' | 'success' | 'empty' | 'error';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected state: PageState = 'empty';
  protected products: Product[] = [];

  // TODO: каждый метод переводит страницу в своё состояние (что именно — в задании урока)
  showLoading(): void {}

  showSuccess(): void {}

  showEmpty(): void {}

  showError(): void {}
}
