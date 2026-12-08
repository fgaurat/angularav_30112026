import { TestBed } from '@angular/core/testing';

import { TodoService } from './todo-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { NewTodo, Todo, Todos } from '../models/todo';


const TODOS: Todos = [
 {
      "userId": 1,
      "id": 9,
      "title": "molestiae perspiciatis ipsa",
      "completed": false
    },
    {
      "userId": 1,
      "id": 10,
      "title": "illo est ratione doloremque quia maiores aut",
      "completed": true
    },
    {
      "userId": 1,
      "id": 11,
      "title": "vero rerum temporibus dolor",
      "completed": true
    }
]

describe('TodoService', () => {
  let service: TodoService;
  let httpTesting: HttpTestingController

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers:[
        provideHttpClient(),provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(TodoService);
    httpTesting = TestBed.inject(HttpTestingController)
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('get empty list of todos',()=>{
      expect(service.todos()).toEqual([]);
  })

  describe("findAll",()=>{


    it("get request",()=>{
      //Arrange
      service.findAll()
      const req = httpTesting.expectOne("http://localhost:3000/todos")
      expect(req.request.method).toBe('GET')
      req.flush([])
    })

    it('GET 3 Todos',()=>{
      //Arrange
      service.findAll()
      httpTesting.expectOne("http://localhost:3000/todos").flush(TODOS)
      expect(service.todos()).toEqual(TODOS)

    })


  })
  describe("save",()=>{

    it('send post requests',()=>{
      const newTodo:NewTodo = {title:"New todo",completed:false}
      const savedTodo:Todo = {id:12,userId:1,...newTodo}

      service.save(newTodo)

      const req = httpTesting.expectOne("http://localhost:3000/todos")
      expect(req.request.method).toBe("POST")
      expect(req.request.body).toEqual(newTodo)
      req.flush(savedTodo)

    })


  })

});
