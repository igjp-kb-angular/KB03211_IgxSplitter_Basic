import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { IgxSplitterModule } from 'igniteui-angular';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    IgxSplitterModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
