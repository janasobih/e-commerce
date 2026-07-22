import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/service/auth-service';
import { IAuthLogin } from '../../core/model/auth.model';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private authService: AuthService) {}

  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  login() {
    console.log('login');
    this.authService.login(this.loginForm.value as IAuthLogin).subscribe({
      next: (res) => {
        // console.log(res.jwt);
      },
      error: (err) => {
        // console.log(err);
      },
    });
  }
}
