import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <div *ngIf="authService.isLoggedIn()" class="dashboard-bg"></div>

    <div class="layout">
      <nav *ngIf="authService.isLoggedIn()" class="navbar">
        <div class="nav-content">
          <a routerLink="/" class="logo">
            <span class="logo-icon">⚡</span> Posts Manager
          </a>
          
          <div class="user-actions">
            <div class="user-info">
              <span class="avatar">{{ (authService.currentUser()?.username || 'U')[0].toUpperCase() }}</span>
              <span class="username">{{ authService.currentUser()?.username || 'Admin' }}</span>
            </div>
            <button (click)="logout()" class="btn-logout" title="Cerrar Sesión">
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            </button>
          </div>
        </div>
      </nav>

      <main class="main-container" [class.logged-in]="authService.isLoggedIn()">
        <router-outlet></router-outlet>
      </main>

      <footer *ngIf="authService.isLoggedIn()" class="app-footer">
        <div class="footer-content">
          <p>Desarrollado por <strong>German Juárez</strong></p>
          <span class="separator">•</span>
          <p>Arquitecto de Soluciones & Full Stack Dev</p>
          <span class="separator">•</span>
          <a href="https://german210522.github.io/PersonalWeb2/index.html" target="_blank" class="copyright link" title="Visitar Portafolio">© 2026 Jz.Dev</a>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    /* Fondo sutil */
    .dashboard-bg {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      z-index: -1;
      background-color: var(--bg-base);
      background-image: radial-gradient(circle at 100% 0%, var(--bg-mesh-2) 0, transparent 25%);
    }

    /* Layout Flex para empujar el footer al final */
    .layout { 
      min-height: 100vh; 
      position: relative; 
      display: flex;
      flex-direction: column;
    }
    
    .navbar {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(226, 232, 240, 0.6);
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.02);
    }
    .nav-content {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0.8rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo { font-weight: 700; font-size: 1.25rem; color: var(--text-main); text-decoration: none; display: flex; align-items: center; gap: 0.5rem; }
    .logo-icon { background: linear-gradient(135deg, var(--primary), var(--primary-hover)); color: white; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 8px; font-size: 1.1rem; box-shadow: 0 2px 4px rgba(37, 99, 235, 0.2);}
    .user-actions { display: flex; align-items: center; gap: 1.5rem; }
    .user-info { display: flex; align-items: center; gap: 0.75rem; }
    .avatar { width: 36px; height: 36px; background: linear-gradient(135deg, #e0f2fe, #bae6fd); color: #0369a1; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.9rem; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.05);}
    .username { font-weight: 600; color: var(--text-main); font-size: 0.9rem; }
    .btn-logout { background: none; border: none; color: var(--text-muted); cursor: pointer; transition: color 0.2s; display: flex; align-items: center;}
    .btn-logout:hover { color: #ef4444; }
    
    .main-container { max-width: 1100px; margin: 0 auto; width: 100%; flex: 1; }
    .main-container.logged-in { padding: 2rem 1.5rem; }

    /* --- FOOTER --- */
    .app-footer {
      padding: 2rem 0;
      margin-top: auto;
      border-top: 1px solid rgba(226, 232, 240, 0.6);
      background: rgba(255,255,255,0.4);
    }
    .footer-content {
      max-width: 1100px;
      margin: 0 auto;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0.8rem;
      color: #94a3b8;
      font-size: 0.85rem;
      flex-wrap: wrap;
    }
    .footer-content strong { color: #64748b; font-weight: 600; }
    .separator { color: #cbd5e1; }
    
    /* ESTILOS DEL LINK (Jz.Dev) */
    .copyright { 
      font-size: 0.8rem; 
      opacity: 0.8; 
      text-decoration: none; /* Sin subrayado por defecto */
      color: inherit; 
      transition: all 0.2s; 
      border-bottom: 1px dotted transparent;
      padding-bottom: 2px;
    }
    /* Efecto al pasar el mouse */
    .copyright:hover { 
      opacity: 1; 
      color: var(--primary); /* Se pone azul */
      border-bottom-color: var(--primary); /* Subrayado sutil */
      cursor: pointer;
    }
  `]
})
export class AppComponent {
  authService = inject(AuthService);
  logout() { this.authService.logout(); }
}