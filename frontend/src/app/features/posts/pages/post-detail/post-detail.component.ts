import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostsService } from '../../services/posts.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div style="padding: 2rem; max-width: 800px; margin: 0 auto;">
      <a routerLink="/" style="color: #2563eb; text-decoration: underline; cursor: pointer;">&larr; Volver al listado</a>

      @if (post()) {
        <div style="background: white; padding: 2rem; margin-top: 1rem; border-radius: 8px; border: 1px solid #e5e7eb;">
          <h1 style="font-size: 2rem; font-weight: bold; color: #1f2937;">{{ post().title }}</h1>
          <div style="color: #6b7280; margin-bottom: 1.5rem;">Por: {{ post().author }} | {{ post().createdAt | date }}</div>
          <p style="font-size: 1.1rem; line-height: 1.6;">{{ post().body }}</p>
        </div>

        <div style="margin-top: 3rem;">
          <h3 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">Comentarios ({{ comments().length }})</h3>

          <form [formGroup]="commentForm" (ngSubmit)="submitComment()" style="background: #f9fafb; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
              <input formControlName="name" placeholder="Tu nombre" style="padding: 0.5rem; border: 1px solid #d1d5db; border-radius: 4px;">
              <input formControlName="email" placeholder="Tu email" style="padding: 0.5rem; border: 1px solid #d1d5db; border-radius: 4px;">
            </div>
            <textarea formControlName="body" placeholder="Escribe un comentario..." rows="3" style="width: 100%; padding: 0.5rem; border: 1px solid #d1d5db; border-radius: 4px; margin-bottom: 1rem;"></textarea>
            <button type="submit" [disabled]="commentForm.invalid" style="background: #2563eb; color: white; padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer;">
              Publicar Comentario
            </button>
          </form>

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            @for (comment of comments(); track comment._id) {
              <div style="border-bottom: 1px solid #e5e7eb; padding-bottom: 1rem;">
                <div style="font-weight: bold;">{{ comment.name }} <span style="font-weight: normal; color: #6b7280; font-size: 0.9rem;">({{ comment.email }})</span></div>
                <p style="margin-top: 0.5rem;">{{ comment.body }}</p>
              </div>
            } @empty {
              <p style="color: #6b7280;">No hay comentarios aún.</p>
            }
          </div>
        </div>
      } @else {
        <p>Cargando...</p>
      }
    </div>
  `
})
export class PostDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private postsService = inject(PostsService);
  private fb = inject(FormBuilder);

  post = signal<any>(null);
  comments = signal<any[]>([]);
  
  commentForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    body: ['', Validators.required]
  });

  ngOnInit() {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.loadComments(id);
          return this.postsService.getById(id);
        }
        return [];
      })
    ).subscribe(postData => {
      this.post.set(postData);
    });
  }

  loadComments(postId: string) {
    this.postsService.getComments(postId).subscribe(data => {
      this.comments.set(data);
    });
  }

  submitComment() {
    if (this.commentForm.valid && this.post()) {
      const payload = { ...this.commentForm.value, postId: this.post()._id };
      this.postsService.addComment(payload).subscribe(res => {
        this.comments.update(prev => [res.data, ...prev]);
        this.commentForm.reset();
      });
    }
  }
}