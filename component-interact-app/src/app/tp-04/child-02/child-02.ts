import { Component, inject } from '@angular/core';
import { MessageBus } from '../message-bus';

@Component({
  selector: 'app-child-02',
  imports: [],
  templateUrl: './child-02.html',
  styleUrl: './child-02.css',
})
export class Child02 {

  cpt=0
  messageBus = inject(MessageBus)

  constructor(){
    this.messageBus.bus$.subscribe((message)=>this.cpt++)
  }


}
