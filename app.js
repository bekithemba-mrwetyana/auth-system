(function () {

    const signupForm = document.getElementById('signupForm');

    const firstname = document.getElementById('signupFirstName');
    const lastname = document.getElementById('signupLastName');
    const email = document.getElementById('signupEmail');
    const password = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const submitBtn = document.getElementById('submit-btn');

    // Shared email validator
    function isValidEmail(emailValue) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(emailValue);
    }

    function showError(message) {
        submitBtn.classList.add('error');
        console.log(message);

        setTimeout(() => {
            submitBtn.classList.remove('error');
        }, 2000);
    }

    function validateSignup() {

        const firstNameValue = firstname.value.trim();
        const lastNameValue = lastname.value.trim();
        const emailValue = email.value.trim();
        const passwordValue = password.value.trim();
        const confirmPasswordValue = confirmPassword.value.trim();

        if (firstNameValue === "") {
            showError("First name is required");
            return false;
        }

        if (lastNameValue === "") {
            showError("Last name is required");
            return false;
        }

        if (emailValue === "" || !isValidEmail(emailValue)) {
            showError("Enter a valid email");
            return false;
        }

        if (passwordValue === "" || passwordValue.length < 8) {
            showError("Password must be at least 8 characters");
            return false;
        }

        if (confirmPasswordValue !== passwordValue) {
            showError("Passwords do not match");
            return false;
        }

        return true;
    }

    function validateLogin() {

        const emailValue = email.value.trim();
        const passwordValue = password.value.trim();

        if (emailValue === "" || !isValidEmail(emailValue)) {
            showError("Enter a valid email");
            return false;
        }

        if (passwordValue === "" || passwordValue.length < 8) {
            showError("Password must be at least 8 characters");
            return false;
        }

        return true;
    }

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();

        validateSignup();
    });

})();