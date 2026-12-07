class Student implements Person {
  fullName: string;

  constructor(
    public firstName: string,
    public middleInitial: string,
    public lastName: string,
  ) {
    this.fullName = firstName + " " + middleInitial + " " + lastName;
  }
}

interface Person {
  firstName: string;
  lastName: string;
}

function greeter(person: Person) {
  return "Hello, " + person.firstName + " " + person.lastName;
}

let user = new Student("Jane", "M.", "User");

const g = greeter(user);

console.log(g);

const o = {
  name: "GAURAT",
  firstName: "Fred",
} as const;
// greeter.ts:33:3 - error TS2540: Cannot assign to 'name' because it is a read-only property.
o.name="DUPONT"

console.log(o)
