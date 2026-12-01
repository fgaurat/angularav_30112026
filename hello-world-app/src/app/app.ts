import { Component, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title:Signal<string> = signal('Bonjour');
  firstName:string = "Fred"

  // onChangeValue(event:Event){
  //   const input = event.target as HTMLInputElement
  //   const value = input.value
  //   console.log(value)
  //   this.firstName = value
  // }

  doclick(event:Event){
      event.preventDefault()
  }
}
