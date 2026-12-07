import { Component, inject, OnInit, Signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Todo, Todos } from '../../models/todo';
import { TodoStore } from '../../../../core/models/todo-store';
import { FormsModule } from '@angular/forms';
import { deleteTodo, loadTodos } from '../../actions/todo.actions';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList implements OnInit{
  private readonly store: Store<TodoStore> = inject(Store);
  todoList: Signal<Todos> = this.store.selectSignal((state) => state.todoList);


  ngOnInit(){
    this.store.dispatch(loadTodos())
  }


  delete(todo:Todo){
    this.store.dispatch(deleteTodo({todo}))
  }


}
