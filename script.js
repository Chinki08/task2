function validateForm() {
    // Access form fields safely using the form context strings
    let name = document.forms["contactForm"]["name"].value.trim();
    let email = document.forms["contactForm"]["email"].value.trim();

    // Verification check: if values are empty strings, trigger error alert
    if (name === "" || email === "") {
        alert("Name and Email must be filled out!");
        return false; // Blocks the form from actual submission
    }

    // Success alert if everything is verified successfully
    alert("Form submitted successfully!");
    return true;
}