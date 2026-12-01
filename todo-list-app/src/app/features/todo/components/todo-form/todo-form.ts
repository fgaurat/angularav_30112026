import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTodo } from '../../models/todo';
import { TodoService } from '../../services/todo-service';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule], // Template Driven Form
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {

  todoService:TodoService = inject(TodoService)
  todoFormModel: NewTodo = {
    title: '',
    completed: false,
  };

  submit() {
    console.log(this.todoFormModel);
    this.todoService.save(this.todoFormModel).subscribe()
  }


}
