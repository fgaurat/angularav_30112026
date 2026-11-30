import {interval, tap, map, take} from "rxjs"



// interval(500).pipe(
//     tap(data => console.log("tap avant",data)),
//     map(data => data *10),
//     tap(data => console.log("tap après",data))
// ).subscribe(data => console.log("subscribe",data))

// interval(500).subscribe(console.log)

let obs$ = interval(500)

obs$ = obs$.pipe(
    take(5),
    tap(d=>console.log("tap",d))
)

obs$.subscribe(data => console.log('obs1',data))
obs$.subscribe(data => console.log('obs2',data))

setTimeout(()=>{
    obs$.subscribe(data => console.log('\tobs3',data))
},1000)