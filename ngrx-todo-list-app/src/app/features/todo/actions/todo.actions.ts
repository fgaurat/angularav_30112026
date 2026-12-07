import { createAction } from "@ngrx/store";
import { Actions } from "../../../core/enums/actions";



export const loadTodos = createAction(Actions.LOAD_TODOS)
