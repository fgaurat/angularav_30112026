import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { NewTodo, Todo, Todos } from '../models/todo';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  httpClient = inject(HttpClient);


  private readonly _todos = signal<Todos>([])
  readonly completedTodos = computed(()=> this._todos().filter(todo => todo.completed))

  get todos(){
    return this._todos.asReadonly()
  }

  readonly httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  findAll(): void {
    this.httpClient.get<Todos>(`${environment.baseUrl}/todos`).subscribe((todos:Todos)=>this._todos.set(todos))
  }

  deleteFreshness(todo: Todo): void {
    this.httpClient.delete<void>(`${environment.baseUrl}/todos/${todo.id}`).subscribe(()=>this.findAll())
  }

  deletePerformance(todo: Todo): void {
    this.httpClient.delete<void>(`${environment.baseUrl}/todos/${todo.id}`).subscribe(()=>this._todos.update(todos => todos.filter(t=> t.id !== todo.id)))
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
