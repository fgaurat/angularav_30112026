import {
  Component,
  output,
  Output,
  OutputEmitterRef,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'app-hello-output',
  imports: [],
  templateUrl: './hello-output.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './hello-output.css',
})
export class HelloOutput {
  sayHello: OutputEmitterRef<string> = output<string>();

  onClick() {
    this.sayHello.emit('Fred');
  }
}
