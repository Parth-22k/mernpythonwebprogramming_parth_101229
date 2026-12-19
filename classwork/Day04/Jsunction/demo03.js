function add(n1, n2) {
  console.log(`Total Addition - ${n1 + n2}`)
}
// Function alias
let myadd = add
add(15, 25)
myadd(20, 30)