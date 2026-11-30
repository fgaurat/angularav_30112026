import { Component, input, InputSignal, Signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {


  // initValue:InputSignal<number> = input.required<number>()
  initValue = input.required<number>()

}
