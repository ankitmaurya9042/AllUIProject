import { Component, Input, OnInit, } from '@angular/core';
import { HttpServiceService } from '../http-service.service';

@Component({
  selector: 'app-tablecsvfile',
  templateUrl: './tablecsvfile.component.html',
  styleUrls: ['./tablecsvfile.component.css']
})
export class TablecsvfileComponent implements OnInit {
  // Function to receive sidebar data and trigger data retrieval
  takeSiadebarData(sideBardata: any) {
    if (sideBardata) {
      console.log(sideBardata);
      
      this.proccessGetRequest(sideBardata);
    }
  }

  csvFileData: any;
  items: any;

  constructor(private http: HttpServiceService) { }
  ngOnInit(): void {
    // Initially, fetch CSV data with empty filter (default)
    this.proccessGetRequest({});
  }

  // Function to fetch CSV data based on sidebar filters
  proccessGetRequest(sideBardata: any) {
    return this.http.proccessPostRequest('getCsvDataFromDb', sideBardata).subscribe((data) => {
      this.items = data;
    })
  }
}
