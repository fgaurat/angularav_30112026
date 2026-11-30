

const a = [10,20,30,40,50]

const [b,c,...d] = a

console.log(b,c,d)

const e = [...a,60] // 10,20,30,40,50, 60

console.log(e)

const o = {theName:"GAURAT",firstName:"Fred",age:22, job:"Dev"}

const {firstName,...o2} = o
console.log(firstName,o2)
const o3 = {...o,age:50}
console.log(o3)

const theValue=12

const o4 = {theValue} // {theValue:theValue}

console.log(o4)

