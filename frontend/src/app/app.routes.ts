import { Routes } from '@angular/router';
import { PostsListComponent } from './features/posts/pages/posts-list/posts-list.component';
import { PostFormComponent } from './features/posts/pages/post-form/post-form.component';
import { PostDetailComponent } from './features/posts/pages/post-detail/post-detail.component';
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard'; // <--- Importamos el Guard

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  
  // Rutas Protegidas (Agregamos canActivate: [authGuard])
  { 
    path: '', 
    redirectTo: 'posts', 
    pathMatch: 'full' 
  },
  { 
    path: 'posts', 
    component: PostsListComponent, 
    canActivate: [authGuard]  // <--- CANDADO PUESTO
  },
  { 
    path: 'posts/create', 
    component: PostFormComponent, 
    canActivate: [authGuard]  // <--- CANDADO PUESTO
  },
  { 
    path: 'posts/:id', 
    component: PostDetailComponent, 
    canActivate: [authGuard]  // <--- CANDADO PUESTO
  },
  
  { path: '**', redirectTo: 'posts' }
];