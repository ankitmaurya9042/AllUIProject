import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpServiceAppointmentService {

  private serverURL = ''; 
  constructor(private httpClient: HttpClient) { }

    

    processPostRequest(endpoint:string, data:any): Observable<any> {
      return this.httpClient.post(this.serverURL + endpoint, data);
    }


    proccessGetRequest(endpoint:string): Observable<any> {
      return this.httpClient.get(this.serverURL + endpoint);
    }


    // processPuRequest(endpoint:string, data:any): Observable<any> {
    //   return this.httpClient.put(this.serverURL + endpoint, data);
    // }

    // processDeleteRequest(endpoint:string, data:any): Observable<any> {
    //   return this.httpClient.delete(this.serverURL + endpoint, data);
    // }
  
}
