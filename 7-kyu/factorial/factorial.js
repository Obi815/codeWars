function factorial(n) {
  if(n < 0 || n > 12) throw new RangeError('n must be 0 to 12')
  let product = 1 
  for(let i = 2; i <= n; i++){
    product *= i
  }
  return product
}