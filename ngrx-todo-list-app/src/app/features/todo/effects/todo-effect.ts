import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TodoService } from '../services/todo-service';
import { deleteTodo, deleteTodoSuccess, loadTodos, loadTodosSuccess } from '../actions/todo.actions';
import { map, switchMap, tap } from 'rxjs';
import { Todo, Todos } from '../models/todo';
import { Action } from '@ngrx/store';

@Injectable({
  providedIn: 'root',
})
export class TodoEffect {
  private actions$ = inject(Actions);
  private todoService:TodoService= inject(TodoService);


  loadTodo$ = createEffect(()=>{

      return this.actions$.pipe(
        ofType(loadTodos),
        switchMap(()=>this.todoService.findAll()),
        map((todos:Todos)=>loadTodosSuccess({todos}))

      )
  })
  deleteTodo$ = createEffect(()=>{

      return this.actions$.pipe(
        ofType(deleteTodo),
        map((action:ReturnType<typeof deleteTodo>)=>{
          this.todoService.delete(action.todo).subscribe()
          return action;
        }),
        map((action:ReturnType<typeof deleteTodo>)=>deleteTodoSuccess({todo:action.todo}))
        // map((action:ReturnType<typeof deleteTodo>)=>loadTodos())

      )
  })





}
