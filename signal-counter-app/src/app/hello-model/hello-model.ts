import { Component, model } from '@angular/core';

@Component({
  selector: 'app-hello-model',
  imports: [],
  templateUrl: './hello-model.html',
  styleUrl: './hello-model.css',
})
export class HelloModel {
  name = model();

  reset(){
    this.name.set('')
  }

  onInput(event:Event){
    const target = event.target as HTMLInputElement
    const value = target.value
    this.name.set(value)
  }


}
