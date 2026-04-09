import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService} from '../../../services/auth.service';
import { LoginResponse } from '../../../models/auth.model/auth.model';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  login(): void {
    if (!this.email || !this.password) {
      this.toastr.warning('Please enter email and password');
      return;
    }

    this.isLoading = true;

    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: LoginResponse) => {
        this.authService.saveLogin(res);
        this.toastr.success('Login successful');
        this.router.navigate(['/home']);
        this.isLoading = false;
      },
      error: () => {
        this.toastr.error('Invalid email or password');
        this.isLoading = false;
      }
    });
  }
}