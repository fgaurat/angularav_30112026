import { Component, inject } from '@angular/core';
import { CounterService } from '../counter-service';

@Component({
  imports: [],
  selector: 'app-counter-inc',
  styleUrl: './counter-inc.css',
  templateUrl: './counter-inc.html',
})
export class CounterInc {
  counterSignalService = inject(CounterService)



  inc(){
    this.counterSignalService.inc()
  }

}
