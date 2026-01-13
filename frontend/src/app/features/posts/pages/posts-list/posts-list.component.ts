import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PostsService } from '../../services/posts.service';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';
import { HighlightDirective } from '../../../../shared/directives/highlight.directive';

@Component({
  selector: 'app-posts-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, TruncatePipe, HighlightDirective], 
  template: `
    <div class="posts-container fade-in-up">
      
      <div class="toolbar">
        <div class="search-wrapper">
          <svg class="search-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input [formControl]="searchControl" placeholder="Buscar posts..." class="search-input"/>
        </div>
        <a routerLink="/posts/create" class="btn btn-primary">
          <span>+</span> Nuevo Post
        </a>
      </div>

      @if (isLoading()) {
        <div class="loading-state fade-in">
          <div class="spinner"></div>
          <p>Actualizando lista...</p>
        </div>
      } @else {
        <div class="content-fade-in">
          
          @if (filteredPosts().length === 0) {
            <div class="empty-state">
              <div class="empty-icon">📂</div>
              <h3>No hay posts encontrados</h3>
              <p>Prueba con otra búsqueda o crea uno nuevo.</p>
            </div>
          }

          <div class="posts-grid">
            @for (post of filteredPosts(); track post._id) {
              <div [appHighlight]="'#f1f5f9'" class="card post-card">
                
                <div class="card-header">
                  <span class="badge-date">{{ post.createdAt | date:'mediumDate' }}</span>
                  <div class="card-actions">
                     <button (click)="deletePost(post._id)" class="icon-btn delete" title="Eliminar">
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                     </button>
                  </div>
                </div>

                <h3 class="post-title">{{ post.title }}</h3>
                <div class="post-content-wrapper">
                  <p class="post-body">{{ post.body | truncate:120 }}</p>
                </div>
                
                <div class="card-footer">
                  <div class="author">
                    <span class="avatar-small">{{ post.author[0] | uppercase }}</span>
                    <span>{{ post.author }}</span>
                  </div>
                  <div class="actions">
                    <a [routerLink]="['/posts', post._id]" class="link-btn">Ver</a>
                    <a [routerLink]="['/posts/create']" [queryParams]="{id: post._id}" class="link-btn edit">Editar</a>
                  </div>
                </div>

              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .fade-in { animation: fadeIn 0.3s ease-in; }
    .content-fade-in { animation: slideUp 0.4s ease-out; }
    .fade-in-up { animation: fadeInUp 0.5s ease-out; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

    .posts-container { max-width: 1100px; margin: 0 auto; padding-bottom: 4rem; }
    
    .toolbar { display: flex; justify-content: space-between; gap: 1rem; margin-bottom: 2.5rem; flex-wrap: wrap; align-items: center; }
    .search-wrapper { position: relative; flex: 1; max-width: 400px; }
    .search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
    .search-input { width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border: 1px solid var(--border); border-radius: 10px; font-size: 0.95rem; box-shadow: 0 1px 2px rgba(0,0,0,0.02); transition: all 0.2s; background: white; }
    .search-input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 4px rgba(59,130,246,0.1); }
    
    .loading-state, .empty-state { text-align: center; padding: 4rem 1rem; color: var(--text-muted); background: white; border-radius: 16px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); margin-top: 2rem; border: 1px solid var(--border);}
    .empty-icon { font-size: 3rem; margin-bottom: 1rem; opacity: 0.5; }
    
    .posts-grid { 
      display: grid; 
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); 
      gap: 4rem; 
      align-items: start;
    }
    
    .post-card { 
      padding: 1.75rem; /* Un poco más de espacio interno */
      display: flex; 
      flex-direction: column; 
      min-height: 220px;
      height: 100%; 
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); 
      border: 1px solid rgba(226, 232, 240, 0.8); /* Borde más sutil */
      position: relative;
      background: white;
      border-radius: 20px; /* Bordes más redondeados y modernos */
      /* Sombra mucho más suave y limpia */
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
    }
    
    .post-card:hover { 
      transform: translateY(-5px); 
      /* Sombra de elevación profesional */
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
      border-color: #bfdbfe; 
    }
    
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .badge-date { background: #f1f5f9; color: var(--text-muted); font-size: 0.75rem; padding: 4px 10px; border-radius: 20px; font-weight: 600; border: 1px solid var(--border); }
    
    .post-title { margin: 0 0 0.75rem 0; font-size: 1.35rem; font-weight: 700; color: var(--text-main); line-height: 1.3; letter-spacing: -0.025em; }
    .post-content-wrapper { flex-grow: 1; margin-bottom: 1.5rem; }
    .post-body { color: #475569; font-size: 0.95rem; line-height: 1.6; }
    
    .card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1.25rem; border-top: 1px solid var(--border); margin-top: auto; }
    .author { display: flex; align-items: center; gap: 0.6rem; font-size: 0.85rem; color: var(--text-muted); font-weight: 500; }
    .avatar-small { width: 32px; height: 32px; background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); color: #1e40af; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 700; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
    
    .actions { display: flex; gap: 0.75rem; }
    .link-btn { text-decoration: none; font-weight: 600; font-size: 0.9rem; color: var(--primary); cursor: pointer; padding: 0.5rem 1rem; border-radius: 8px; transition: background 0.2s; }
    .link-btn:hover { background: #eff6ff; }
    .link-btn.edit { color: #f59e0b; }
    .link-btn.edit:hover { background: #fffbeb; }
    
    .icon-btn.delete { background: none; border: none; cursor: pointer; color: var(--text-muted); transition: all 0.2s; padding: 6px; border-radius: 6px; display: flex; align-items: center; opacity: 0.7;}
    .icon-btn.delete:hover { color: #ef4444; background: #fef2f2; opacity: 1;}
  `]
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
    if(confirm('¿Eliminar este post permanentemente?')) {
      this.postsService.delete(id).subscribe(() => {
        this.posts.update(curr => curr.filter(p => p._id !== id));
      });
    }
  }
}