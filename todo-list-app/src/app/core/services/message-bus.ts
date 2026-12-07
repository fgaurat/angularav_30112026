import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Action } from '../models/action';

@Injectable({
  providedIn: 'root',
})
export class MessageBus {


  private bus = new Subject<Action>()
  bus$ = this.bus.asObservable()

  dispatch(message:Action){
    console.log(message)
    this.bus.next(message)
  }



}
