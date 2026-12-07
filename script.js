

// DOM MANIPULATION


//  1 SELECT THE REGISTRATION FORM
const registrationForm = document.getElementById("registrationForm");


 // 2 SELECT THE FOUR INPUT FIELDS


// Select the username input field
  const usernameInput = document.getElementById("username");

// Select the email input field
const emailInput = document.getElementById("email");

// Select the password input field
 const passwordInput = document.getElementById("password");

// Select the confirm password input field
 const confirmPasswordInput = document.getElementById("confirmPassword");



// 3 SELECT THE ERROR MESSAGE ELEMENTS


// Select the username error message
const usernameError = document.getElementById("usernameError");

// Select the email error message
const emailError = document.getElementById("emailError");

// Select the password error message
const passwordError = document.getElementById("passwordError");

// Select the confirm password error message
const confirmPasswordError = document.getElementById("confirmPasswordError");



// 4 SELECT THE SUBMIT BUTTON
const registerButton = document.getElementById("registerButton");



// 5 SELECT THE FORM STATUS MESSAGE

const formMessage = document.getElementById("formMessage");



// 6  Load Saved USERNAME


const savedUsername = localStorage.getItem("savedUsername");

if (savedUsername !== null) {

    usernameInput.value = savedUsername; }


    

// 7 FORM VALIDATION / CUSTOM VALIDATION / CONSTRAINT VALIDATION API


// Listen for changes in the Username field

usernameInput.addEventListener("input", function() {

    //  Clear any previous custom validation error

    usernameInput.setCustomValidity("");


    //  Get the username and convert it to lowercase

    const username = usernameInput.value.trim().toLowerCase();


    //  Define usernames that are not allowed

    const reservedUsernames = ["admin", "administrator"];


    //  Check whether the username is reserved

    if (reservedUsernames.includes(username)) {

        usernameInput.setCustomValidity(
            "This username is reserved. Please choose another username."
        );     }


    //  Check whether the username is valid

    if (!usernameInput.checkValidity()) {

        // Check whether the field is empty

        if (usernameInput.validity.valueMissing) {

        usernameError.textContent = "Please enter a username.";         }


        // Check whether the username is too short

        else if (usernameInput.validity.tooShort) {

       usernameError.textContent =
                "Username must be at least 3 characters long.";         }


        // Check whether the username contains invalid characters

        else if (usernameInput.validity.patternMismatch) {

            usernameError.textContent =
                "Use only letters, numbers, and underscores.";

        }

        // Check whether the username violates our custom rule

        else if (usernameInput.validity.customError) {

            usernameError.textContent =
                usernameInput.validationMessage;

        }

    }

    //  Clear the error message if the username is valid

    else {

        usernameError.textContent = "";

    }

});

