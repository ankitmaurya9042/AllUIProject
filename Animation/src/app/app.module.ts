import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LineAnimationComponent } from './line-animation/line-animation.component';
import { PisofthtmlComponent } from './pisofthtml/pisofthtml.component';

@NgModule({
  declarations: [
    AppComponent,
    LineAnimationComponent,
    PisofthtmlComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
