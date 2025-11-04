import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { UserHomeComponent } from './modules/user/components/user-home/user-home.component';
import { UserComponent } from './modules/user/user.component';
import { UserDashBoardComponent } from './modules/user/components/user-dash-board/user-dash-board.component';
import { AdminComponent } from './modules/admin/admin.component';
import { AdminHomeComponent } from './modules/admin/components/admin-home/admin-home.component';
import { AdminDashBoardComponent } from './modules/admin/components/admin-dash-board/admin-dash-board.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { ProductAddComponent } from './components/product-add/product-add.component';

const routes: Routes = [
  {path: '', pathMatch: 'full', redirectTo:'home'},
  {path:'home', component: HomeComponent},
  {path:'about', component: AboutComponent},
  {path:'contact', component: ContactComponent},
  
  {path:'user', component: UserComponent,
    loadChildren: () => import('./modules/user/user.module').then(m => m.UserModule)
  },
  
  {path:'userHome', component: UserHomeComponent},
  {path:'userDashBoard', component: UserDashBoardComponent},
  
  {path:'admin', component: AdminComponent,
    loadChildren: () => import('./modules/admin/admin.module').then(m => m.AdminModule)
  },
  {path:'adminHome', component: AdminHomeComponent},
  {path:'adminDashBoard', component: AdminDashBoardComponent},

  {path:'products', 
    // component: ProductListComponent,
    children:[
      {path: 'details/:id', component: ProductDetailsComponent},
      {path: 'add', component: ProductAddComponent},
      {path: 'edit/:id', component: ProductAddComponent},
      {path: 'list', component: ProductListComponent},
      {path: '', component: ProductListComponent},
      {path: '**', component: ProductListComponent}
    ]
  },
  
  {path:'**', redirectTo: 'home'}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
