import { Component, inject } from '@angular/core';
import { FormBuilder, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageBus } from '@core/services/message-bus';
import { NewTodo } from '../../models/todo';
import { Actions } from '@core/enums/actions';

@Component({
  selector: 'app-todo-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './todo-reactive-form.html',
  styleUrl: './todo-reactive-form.css',
})
export class TodoReactiveForm {

  private fb:NonNullableFormBuilder = inject(FormBuilder).nonNullable
  private messageBus = inject(MessageBus)


  todoForm = this.fb.group({
    title:['',Validators.required],
    completed:[false]
  })

  submit(){
    const new_todo:NewTodo = this.todoForm.getRawValue()
    this.messageBus.dispatch({type:Actions.NEW_TODO,payload:new_todo})
  }


}
