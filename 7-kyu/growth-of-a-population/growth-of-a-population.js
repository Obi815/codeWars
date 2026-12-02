// Params: 
//  Given a population - p0
//  Given random percent - percent 
//  Given random number of move in negative or positive - aug
//  Given a random target population - p
​
// Return: Count of years it takes to get to the target population
​
// Examples: 
// (nbYear(1500, 5, 100, 5000), 15)
// (nbYear(1500000, 0.25, 1000, 2000000), 94)
// (nbYear(1500, 5, 100, 5000), 15)
​
function nbYear(p0, percent, aug, p) {
//   Create a variable set to 0 
//   Create a while loop to run till target p is reached
//   add together the numbers
//   return the years count
  let years = 0
  while(p0 < p){
    p0 = Math.floor(p0 + p0 * percent / 100 + aug);
    years++
  }
  return years
}