import { createReducer, on } from '@ngrx/store';
import { Todos } from '../models/todo';
import { deleteTodoSuccess, loadTodosSuccess } from '../actions/todo.actions';

export const intialState: Todos = [];

export const todoReducer = createReducer(
  intialState,
  on(loadTodosSuccess, (state,action)=>action.todos),
  on(deleteTodoSuccess, (state,action)=>state.filter(todo => todo.id !== action.todo.id))
)
