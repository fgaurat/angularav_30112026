import { Component, inject, Signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Todo, Todos } from '../../models/todo';
import { TodoStore } from '../../../../core/models/todo-store';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  private readonly store: Store<TodoStore> = inject(Store);
  todoList: Signal<Todos> = this.store.selectSignal((state) => state.todoList);

  delete(todo:Todo){
    console.log(todo)
  }


}
