import { Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { Todo } from '../../models/todo';

@Component({
  selector: 'app-todo-list',
  imports: [],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {

  todoService = inject(TodoService)
  todos =this.todoService.todos
  completedTodos =this.todoService.completedTodos

  constructor(){
    this.todoService.findAll()
  }

  delete(todo:Todo){
    // this.todoService.deleteFreshness(todo)
    this.todoService.deletePerformance(todo)
  }

}
