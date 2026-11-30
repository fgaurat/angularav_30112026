import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { EMPTY, Observable } from 'rxjs';
import { Todos } from '../../models/todo';

@Component({
  selector: 'app-todo-list',
  imports: [],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {

  readonly todoService:TodoService = inject(TodoService)
  todos:Todos = []

  private changeDetectorRef = inject(ChangeDetectorRef)

  constructor(){
    this.todoService.findAll().subscribe(data => {
      this.todos = data
      this.changeDetectorRef.markForCheck()
    })

  }
}
