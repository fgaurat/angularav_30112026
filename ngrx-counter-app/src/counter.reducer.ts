import { createReducer, on } from '@ngrx/store';
import { increment, decrement, reset } from './counter.actions';

export const initialState = {
  cpt:0,
  name:"GAURAT",
  firstName:"Fred"
};

export const counterReducer = createReducer(
  initialState,
  on(increment, (state) => ({...state,cpt:state.cpt + 1})),
  on(decrement, (state) => ({...state,cpt:state.cpt - 1})),
  on(reset, () => initialState)
);
