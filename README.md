
## Reflection


### 1. How did event.preventDefault() help in handling form submission?
The event.preventDefault() method prevented the browser's default form submission behavior, which normally causes the page to reload or navigate away when a user submits a form.By using event.preventDefault() inside the form's submit event listener I was able to handle the submission using JavaScript without refreshing the page.

### 2. What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
HTML5 validation attributes provide built-in validation rules directly within HTML input elements. Examples include required, minlength, maxlength, type="email", and pattern. These attributes allow the browser to check basic requirements, such as whether a required field is empty, whether an email address has an acceptable format, or whether a username meets specified length and character requirements.

JavaScript-based validation provides greater flexibility because it allows developers to implement application-specific validation rules and control how validation messages are displayed. Using both approaches provides a more comprehensive validation solution. HTML5 handles common validation requirements, while JavaScript provides additional control, flexibility, real-time feedback, and custom validation logic.

### 3. Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?
I used the browser's localStorage feature to save the username entered by the user so that it could be retrieved when the user returned to the registration form. I used the localStorage.setItem() method to save the username as a key-value pair. The key was savedUsername, and the value was the username entered by the user.
