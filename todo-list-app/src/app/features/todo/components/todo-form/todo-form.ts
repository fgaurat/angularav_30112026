import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTodo } from '../../models/todo';
import { TodoService } from '../../services/todo-service';
import { Actions } from '../../../../core/enums/actions';
import { MessageBus } from '@core/services/message-bus';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule], // Template Driven Form
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {

  // todoService:TodoService = inject(TodoService)
  messageBus = inject(MessageBus)

  todoFormModel: NewTodo = {
    title: '',
    completed: false,
  };

  submit() {
    // console.log(this.todoFormModel);
    // this.todoService.save(this.todoFormModel).subscribe()
    this.messageBus.dispatch({type:Actions.NEW_TODO,payload:this.todoFormModel})
  }




}
