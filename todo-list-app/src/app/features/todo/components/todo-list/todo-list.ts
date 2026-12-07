import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { EMPTY, filter, merge, Observable, switchMap } from 'rxjs';
import { Todo, Todos } from '../../models/todo';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessageBus } from '../../../../core/services/message-bus';
import { Actions } from '../../../../core/enums/actions';
import { Action } from '@core/models/action';

@Component({
  selector: 'app-todo-list',
  imports: [AsyncPipe,FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {

  readonly todoService:TodoService = inject(TodoService)
  todos$:Observable<Todos> = this.todoService.findAll()
  messageBus = inject(MessageBus)

  private changeDetectorRef = inject(ChangeDetectorRef)

  constructor(){
    const new$: Observable<Todo> = this.messageBus.bus$.pipe(
      filter(action => action.type === Actions.NEW_TODO),
      switchMap(action => this.todoService.save(action.payload))
    )

    const delete$: Observable<void> = this.messageBus.bus$.pipe(
      filter(action => action.type === Actions.DELETE_TODO),
      switchMap(action => this.todoService.delete(action.payload))
    )

    const load$: Observable<Action> = this.messageBus.bus$.pipe(
      filter(action => action.type === Actions.LOAD_TODOS)
    )



    this.todos$ = merge(new$,delete$,load$).pipe(
      switchMap(action => this.todoService.findAll())
    )


    // this.todoService.findAll().subscribe(data => {
    //   this.todos = data
    //   // this.changeDetectorRef.markForCheck()
    // })

  }
  delete(todo:Todo){
      this.messageBus.dispatch({type:Actions.DELETE_TODO,payload:todo})

      // this.todoService.delete(todo).subscribe(()=>{
      //   this.todos$ = this.todoService.findAll()
      //   this.changeDetectorRef.markForCheck()
      // })
  }

  ngAfterViewInit(){
    this.messageBus.dispatch({type:Actions.LOAD_TODOS})
  }
}
