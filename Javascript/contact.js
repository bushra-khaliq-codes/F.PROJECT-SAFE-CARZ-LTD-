


document.getElementById('register-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form from refreshing the page
    
    let isValid = true;

    // Helper function to show errors
    const showError = (id, msg) => {
        const input = document.getElementById(id);
        input.classList.add('is-invalid');
        input.nextElementSibling.innerText = msg;
        isValid = false;
    };

    // Helper to clear errors
    const clearError = (id) => {
        const input = document.getElementById(id);
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        input.nextElementSibling.innerText = "";
    };

    // 1. First Name Validation
    const firstName = document.getElementById('firstName').value.trim();
    if (firstName.length < 2) {
        showError('firstName', 'First name must be at least 2 characters.');
    } else {
        clearError('firstName');
    }

    // 2. Last Name Validation (Regex check)
    const lastName = document.getElementById('lastName').value.trim();
    const nameRegex = /^[A-Za-z\s\.\-]{3,40}$/;
    if (!nameRegex.test(lastName)) {
        showError('lastName', 'Please enter a valid last name (3-40 characters).');
    } else {
        clearError('lastName');
    }

    // 3. Phone Validation (Pakistan format example: 10-12 digits)
    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^[0-9]{10,12}$/;
    if (!phoneRegex.test(phone)) {
        showError('phone', 'Enter a valid phone number (10-12 digits).');
    } else {
        clearError('phone');
    }

    // 4. Vehicle Selection
    const vehicle = document.getElementById('vehicle').value;
    if (vehicle === "") {
        showError('vehicle', 'Please select a vehicle type.');
    } else {
        clearError('vehicle');
    }

    // 5. Email Validation
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email address.');
    } else {
        clearError('email');
    }

    // 6. Password Validation
    const password = document.getElementById('password').value;
    if (password.length < 6) {
        showError('password', 'Password must be at least 6 characters.');
    } else {
        clearError('password');
    }

    // FINAL SUBMIT ACTION
    if (isValid) {
        alert('Form submitted successfully for Safe Carz!');
        
    }
});