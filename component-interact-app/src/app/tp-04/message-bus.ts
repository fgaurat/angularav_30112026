import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessageBus {


  private bus = new Subject<string>()
  bus$ = this.bus.asObservable()

  dispatch(message:string){
    console.log(message)
    this.bus.next(message)
  }



}
