import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-hello-input',
  imports: [],
  templateUrl: './hello-input.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './hello-input.css',
})
export class HelloInput {
  name = input<string>();
}
