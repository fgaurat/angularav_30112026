import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { EMPTY, Observable } from 'rxjs';
import { Todo, Todos } from '../../models/todo';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  imports: [AsyncPipe,FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {

  readonly todoService:TodoService = inject(TodoService)
  todos$:Observable<Todos> = this.todoService.findAll()


  private changeDetectorRef = inject(ChangeDetectorRef)

  // constructor(){
  //   this.todoService.findAll().subscribe(data => {
  //     this.todos = data
  //     // this.changeDetectorRef.markForCheck()
  //   })

  // }
  delete(todo:Todo){
      this.todoService.delete(todo).subscribe(()=>{
        this.todos$ = this.todoService.findAll()
        this.changeDetectorRef.markForCheck()
      })
  }
}
