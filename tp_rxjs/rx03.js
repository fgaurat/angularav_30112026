import {interval, tap, map, take, share,merge} from "rxjs"


let obs1$ = interval(500).pipe(map(d => `obs1 ${d}`))
let obs2$ = interval(1000).pipe(map(d => `obs2 ${d}`))

let obs3$ = merge(obs1$,obs2$)
obs3$.subscribe(console.log)

