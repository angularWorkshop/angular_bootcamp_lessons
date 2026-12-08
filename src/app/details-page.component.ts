import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LessonDetails } from './lesson-data.service';

@Component({
  selector: 'app-details-page',
  template: `
    <article class="details" data-testid="details-page">
      <h2 data-testid="details-title">{{ title }}</h2>
      <p data-testid="details-id">Route id: {{ routeId }}</p>
    </article>
  `,
})
export class DetailsPageComponent {
  private readonly route = inject(ActivatedRoute);

  routeId = '';
  title = '';

  constructor() {
    this.route.data.subscribe((data) => {
      const lesson = data['lesson'] as LessonDetails | undefined;
      this.routeId = lesson?.id ?? 'unknown';
      this.title = lesson?.title ?? 'Unavailable lesson';
    });
  }
}
