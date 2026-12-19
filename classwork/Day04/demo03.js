// constructor function
function Person(name = "", age = 0) {
  this.name = name
  this.age = age
}
const p1 = new Person()
console.log(p1)
const p2 = new Person("Rahul", 25)
console.log(p2)
const p3 = new Person("Amit", 28)
p3.mobile = "9123456780"
console.log(p3)
const p4 = new Person("Kiran", 30)
p4.city = "nashik"
console.log(p4)