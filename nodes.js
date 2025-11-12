let myGlobal = 10;

function fun1() {
   let output = "";
   if (typeof myGlobal != "undefined") {
      output += "myGlobal: " + myGlobal;
   }
   console.log(output)
}

fun1()



let grit = 10;

function myOtfit () {
   let out = "";
   // return outerWear;
   if ( typeof grit != "undefined") {
      out += "oops: "  + grit;
   }
  console.log(out) 
}

myOtfit()

let outerWear = "T-shirt"

function myOutfit () {



   return outerWear;
}

console.log(myOutfit())


function minusSeven (num) {
   return num - 7
}

console.log(minusSeven(9))


let sum = 5;

function addThree () {
   
   return  sum +=3
}

console.log(addThree())


let changed;

function change(num) {
   return (num / 5) + 3
}

changed = change(10)

console.log(changed)