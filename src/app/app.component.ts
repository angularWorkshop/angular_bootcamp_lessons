import { Component } from '@angular/core';

// TODO: Import inject, computed from '@angular/core'
// TODO: Import toSignal from '@angular/core/rxjs-interop'
// TODO: Import UserService

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // TODO: Inject UserService and turn getUsers() into the users signal (empty array before the first value)
  // TODO: Derive totalCount and adminCount from users
}
