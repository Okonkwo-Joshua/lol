let score = 100;
 if (score >= 90) {
    console.log("Grade: A");
 } else if (score >= 80) {
    console.log("Grade: B");
 } else if (score >= 70) {
    console.log("Grade: C");
 } else {
    console.log("Grade: D");
 }


  let fruit = "orange";
 switch (fruit) {
    case "banana":
        console.log("You chose a banana.");
        break;
    case "apple":
        console.log("You chose an apple.");
        break;
    case "orange":
        console.log("You chose an orange.");
        break;
    default:
        console.log("Unknown fruit.");
 }



document.getElementById('btn').addEventListener('click', function(event) {
    console.log(event);  // Logs the event object
 });
