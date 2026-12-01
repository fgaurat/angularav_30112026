import { Component, signal } from '@angular/core';
import { Parent01 } from './tp-01/parent-01/parent-01';
import { Parent02 } from './tp-02/parent-02/parent-02';
import { Parent03 } from './tp-03/parent-03/parent-03';
import { Parent04 } from './tp-04/parent-04/parent-04';

@Component({
  selector: 'app-root',
  imports: [Parent01, Parent02, Parent03, Parent04],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('component-interact-app');
}
