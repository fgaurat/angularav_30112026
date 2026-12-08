import { JsonPipe } from '@angular/common';
import { Component, Input, input, Signal, signal } from '@angular/core';

@Component({
  selector: 'app-page-04',
  imports: [JsonPipe],
  templateUrl: './page-04.html',
  styleUrl: './page-04.css',
})
export class Page04 {

  // todos:Signal<any> = input()
  @Input()
  todos=[]
}
