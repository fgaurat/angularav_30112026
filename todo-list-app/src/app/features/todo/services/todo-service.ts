import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Todo, Todos } from '../models/todo';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodoService {

  httpClient = inject(HttpClient)

  findAll():Observable<Todos>{
    return this.httpClient.get<Todos>("http://localhost:3000/todos")
  }


}
