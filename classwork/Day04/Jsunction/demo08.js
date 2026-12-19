function arithmeticExecuter(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Final Output - ${res}`)
}
arithmeticExecuter((n1, n2) => n1 + n2, 50, 25)
arithmeticExecuter((n1, n2) => n1 - n2, 50, 25)
arithmeticExecuter((n1, n2) => n1 * n2, 50, 25)
arithmeticExecuter((n1, n2) => n1 / n2, 50, 25)