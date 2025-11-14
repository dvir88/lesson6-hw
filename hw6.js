// 1
function checkIfIdFromInput() {
    const userInput = document.getElementById("user-input").value;
    const regex = /^\d{9}$/;
    return regex.test(userInput);
}

// 2
function isPrime(num) {
  if (num <= 1) {
    return false;
  }
  if (num === 2) {
    return true;
  }
  if (num % 2 === 0) {
    return false;
  }

  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// 3
function spaceBeforeCap(str) {
    let newStr = "";
    for (let i = 0; i < str.length; i++) {
        if (str[i] >= 'A' && str[i] <= 'Z') {
            newStr += " " + str[i];
        } else {
            newStr += str[i];
        }
    }
    return newStr;
}

// 4
function shortInLongString(longStr, shortStr){
    if (shortStr.length === 0){
        return 0
    }

    let counter = 0
    let index = 0

    while ((index = longStr.indexOf(shortStr, index)) !== -1){
        counter++
        index += shortStr.length
    }
    return counter;
}

// 5 - challenge Q -> i used the internet for gathering the answer
function bubbleSortString(str){
    let arr = str.split('')

    for (let i = 0; i < arr.length - 1; i++){
        for (let j = 0; j < arr.length - 1 - i; j++){
            if (arr[j] > arr[j + 1]){
                let temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
            }
        }
    }
    return arr.join('');
}

// 6 - calc
let expression = "";

function press(value){
  expression += value
  document.getElementById("display").value = expression
}

function clearDisplay(){
  expression = ""
  document.getElementById("display").value = ""
}

function calculate(){
  try{
    const result = evaluateExpression(expression)
    document.getElementById("display").value = result
    expression = result.toString()
  } catch{
    document.getElementById("display").value = "שגיאה"
    expression = ""
  }
}

function evaluateExpression(expr){
  const tokens = expr.match(/\d+|\+|\-|\*|\//g)
  if (!tokens) throw "Invalid expression"

  const output = []
  const operators = []

  const precedence = {
    '+': 1,
    '-': 1,
    '*': 2,
    '/': 2
  }

  for (let token of tokens){
    if (!isNaN(token)){
      output.push(Number(token))
    } else if (['+', '-', '*', '/'].includes(token)){
      while(
        operators.length && precedence[operators[operators.length - 1]] >= precedence[token]){
        output.push(operators.pop())
      }
      operators.push(token)
    }
  }

  while (operators.length){
    output.push(operators.pop())
  }

  const stack = []
  for (let token of output){
    if (typeof token === 'number'){
      stack.push(token)
    } else{
      const b = stack.pop()
      const a = stack.pop()
      switch (token){
        case '+': stack.push(a + b); break
        case '-': stack.push(a - b); break
        case '*': stack.push(a * b); break
        case '/': stack.push(a / b); break
      }
    }
  }
  return stack[0]
}