 function checkAge(age) {
    if (age < 18) {
        throw new Error("You must be 18 or older.");
    }
    return "Welcome!";
 }
 try {
    let message = checkAge(16);
    console.log(message);
 } catch (error) {
    console.error("Signup failed:", error.message);
 }