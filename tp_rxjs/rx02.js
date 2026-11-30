import {interval, tap, map, take, share} from "rxjs"

let obs$ = interval(500)

obs$ = obs$.pipe(
    take(5),
    tap(d=>console.log("tap",d)),
    share()
)

obs$.subscribe(data => console.log('obs1',data))
obs$.subscribe(data => console.log('obs2',data))

setTimeout(()=>{
    obs$.subscribe(data => console.log('\tobs3',data))
},1500)