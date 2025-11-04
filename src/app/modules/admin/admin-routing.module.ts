import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminHomeComponent } from './components/admin-home/admin-home.component';
import { AdminDashBoardComponent } from './components/admin-dash-board/admin-dash-board.component';

const routes: Routes = [
  {path:'', redirectTo: 'adminHome', pathMatch: 'full'},
  {path:'adminHome', component: AdminHomeComponent},
  {path:'adminDashBoard', component: AdminDashBoardComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
