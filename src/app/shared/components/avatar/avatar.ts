import { Component, inject, output } from '@angular/core';
import { UserStore } from '@core/index';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropdownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-avatar',
  imports: [NzAvatarModule, NzDropdownModule, NzIconModule],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class AvatarComponent {
  //#region DI
  private readonly userStore = inject(UserStore);
  //#endregion

  //#region Signals
  user = this.userStore.user;
  //#endregion

  // Outputs
  logout = output<Event>();
}
