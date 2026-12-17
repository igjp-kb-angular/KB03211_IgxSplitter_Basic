import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  IgxSplitterComponent,
  IgxSplitterPaneComponent,
  SplitterType,
} from '@infragistics/igniteui-angular/splitter';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxSplitterComponent, IgxSplitterPaneComponent],
})
export class Home {
  protected readonly horizontal = SplitterType.Horizontal;
  protected readonly vertical = SplitterType.Vertical;
  protected readonly lorem =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ' +
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ' +
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ' +
    'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';
}
