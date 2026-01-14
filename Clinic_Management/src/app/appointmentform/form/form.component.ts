import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Appointment } from 'src/app/model/appointment';
import { HttpServiceAppointmentService } from 'src/app/services/http-service-appointment.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {

  constructor(private http: HttpServiceAppointmentService){



  }
  submitAppointment(data:Appointment){
 console.log(data);
    this.http.processPostRequest(data).subscribe((response=> {
  //   console.log(response)
    }))
  }

}
