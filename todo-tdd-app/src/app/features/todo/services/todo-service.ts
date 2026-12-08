import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { NewTodo, Todo, Todos } from '../models/todo';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  httpClient = inject(HttpClient);
  readonly httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };
  private _todos:WritableSignal<Todos> = signal<Todos>([])


  get todos(){
    return this._todos
  }

  findAll(): void {
    this.httpClient.get<Todos>(`${environment.baseUrl}/todos`).subscribe((todos:Todos)=>this._todos.set(todos))
  }
  save(todo: NewTodo): void {
    this.httpClient.post<Todo>(`${environment.baseUrl}/todos`, todo,this.httpOptions).subscribe((newTodo:Todo)=>{
      this._todos.update((todos:Todos) => {

        // const newTodos = [...todos,newTodo]
        // todos.push(newTodo)
        // return todos
        return [...todos,newTodo]
      })
    })
  }
}
