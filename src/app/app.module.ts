import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { materialmodule } from './module/angular.module';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { EmpformComponent } from './component/empform/empform.component';
import { ReactiveFormsModule } from '@angular/forms';
import{ HttpClientModule} from '@angular/common/http'
@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    EmpformComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    materialmodule,
    ReactiveFormsModule,
    HttpClientModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
