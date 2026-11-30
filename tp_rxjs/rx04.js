import {interval, tap, map, take, share,merge,switchMap} from "rxjs"



// |---------0-1-2-3-4-1---------2---------3

let obs$ = interval(1000).pipe(
    take(5),
    tap(d => console.log("premier",d)),
    switchMap(d => interval(200).pipe(take(5))),
    tap(d => console.log("\tsecond",d)),
    switchMap(d => interval(10).pipe(take(5))),
    tap(d => console.log("\t\ttroisème",d)),
)
obs$.subscribe()