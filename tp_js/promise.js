function getTodo(id) {
  const p = new Promise((resolve, reject) => {
    setTimeout(function () {
      if (id <= 0) reject({ error: "Erreur id" });
      else {
        resolve({
          id,
          title: `Todo id:${id}`,
          completed: false,
        });
      }
    }, 200);
  });

  return p;
}

const pTodo = getTodo(0); // {id:1, title:"Todo id:1",completed:false}

pTodo
  .then((todo) => {
    console.log(todo);
  })
  .catch((err) => console.error(err));

// getTodo(1).then((todo)=>{
//     console.log(todo);
//     return getTodo(todo.id+1)
// }).then((todo)=>{
//     console.log(todo);
//     return getTodo(todo.id+1)
// }).then((todo)=>{
//     console.log(todo);
//     return getTodo(todo.id+1)
// }).then((todo)=>{
//     console.log(todo);
//     return getTodo(todo.id+1)
// }).then((todo)=>{
//     console.log(todo);
//     return getTodo(todo.id+1)
// })

// const p1 = getTodo(1)
// const p2 = getTodo(2)
// const p3 = getTodo(3)
// const p4 = getTodo(4)

// Promise.all([p1,p2,p3,p4]).then(all => console.log(all))

async function main() {
  const todo1 = await getTodo(1);
  console.log(todo1)
  const todo2 = await getTodo(2);
  console.log(todo2)
  const todo3 = await getTodo(3);
  console.log(todo3)
  const todo4 = await getTodo(4);
  console.log(todo4)
}

main();
