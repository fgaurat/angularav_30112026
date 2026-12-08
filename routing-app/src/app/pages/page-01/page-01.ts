import { Component } from '@angular/core';
import { LargeComponent } from '../../components/large-component/large-component';

@Component({
  selector: 'app-page-01',
  imports: [LargeComponent],
  templateUrl: './page-01.html',
  styleUrl: './page-01.css',
})
export class Page01 {}
