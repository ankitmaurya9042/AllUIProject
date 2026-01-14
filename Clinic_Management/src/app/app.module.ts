import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PatientSearchComponent } from './dashboard/patient-search/patient-search.component';

import { PatientWaitingComponent } from './dashboard/patient-waiting/patient-waiting.component';
import { PatientAppointmentComponent } from './dashboard/patient-appointment/patient-appointment.component';
import { AppointmentformComponent } from './appointmentform/appointmentform.component';
import { MarqueeComponent } from './marquee/marquee.component';
import { FormComponent } from './appointmentform/form/form.component';
import { NavbarComponent } from './appointmentform/navbar/navbar.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    DashboardComponent,
    PatientSearchComponent,
    PatientWaitingComponent,
    PatientAppointmentComponent,
    AppointmentformComponent,
    MarqueeComponent,
    FormComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
