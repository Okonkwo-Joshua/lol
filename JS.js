//  let student = {
//   name: 'Alice',
//   age: 20,
//   course: 'Computer Science'
//  };
//  console.log(student);

//  for (const key of Object.keys(student)) {
//     console.log(`${key}: ${student[key]}`);
//  }



//  let vary = {
//   name: 'John',
//   address: {
//     city: 'New York',
//     zip: '10001'
//   }
//  };
//  console.log(vary.address.city); 


me = {
   name: 'divine',
   schools:{
      primary:['honey land', 'phidel'],
      secondary:['ambassador', 'grait'],
      uni:['unilag']
   },
   age: 36,
   hobbies: {
      sport: ['basketball', 'football'],
      books:{
         science: ['the theory of everything', 'untethered soul'],
         motivation: ['eat that frog', 'atomic habit']
      }
   }
}
console.log(`My name is ${me.name}, I will be ${me.age} in 10 years, I am currently an undergraduate at ${me.schools.uni[0]}. I attended ${me.schools.secondary[0]} secondary school and I love playing ${me.hobbies.sport[0]}. `);