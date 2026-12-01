import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NewTodo, Todo, Todos } from '../models/todo';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  httpClient = inject(HttpClient);

  readonly httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  findAll(): Observable<Todos> {
    return this.httpClient.get<Todos>(`${environment.baseUrl}/todos`);
  }

  delete(todo: Todo): Observable<void> {
    return this.httpClient.delete<void>(`${environment.baseUrl}/todos/${todo.id}`);
  }

  save(todo: NewTodo): Observable<Todo> {
    return this.httpClient.post<Todo>(`${environment.baseUrl}/todos`, todo,this.httpOptions);
  }
}
