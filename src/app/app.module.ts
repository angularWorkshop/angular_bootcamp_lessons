import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { AppComponent } from './app.component';
import { MockLessonsApiInterceptor } from './mock-lessons-api.interceptor';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule,
    RouterOutlet,
    BrowserModule,
  ],
  declarations: [AppComponent],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: MockLessonsApiInterceptor, multi: true }],
  bootstrap: [AppComponent],
})
export class AppModule {}
