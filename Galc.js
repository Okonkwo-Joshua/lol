// Get reference to the display input
const display = document.getElementById('display');

// Add a number or operator to the display
function appendValue(value) {
  display.value += value;
}

// Clear the display
function clearDisplay() {
  display.value = '';
}

// Calculate the result when "=" is pressed
function calculate() {
  const expression = display.value;
  try {
    const result = compute(expression);
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}

// Compute the result of a math expression (only + - * /)
function compute(expression) {
  // Split the expression into numbers and operators
  const tokens = expression.match(/(\d+(\.\d+)?|[+\-*/])/g);
  if (!tokens) throw new Error("Invalid input");

  const numbers = [];
  const operators = [];

  // Define operator precedence
  const precedence = { '+': 1, '-': 1, '*': 2, '/': 2 };

  // Helper function to do math
  function applyOperator(op, b, a) {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return a / b;
    }
  }

  // Process each token
  // for (const token of tokens) {
  //   if (!isNaN(token)) {
  //     numbers.push(parseFloat(token)); // It's a number
  //   } else {
  //     // Handle operator precedence
  //     while (
  //       operators.length &&
  //       precedence[operators[operators.length - 1]] >= precedence[token]
  //     ) {
  //       const op = operators.pop();
  //       const b = numbers.pop();
  //       const a = numbers.pop();
  //       numbers.push(applyOperator(op, b, a));
  //     }
  //     operators.push(token); // Push current operator
  //   }
  // }

  // Apply remaining operators
  // while (operators.length) {
  //   const op = operators.pop();
  //   const b = numbers.pop();
  //   const a = numbers.pop();
  //   numbers.push(applyOperator(op, b, a));
  // }

  // Final result
  // return numbers[0];
}


  see = document.getElementById("display")
  document.addEventListener("keydown", function(event) {
  console.log(event.key)
  if ( event.key == 'spacebar')[

  see.appendValue(7)
]
  if (event.key == 's')[
  see.play ()
    ]
  })