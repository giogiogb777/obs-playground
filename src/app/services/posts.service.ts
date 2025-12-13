import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  constructor(
    private readonly http: HttpClient
  ) { }

  public getPostsByUser(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiPrefix}get-posts/${userId}`)
  }

  public getComments(postId: number): Observable<any[]>  {
    return this.http.get<any[]>(`${environment.apiPrefix}get-comments/${postId}`)
  }
  
  public getLikes(postId: number) {
    return this.http.get(`${environment.apiPrefix}get-likes/${postId}`)
  }
}
