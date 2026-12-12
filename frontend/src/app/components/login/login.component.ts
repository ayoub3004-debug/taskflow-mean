import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h1>TaskFlow <span>MEAN</span></h1>
        <p class="subtitle">Connectez-vous à votre espace de travail</p>

        @if (error()) {
          <div class="error-banner">{{ error() }}</div>
        }

        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" required placeholder="exemple@email.com" />
          </div>
          <div class="form-group">
            <label>Mot de passe</label>
            <div class="password-wrapper">
              <input
                [type]="showPassword() ? 'text' : 'password'"
                [(ngModel)]="password"
                name="password"
                required
                placeholder="••••••••"
              />
              <button type="button" class="btn-toggle-pwd" (click)="showPassword.set(!showPassword())">
                {{ showPassword() ? 'Masquer' : 'Afficher' }}
              </button>
            </div>
          </div>
          <button type="submit" [disabled]="loading()" class="btn-primary">
            {{ loading() ? 'Connexion...' : 'Se connecter' }}
          </button>
        </form>

        <p class="switch-link">Pas encore de compte ? <a routerLink="/register">Créer un compte</a></p>
      </div>
    </div>
  `
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  showPassword = signal(false);
  error = signal('');
  loading = signal(false);

  onSubmit(): void {
    this.loading.set(true);
    this.error.set('');
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        this.error.set(err.error?.message || 'Serveur inaccessible ou identifiants invalides');
        this.loading.set(false);
      }
    });
  }
}
