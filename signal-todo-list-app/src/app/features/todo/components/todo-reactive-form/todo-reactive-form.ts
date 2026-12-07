import { Component, inject } from '@angular/core';
import { FormBuilder, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewTodo } from '../../models/todo';
import { TodoService } from '../../services/todo-service';

@Component({
  selector: 'app-todo-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './todo-reactive-form.html',
  styleUrl: './todo-reactive-form.css',
})
export class TodoReactiveForm {

  private fb:NonNullableFormBuilder = inject(FormBuilder).nonNullable
  todoService = inject(TodoService)

  todoForm = this.fb.group({
    title:['',Validators.required],
    completed:[false]
  })

  submit(){
    const new_todo:NewTodo = this.todoForm.getRawValue()
    this.todoService.save(new_todo)
  }


}
