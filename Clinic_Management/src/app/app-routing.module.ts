import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AppointmentformComponent } from './appointmentform/appointmentform.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {path:"home", component:HomeComponent},
  {path:"dashbord", component:DashboardComponent},
  {path:"appointmentform", component:AppointmentformComponent},


 // { path: '**', component: PageNotFoundComponent } // Handle 404 page not found
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {


 }
