import { Routes } from '@angular/router';
import { DetailsPageComponent } from './details-page.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'details/42',
  },
  {
    path: 'details/:id',
    component: DetailsPageComponent,
  },
];
