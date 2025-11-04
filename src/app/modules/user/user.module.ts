import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { UserComponent } from './user.component';
import { UserHomeComponent } from './components/user-home/user-home.component';
import { UserDashBoardComponent } from './components/user-dash-board/user-dash-board.component';
import { UserNavComponent } from './components/user-nav/user-nav.component';


@NgModule({
  declarations: [
    UserComponent,
    UserHomeComponent,
    UserDashBoardComponent,
    UserNavComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule
  ]
})
export class UserModule { }
