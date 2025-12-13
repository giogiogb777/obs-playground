import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UsersService } from './services/users.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  constructor(
    private readonly usersService: UsersService
  ) { }

  public users$ = this.usersService.getUsers();
}
