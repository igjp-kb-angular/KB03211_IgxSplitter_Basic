import { Component } from '@angular/core';
import { SplitterType } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'igx-splitter';
  horizontal = SplitterType.Horizontal;
  vertical = SplitterType.Vertical;
}
