import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h1>TaskFlow <span>MEAN</span></h1>
        <p class="subtitle">Créez votre compte gratuitement</p>

        @if (error()) {
          <div class="error-banner">{{ error() }}</div>
        }

        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Nom complet</label>
            <input type="text" [(ngModel)]="name" name="name" required placeholder="Ayoub Nader" />
          </div>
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
            {{ loading() ? 'Création...' : "S'inscrire" }}
          </button>
        </form>

        <p class="switch-link">Déjà un compte ? <a routerLink="/login">Se connecter</a></p>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  name = '';
  email = '';
  password = '';
  showPassword = signal(false);
  error = signal('');
  loading = signal(false);

  onSubmit(): void {
    this.loading.set(true);
    this.error.set('');
    this.auth.register({ name: this.name, email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: (err) => {
        this.error.set(err.error?.message || "Erreur lors de l'inscription");
        this.loading.set(false);
      }
    });
  }
}
