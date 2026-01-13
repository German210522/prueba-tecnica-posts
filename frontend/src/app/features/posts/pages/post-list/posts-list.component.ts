import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PostsService } from '../../services/posts.service';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-posts-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], 
  template: `
    <div style="padding: 2rem; max-width: 800px; margin: 0 auto;">
      
      <input 
        [formControl]="searchControl" 
        placeholder="Buscar por título..." 
        style="width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 6px; margin-bottom: 2rem; font-size: 1rem;"
      />

      @if (isLoading()) {
        <div style="color: #2563eb; text-align: center; padding: 2rem;">Cargando datos...</div>
      }

      <div style="display: grid; gap: 1rem;">
        @for (post of filteredPosts(); track post._id) {
          <div style="padding: 1.5rem; border: 1px solid #e5e7eb; border-radius: 8px; background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
            
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
              <h3 style="font-weight: bold; font-size: 1.25rem; color: #111827;">{{ post.title }}</h3>
              <span style="font-size: 0.8rem; color: #6b7280; background: #f3f4f6; padding: 2px 6px; border-radius: 4px;">
                {{ post.createdAt | date:'mediumDate' }}
              </span>
            </div>
            
            <p style="color: #4b5563; margin-bottom: 1rem; line-height: 1.5;">
              {{ post.body | slice:0:150 }}{{ post.body.length > 150 ? '...' : '' }}
            </p>
            
            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f3f4f6; padding-top: 1rem;">
              <small style="color: #6b7280; font-weight: 500;">Autor: {{ post.author }}</small>
              
              <div style="display: flex; gap: 1rem;">
                <a [routerLink]="['/posts', post._id]" style="color: #2563eb; font-weight: 600; text-decoration: none; cursor: pointer;">Ver</a>
                <a [routerLink]="['/posts/create']" [queryParams]="{id: post._id}" style="color: #d97706; font-weight: 600; text-decoration: none; cursor: pointer;">Editar</a>
                <button (click)="deletePost(post._id)" style="color: #dc2626; font-weight: 600; background: none; border: none; cursor: pointer; padding: 0;">Eliminar</button>
              </div>
            </div>

          </div>
        } @empty {
          @if (!isLoading()) {
            <div style="text-align: center; padding: 3rem; color: #6b7280; background: #f9fafb; border-radius: 8px;">
              <p>No se encontraron posts.</p>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class PostsListComponent implements OnInit {
  private postsService = inject(PostsService);

  posts = signal<any[]>([]);
  search = signal<string>('');
  isLoading = signal<boolean>(false);
  searchControl = new FormControl('');

  filteredPosts = computed(() => 
    this.posts().filter(p => 
      p.title.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  ngOnInit() {
    this.loadData();
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(val => this.search.set(val || ''));
  }

  loadData() {
    this.isLoading.set(true);
    this.postsService.getAll().subscribe({
      next: (data) => {
        this.posts.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  deletePost(id: string) {
    if(confirm('¿Eliminar este post?')) {
      // CORREGIDO: Eliminado el comentario que causaba error
      this.postsService.delete(id).subscribe(() => {
        this.posts.update(curr => curr.filter(p => p._id !== id));
      });
    }
  }
}