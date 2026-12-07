import { Component, inject, Signal } from '@angular/core';
import { CounterService } from '../counter-service';

@Component({
  imports: [],
  selector: 'app-counter-show',
  styleUrl: './counter-show.css',
  templateUrl: './counter-show.html',
})
export class CounterShow {
  counterSignalService = inject(CounterService)
  count:Signal<number> =this.counterSignalService.count
}
