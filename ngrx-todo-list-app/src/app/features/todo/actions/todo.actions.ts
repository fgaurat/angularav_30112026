import { createAction, props } from "@ngrx/store";
import { Actions } from "../../../core/enums/actions";
import { Todo, Todos } from "../models/todo";



export const loadTodos = createAction(Actions.LOAD_TODOS)
export const loadTodosSuccess = createAction(Actions.LOAD_TODOS_SUCCESS,props<{todos:Todos}>())
export const deleteTodo = createAction(Actions.DELETE_TODO,props<{todo:Todo}>())
export const deleteTodoSuccess = createAction(Actions.DELETE_TODO_SUCCESS,props<{todo:Todo}>())
