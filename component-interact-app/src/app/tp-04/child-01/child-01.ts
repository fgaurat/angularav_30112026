import { Component, inject } from '@angular/core';
import { MessageBus } from '../message-bus';

@Component({
  selector: 'app-child-01',
  imports: [],
  templateUrl: './child-01.html',
  styleUrl: './child-01.css',
})
export class Child01 {

    messageBus = inject(MessageBus)


    increment(){
      this.messageBus.dispatch('INC')
    }

}
