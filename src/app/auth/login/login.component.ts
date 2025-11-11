import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import {
  trigger,
  style,
  animate,
  transition,
} from '@angular/animations';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  animations: [
    trigger('fadeInContainer', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('800ms ease-out', style({ opacity: 1 })),
      ]),
    ]),
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
})
export class LoginComponent {
  step = 1;
  loading = false;

  emailForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  passwordForm = this.fb.group({
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(private fb: FormBuilder, private toastr: ToastrService,
    private router: Router
  ) { }

  get email() {
    return this.emailForm.get('email');
  }
  get password() {
    return this.passwordForm.get('password');
  }

  handleEmailSubmit() {
    if (this.emailForm.invalid) {
      this.emailForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      if (this.email?.value === 'test@example.com') {
        this.step = 2;
        this.toastr.success('Email verified! Please enter your password.');
      } else {
        this.toastr.error('Email not found.');
      }
    }, 1000);
  }

  handleLogin() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      if (this.password?.value === '123456') {
        this.toastr.success('Login successful!');
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 800);
      } else {
        this.toastr.error('Invalid password.');
      }
    }, 1200);
  }
}
