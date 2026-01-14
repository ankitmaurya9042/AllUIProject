import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TablecsvfileComponent } from './tablecsvfile/tablecsvfile.component';
import { LikelihoodComponent } from './likelihood/likelihood.component';
import { SectorComponent } from './sector/sector.component';
import { SourceComponent } from './source/source.component';
import { RelevanceComponent } from './relevance/relevance.component';
import { EndyearComponent } from './endyear/endyear.component';
import { CountryComponent } from './country/country.component';
import { PestComponent } from './pest/pest.component';
import { RegionComponent } from './region/region.component';
import { CityComponent } from './city/city.component';
import { IntensityComponent } from './intensity/intensity.component';
import { SwotComponent } from './swot/swot.component';
import { TopicComponent } from './topic/topic.component';


const routes: Routes = [
  
   {path:"table",component:TablecsvfileComponent},
   {path:"intensity",component:IntensityComponent},
   {path:"likelihood",component:LikelihoodComponent},
   {path:"sector",component:SectorComponent},
   {path:"source",component:SourceComponent},
   {path:"relevance",component:RelevanceComponent},
   {path:"endYear",component:EndyearComponent},
   {path:"country",component:CountryComponent},
   {path:"swot",component:SwotComponent},
   {path:"pest",component:PestComponent},
   {path:"topics",component:TopicComponent},
   {path:"region",component:RegionComponent},
   {path:"city",component:CityComponent},
   {path:'',redirectTo:"table",pathMatch:"full"},
   {path:"**",component:TablecsvfileComponent},

];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
