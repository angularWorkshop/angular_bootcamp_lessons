import { Component } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormBuilder, Validators } from '@angular/forms';
import { Observable, map, switchMap, timer } from 'rxjs';
import { EmailReservationService } from './email-reservation.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly title = 'Early Access Email Gate';
  protected readonly signupForm = this.formBuilder.nonNullable.group({
    email: this.formBuilder.nonNullable.control('', {
      validators: [Validators.required, Validators.email],
      asyncValidators: [this.uniqueEmailValidator()],
    }),
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly emailReservationService: EmailReservationService,
  ) {}

  protected get emailControl() {
    return this.signupForm.controls.email;
  }

  private uniqueEmailValidator(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<Record<string, true> | null> =>
      timer(300).pipe(
        switchMap(() => this.emailReservationService.isTaken(String(control.value).trim())),
        map((isTaken) => (isTaken ? { emailTaken: true } : null)),
      );
  }
}
