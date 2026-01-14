import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SearchbarComponent } from './searchbar/searchbar.component';
import { TablecsvfileComponent } from './tablecsvfile/tablecsvfile.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { NavebarFilterComponent } from './navebar-filter/navebar-filter.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CityComponent } from './city/city.component';
import { LikelihoodComponent } from './likelihood/likelihood.component';
import { RegionComponent } from './region/region.component';
import { PestComponent } from './pest/pest.component';
import { CountryComponent } from './country/country.component';
import { EndyearComponent } from './endyear/endyear.component';
import { RelevanceComponent } from './relevance/relevance.component';
import { SourceComponent } from './source/source.component';
import { SectorComponent } from './sector/sector.component';
import { IntensityComponent } from './intensity/intensity.component';
import { TopicComponent } from './topic/topic.component';
import { SwotComponent } from './swot/swot.component';




@NgModule({
  declarations: [
    AppComponent,
    LikelihoodComponent,
    CityComponent,
    TopicComponent,
    RegionComponent,
    PestComponent,
    SwotComponent,
    CountryComponent,
    EndyearComponent,
    RelevanceComponent,
    SourceComponent,
    SectorComponent,    
    DashboardComponent,
    CityComponent,
    SidebarComponent,
    SearchbarComponent,
    TablecsvfileComponent,
    NavebarFilterComponent,
    IntensityComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    Ng2SearchPipeModule,
  
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
