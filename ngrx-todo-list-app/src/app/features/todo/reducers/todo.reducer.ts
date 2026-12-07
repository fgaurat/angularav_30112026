import { createReducer, on } from '@ngrx/store';
import { Todos } from '../models/todo';
import { loadTodosSuccess } from '../actions/todo.actions';

export const intialState: Todos = [];

export const todoReducer = createReducer(
  intialState,
  on(loadTodosSuccess, (state,action)=>action.todos)
)
