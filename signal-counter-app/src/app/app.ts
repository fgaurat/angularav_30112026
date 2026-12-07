import {
  Component,
  computed,
  effect,
  Signal,
  signal,
  untracked,
  WritableSignal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { HelloOutput } from './hello-output/hello-output';
import { HelloInput } from './hello-input/hello-input';
import { HelloModel } from './hello-model/hello-model';
import { httpResource } from '@angular/common/http';
import { CounterInc } from './counter-inc/counter-inc';
import { CounterShow } from './counter-show/counter-show';

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  imports: [HelloOutput, HelloInput, HelloModel, CounterInc, CounterShow],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signal-counter-app');
  readonly count: WritableSignal<number> = signal(0);
  readonly count2: WritableSignal<number> = signal(100);
  readonly doubleCount: Signal<number> = computed(() => this.count() * 2);

  readonly nameSignal: Signal<string> = signal('Fred Signal');
  readonly name = 'Fred';

  readonly todos = httpResource<Todo[]>(() => 'http://localhost:3000/todos')

  setTo12() {
    this.count.set(12);
  }

  inc() {
    this.count.update((value) => value + 1);
  }

  inc2() {
    this.count2.update((value) => value + 1);
  }

  constructor() {
    effect(() => {
      console.log(`count: ${this.count()}, count2: ${untracked(this.count2)}`);
    });
  }

  onSayHello(name: string) {
    console.log('hello', name);
  }
}
