import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { concatMap, forkJoin, from, map, merge, mergeMap, of, switchMap, take, tap, toArray } from 'rxjs';
import { PostsService } from 'src/app/services/posts.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss'],
})
export class UserDetailsComponent {
  constructor(
    private readonly activatedRoute: ActivatedRoute,
    private readonly postsService: PostsService
  ) { }

  public posts$ = this.activatedRoute.paramMap.pipe(
    take(1),
    map((param) => param.get('id')),
    switchMap((userId) => this.postsService.getPostsByUser(Number(userId))),
    switchMap((posts) => from(posts)),
    mergeMap(
      (post) => this.postsService.getComments(post.id).pipe(
        map((comments) => ({
          ...post,
          comments
        }))
      )
    ),
    toArray(),
    tap((resolvedValue) => console.log(resolvedValue, '__RESOLVED')),
  );
}
