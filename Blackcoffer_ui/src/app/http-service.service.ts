import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpServiceService {

  // Define the base URL of the server
  private serverURL = 'http://localhost:3582/';

  constructor(private httpClient: HttpClient) { }

  /**
   * Perform a POST request to the specified endpoint with provided data
   * @param endpoint The API endpoint to send the POST request to
   * @param data The data to be sent in the request body
   * @returns An Observable with the response data
   */
  proccessPostRequest(endpoint: string, data: any): Observable<any> {
    return this.httpClient.post(this.serverURL + endpoint, data);
  }

  /**
   * Perform a GET request to the specified endpoint
   * @param endpoint The API endpoint to send the GET request to
   * @returns An Observable with the response data
   */
  proccessGetRequest(endpoint: string): Observable<any> {
    return this.httpClient.get(this.serverURL + endpoint);
  }

}
