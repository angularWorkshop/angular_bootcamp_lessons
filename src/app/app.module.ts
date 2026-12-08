import { CommonModule } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { AppComponent } from './app.component';
import { mockApiInterceptor } from './mock-api.interceptor';


@NgModule({
  imports: [
    CommonModule,
    RouterOutlet,
    BrowserModule
  ],
  declarations: [AppComponent],
  providers: [provideHttpClient(withInterceptors([mockApiInterceptor]))],
  bootstrap:  [AppComponent]
})
export class AppModule { }
