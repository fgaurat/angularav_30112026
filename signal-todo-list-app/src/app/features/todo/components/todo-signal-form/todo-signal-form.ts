import { Component, inject, signal } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { NewTodo, Todo } from '../../models/todo';
import { form, required, FormField, FormRoot } from '@angular/forms/signals';

@Component({
  selector: 'app-todo-signal-form',
  imports: [FormField, FormRoot],
  templateUrl: './todo-signal-form.html',
  styleUrl: './todo-signal-form.css',
})
export class TodoSignalForm {

    todoService = inject(TodoService)


    // todoModel = signal<Omit<Todo,"id"|"userId">>
    todoModel = signal<NewTodo>({
      title:"",
      completed:false
    })

    readonly todoForm = form(this.todoModel,(schemaPath)=>{
      required(schemaPath.title,{message:"Title is required"})
    },
    {submission:{
      action: async (field) =>{
        this.todoService.save(field().value());

      }
    }}
  )

    // submit(event:Event){
    //   event.preventDefault()
    //   this.todoService.save(this.todoModel())
    // }



}
