import { Component } from '@angular/core';
import { Child01 } from '../child-01/child-01';
import { Child02 } from '../child-02/child-02';

@Component({
  selector: 'app-parent-04',
  imports: [Child01,Child02],
  templateUrl: './parent-04.html',
  styleUrl: './parent-04.css',
})
export class Parent04 {}
