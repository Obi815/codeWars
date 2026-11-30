//Params: Given two arrays with numbers
//Return: return the total of every number added 
function arrayPlusArray(arr1, arr2) {
  return [...arr1,...arr2].reduce((a, c) => a + c, 0)
}