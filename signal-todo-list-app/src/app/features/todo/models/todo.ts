export interface Todo {
  id:number
  userId:number
  title:string
  completed:boolean
}


export type Todos = Todo[]

export type NewTodo = Omit<Todo,"id"|"userId">

// let t:Todo;

// t = {userId:2,title:"le titre",completed:false}





