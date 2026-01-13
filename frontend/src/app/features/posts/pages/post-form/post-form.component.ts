import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div style="padding: 2rem; max-width: 600px; margin: 0 auto;">
      <h2 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1.5rem;">
        {{ isEditMode() ? 'Editar Post' : 'Crear Nuevo Post' }}
      </h2>
      
      <form [formGroup]="form" (ngSubmit)="onSubmit()" style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <div>
          <label style="display: block; font-weight: 500; margin-bottom: 0.5rem;">Título</label>
          <input formControlName="title" style="width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 6px;"/>
          @if (form.get('title')?.invalid && form.get('title')?.touched) {
            <small style="color: #dc2626;">Requerido, min 3 caracteres</small>
          }
        </div>

        <div>
          <label style="display: block; font-weight: 500; margin-bottom: 0.5rem;">Contenido</label>
          <textarea formControlName="body" rows="5" style="width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 6px;"></textarea>
          @if (form.get('body')?.invalid && form.get('body')?.touched) {
            <small style="color: #dc2626;">Requerido, min 10 caracteres</small>
          }
        </div>

        <div>
          <label style="display: block; font-weight: 500; margin-bottom: 0.5rem;">Autor</label>
          <input formControlName="author" style="width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 6px;"/>
          @if (form.get('author')?.invalid && form.get('author')?.touched) {
            <small style="color: #dc2626;">Requerido</small>
          }
        </div>

        <button type="submit" style="background: #2563eb; color: white; padding: 0.75rem; border: none; border-radius: 6px; cursor: pointer;">
          {{ isEditMode() ? 'Actualizar' : 'Guardar' }}
        </button>
      </form>
    </div>
  `
})
export class PostFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private postsService = inject(PostsService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    body: ['', [Validators.required, Validators.minLength(10)]],
    author: ['', Validators.required]
  });

  isEditMode = signal(false);
  currentId = signal<string | null>(null);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        this.isEditMode.set(true);
        this.currentId.set(params['id']);
        this.postsService.getById(params['id']).subscribe(post => {
          this.form.patchValue(post);
        });
      }
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.isEditMode() && this.currentId()) {
      // CORREGIDO: Eliminado el comentario que causaba error
      this.postsService.update(this.currentId()!, this.form.value).subscribe(() => {
        this.router.navigate(['/']);
      });
    } else {
      this.postsService.create(this.form.value).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}