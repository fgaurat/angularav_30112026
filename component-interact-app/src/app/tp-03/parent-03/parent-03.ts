import { Component, ViewChild } from '@angular/core';
import { Child03 } from '../child-03/child-03';

@Component({
  selector: 'app-parent-03',
  imports: [Child03],
  templateUrl: './parent-03.html',
  styleUrl: './parent-03.css',
})
export class Parent03 {

  @ViewChild('otherChild')
  otherChild?:Child03

  otherIncrement(){
    this.otherChild?.increment()
  }
}
