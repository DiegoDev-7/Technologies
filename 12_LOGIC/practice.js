const matrix = [
  [5, 5, 5],
  [10, 20, 30],
  [2, 2, 2],
  [15, 15, 15]
]

function fun(matrix) {
  let max = -Infinity
  
  for (let i = 0; i < matrix.length; i++) {
    
    let sum = 0

    for (let j = 0; j < matrix[i].length; j++) {
      
      sum += matrix[i][j]

    }

    if (sum > max) {
      max = sum
    }
  }

  return max
}

console.log(fun(matrix))
