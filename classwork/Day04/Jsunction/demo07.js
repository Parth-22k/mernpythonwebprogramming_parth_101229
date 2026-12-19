function add(n1, n2) {
  return n1 + n2
}
function sub(n1, n2) {
  return n1 - n2
}
function mul(n1, n2) {
  return n1 * n2
}
function div(n1, n2) {
  return n1 / n2
}
function arithmeticExecuter(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Calculated Value - ${res}`)
}
// Callback Functions -> The functions that are passed as n aregument to the
// higher order function are called as callback functions
arithmeticExecuter(add, 40, 20)
arithmeticExecuter(sub, 40, 20)
arithmeticExecuter(mul, 40, 20)
arithmeticExecuter(div, 40, 20)