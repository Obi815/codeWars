//Params: Given a positive number
//Return: number of rounds it took to get to one number
function persistence(num) {
  //set a count to 0
  //run a while loop to run until number is less than 10
  //split each number than multiply it together 
  let count = 0
  while(num > 9){ 
    num = String(num).split('').reduce((a,c) => a * Number(c), 1)
    count++
  }
  return count
}