function appendValue(value) {
  document.getElementById('display').value += value;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function calculate() {
  const expression = document.getElementById('display').value;
  try {
    const result = evaluate(expression);
    document.getElementById('display').value = result;
  } catch {
    document.getElementById('display').value = 'Error';
  }
}

// Basic parser and evaluator for + - * /
function evaluate(expr) {
  const tokens = expr.match(/(\d+(\.\d+)?|[+\-*/])/g);
  if (!tokens) throw new Error("Invalid expression");

  const output = [];
  const operators = [];

  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };

  for (const token of tokens) {
    if (!isNaN(token)) {
      output.push(parseFloat(token));
    } else if (['+', '-', '*', '/'].includes(token)) {
      while (
        operators.length &&
        precedence[operators[operators.length - 1]] >= precedence[token]
      ) {
        output.push(operators.pop());
      }
      operators.push(token);
    }
  }

  while (operators.length) {
    output.push(operators.pop());
  }

  const stack = [];
  for (const token of output) {
    if (typeof token === 'number') {
      stack.push(token);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      switch (token) {
        case '+': stack.push(a + b); break;
        case '-': stack.push(a - b); break;
        case '*': stack.push(a * b); break;
        case '/': stack.push(a / b); break;
      }
    }
  }

  if (stack.length !== 1) throw new Error("Invalid result");
  return stack[0];
}


document.addEventListener("keydown", function(event){
    
})

