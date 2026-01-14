import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, NgForm } from '@angular/forms';
import { HttpServiceService } from '../http-service.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  // Output event to send sidebar data to the parent component
  @Output() sendSidebarDataToTable = new EventEmitter<any>();

  // FormGroup to manage the form controls
  formData: FormGroup;

  // Variables to hold data from API requests
  intensityData: any;
  likelihoodData: any;
  sectorData: any;
  sourceData: any
  relevanceData: any;
  yearData: any;
  countryData: any;
  swotData: any;
  pestleData: any;
  topicsData: any
  regionData: any;
  cityData: any;

  constructor(private http: HttpServiceService) {
    // Initialize the form controls
    this.formData = new FormGroup({
      intensity: new FormControl(''),
      likelihood: new FormControl(''),
      sector: new FormControl(''),
      source: new FormControl(''),
      relevance: new FormControl(''),
      year: new FormControl(''),
      country: new FormControl(''),
      swot: new FormControl(''),
      pestle: new FormControl(''),
      topics: new FormControl(''),
      region: new FormControl(''),
      city: new FormControl(''),
    });
  }

  ngOnInit(): void {
    // Load data from API requests during component initialization
    this.getIntensityRequest();
    this.getLikelihoodRequest();
    this.getSectorRequest();
    this.getSourceRequest();
    this.getRelevanceRequest();
    this.getYearRequest();
    this.getCountryRequest();
    this.getswotRequest();
    this.getPestleRequest();
    this.getTopicsRequest();
    this.getRegionRequest();
    this.getCityRequest();
  }

  onSubmit() {
    // Handle form submission
    console.log(this.formData.value);
    
    this.sendSidebarDataToTable.emit(this.formData.value);
  }

  // Methods to fetch data from API using HttpServiceService
  getIntensityRequest() {
    return this.http.proccessGetRequest('getIntensity').subscribe((data) => {
      this.intensityData = data;
    })
  }

  getLikelihoodRequest() {
    return this.http.proccessGetRequest('getLikelihood').subscribe((data) => {
      this.likelihoodData = data;
    })
  }

  getSectorRequest() {
    return this.http.proccessGetRequest('getSector').subscribe((data) => {
      this.sectorData = data;
    })
  }

  getSourceRequest() {
    return this.http.proccessGetRequest('getSource').subscribe((data) => {
      this.sourceData = data;
    })
  }
  getRelevanceRequest() {
    return this.http.proccessGetRequest('getRelevance').subscribe((data) => {
      this.relevanceData = data;
    })
  }

  getYearRequest() {
    return this.http.proccessGetRequest('getYear').subscribe((data) => {
      this.yearData = data;
    })
  }

  getCountryRequest() {
    return this.http.proccessGetRequest('getCountry').subscribe((data) => {
      this.countryData = data;
    })
  }

  getswotRequest() {
    return this.http.proccessGetRequest('getSwot').subscribe((data) => {
      this.swotData = data;
    })
  }

  getPestleRequest() {
    return this.http.proccessGetRequest('getPest').subscribe((data) => {
      this.pestleData = data;
    })
  }

  getTopicsRequest() {
    return this.http.proccessGetRequest('getTopics').subscribe((data) => {
      this.topicsData = data;
    })
  }

  getRegionRequest() {
    return this.http.proccessGetRequest('getRegion').subscribe((data) => {
      this.regionData = data;
    })
  }

  getCityRequest() {
    return this.http.proccessGetRequest('getCity').subscribe((data) => {
      this.cityData = data;
    })
  }
}
