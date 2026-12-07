import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hello-input',
  imports: [],
  templateUrl: './hello-input.html',
  styleUrl: './hello-input.css',
})
export class HelloInput {


  name= input<string>();
}
