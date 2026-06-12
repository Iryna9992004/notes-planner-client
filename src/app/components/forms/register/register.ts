import { Component, inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AuthService } from '../../../services/auth-service';
import { Store } from '@ngrx/store';

@Component({
  selector: 'app-register-form',
  standalone: true,
  templateUrl: './register.html',
})
export class Register {
  store$ = inject(Store);

  registerForm = new FormGroup({
    email: new FormControl('', { nonNullable: true }),
    password: new FormControl('', { nonNullable: true }),
  });

  authService = inject(AuthService);

  onSubmit() {
    const { email, password } = this.registerForm.getRawValue();

    this.authService.handleRegister(email, password);
  }
}
