import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="professional-bg"></div>
    
    <div class="login-container">
      <div class="login-card fade-up">
        <div class="header">
          <h1>⚡ Posts Manager</h1>
          <p>Bienvenido de nuevo. Ingresa a tu cuenta.</p>
        </div>
        
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label>Usuario</label>
            <input formControlName="username" class="input-field" placeholder="Ej. admin">
          </div>
          
          <div class="form-group">
            <label>Contraseña</label>
            <input formControlName="password" type="password" class="input-field" placeholder="••••••••">
          </div>
          
          <button type="submit" class="btn btn-primary full-width" [disabled]="form.invalid">
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    /* Fondo profesional con degradados radiales superpuestos */
    .professional-bg {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      z-index: -1;
      background-color: var(--bg-mesh-2);
      background-image: 
        radial-gradient(at 0% 0%, var(--bg-mesh-1) 0px, transparent 50%),
        radial-gradient(at 100% 100%, var(--bg-mesh-3) 0px, transparent 50%);
      filter: blur(40px); /* Difumina los colores para un efecto suave */
      opacity: 0.7;
    }

    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    /* Tarjeta más prominente para contrastar con el fondo */
    .login-card {
      background: rgba(255, 255, 255, 0.95); /* Ligeramente translúcido */
      backdrop-filter: blur(10px); /* Efecto vidrio */
      padding: 3rem;
      border-radius: 20px;
      /* Sombra más profunda y profesional */
      box-shadow: 
        0 4px 6px -1px rgba(0, 0, 0, 0.05), 
        0 20px 25px -5px rgba(37, 99, 235, 0.1); 
      width: 100%;
      max-width: 420px;
      border: 1px solid rgba(255, 255, 255, 0.5);
    }

    .fade-up { animation: fadeUp 0.5s ease-out; }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

    .header { text-align: center; margin-bottom: 2.5rem; }
    .header h1 { font-size: 1.8rem; font-weight: 800; color: var(--text-main); margin: 0 0 0.5rem 0; letter-spacing: -0.025em;}
    .header p { color: var(--text-muted); margin: 0; font-size: 0.95rem;}
    .login-form { display: flex; flex-direction: column; gap: 1.5rem; }
    .form-group label { display: block; font-weight: 500; margin-bottom: 0.5rem; color: var(--text-main); font-size: 0.9rem;}
    .full-width { width: 100%; justify-content: center; padding: 0.8rem; font-size: 1rem; }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  onSubmit() {
    if (this.form.valid) {
      this.authService.login(this.form.value).subscribe({
        next: () => this.router.navigate(['/posts']),
        error: () => {}
      });
    }
  }
}