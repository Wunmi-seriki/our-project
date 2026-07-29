console.log("JAVASCRIPT IS CONNECTED"); //with this my Javascript is connected
//Lets Collect The Registration Form data.

   //STEP 1 GET THE FORM
// STEP 1
const form = document.querySelector("form");

// STEP 2 get all the inputs by their IDs
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const gender = document.getElementById("gender");
const age = document.getElementById("age");
const course = document.getElementById("course");
const passport = document.getElementById("passport");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

// STEP 3 listen for form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    //STEP 4 READ THE FORM VALUES: when someone clicks register, we dnt just want to knw the button was clicked.
    //we also want to knw exactly what the USER TYPED.

    const student = {
    fullName: fullName.value,
    email: email.value,
    gender: gender.value,
    age: age.value,
    course: course.value
};

console.log(student);


// STEP 5: SAVE THE STUDENT
let students = [];
students.push(student);
console.log(students);

// STEP 6: LOCAL STORAGE
localStorage.setItem("students", JSON.stringify(students));
console.log(students);

//BEFORE STEP (seven)
//How to check Local Storage.In your browser:
//Press F12 (or right-click → Inspect).
//Click the Application tab.(In some browsers, it may be under Storage.)
//On the left, click Local Storage.
//Click your website (for example, http://127.0.0.1:5500 or localhost).
//Look for a key named: STUDENT for instance.





});
