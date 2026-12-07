import { Component, signal } from '@angular/core';
import { TodoList } from './features/todo/components/todo-list/todo-list';

@Component({
  selector: 'app-root',
  imports: [ TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ngrx-todo-list-app');
}
