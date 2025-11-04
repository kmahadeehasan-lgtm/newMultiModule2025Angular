import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserComponent } from './user.component';
import { UserHomeComponent } from './components/user-home/user-home.component';
import { UserDashBoardComponent } from './components/user-dash-board/user-dash-board.component';

const routes: Routes = [
    {path:'', redirectTo: 'userHome', pathMatch: 'full'},
    {path:'userHome', component: UserHomeComponent},
    {path:'userDashBoard', component: UserDashBoardComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
