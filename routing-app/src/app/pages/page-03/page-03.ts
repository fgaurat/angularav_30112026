import { Component, input, Signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-page-03',
  imports: [],
  templateUrl: './page-03.html',
  styleUrl: './page-03.css',
})
export class Page03 {

  // firstName: Signal<string> = input('')
  firstName:string =""
   constructor(route: ActivatedRoute) {
        route.params.subscribe((p) => this.firstName= p['firstName']);

   }

}
