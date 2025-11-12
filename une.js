let bee = 1;
const colors = ['red', 'green', 'blue'];
 const [fist, secnd] = colors;  //  cleaner
//  // Traditional Way
//  const first = colors[0];
//  const second = colors[1];
//  // ES6 Destructuring


    console.log(fist, secnd); // red green

    const person = {name: 'John', age: 25};
 const employee = {...person, role: 'Developer'};  // Adds new property
 console.log(employee); // { name: 'John', age: 25, role: 'Developer' }