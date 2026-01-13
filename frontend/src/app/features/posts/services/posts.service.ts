import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, retry, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';

  getAll(): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/posts`).pipe(
      delay(500), 
      retry(2), 
      map(res => res.data)
    );
  }
  
  create(post: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/posts`, post);
  }

  getById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/posts/${id}`).pipe(
      map(res => res.data)
    );
  }

  update(id: string, post: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/posts/${id}`, post);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/posts/${id}`);
  }

  getComments(postId: string): Observable<any[]> {
    return this.http.get<any>(`${this.apiUrl}/comments?postId=${postId}`).pipe(
      map(res => res.data)
    );
  }

  addComment(comment: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/comments`, comment);
  }
}