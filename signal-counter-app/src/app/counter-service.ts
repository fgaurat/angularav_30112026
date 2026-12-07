import { Service, Signal, signal, WritableSignal } from '@angular/core';

@Service()
export class CounterService {

  private readonly _count: WritableSignal<number> = signal(0)
  // readonly count: Signal<number> = this._count.asReadonly()

  get count(): Signal<number>{
    return this._count.asReadonly()
  }

  inc(){
    this._count.update(c => c+1)
  }

  //o.cpt





}
