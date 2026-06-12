import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-login-form',
  standalone: true,
  templateUrl: './login.html',
})
export class LoginForm {
  loginForm = new FormGroup({
    email: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.email,
        Validators.minLength(11),
        Validators.maxLength(100),
        Validators.required,
      ],
    }),
    password: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.minLength(8), Validators.maxLength(50), Validators.required],
    }),
  });

  authService = inject(AuthService);

  onSubmit() {
    const { email, password } = this.loginForm.getRawValue();

    this.authService.handleLogin(email, password);
  }
}
