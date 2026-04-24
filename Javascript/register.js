document.getElementById('register-form').addEventListener('submit', function (e) {
    e.preventDefault(); // Stop form from submitting immediately

    let isValid = true;
    const form = this;

    // Helper function to show errors
    let showError = (id, message) => {
        let input = document.getElementById(id);
        let errorDiv = input.nextElementSibling;
        errorDiv.textContent = message;
        input.classList.add('is-invalid');
        isValid = false;
    };

    // He
    const clearError = (id) => {
        const input = document.getElementById(id);
        const errorDiv = input.nextElementSibling;
        errorDiv.textContent = '';
        input.classList.remove('is-invalid');
    };

    // 1. Validate First & Last Name (Not empty)
    ['firstName', 'lastName'].forEach(id => {
        const val = document.getElementById(id).value.trim();
        clearError(id);
        if (val === "") showError(id, "This field is required.");
    });

    // 2. Validate Phone (Simple 10-digit check - adjust regex as needed)
    let phone = document.getElementById('phone');
    clearError('phone');
    let phoneRegex = /^\d{10,}$/; 
    if (!phoneRegex.test(phone.value.trim())) {
        showError('phone', "Please enter a valid phone number (at least 10 digits).");
    }

    // 3. Validate Vehicle Selection
    let vehicle = document.getElementById('vehicle');
    clearError('vehicle');
    if (vehicle.value === "") {
        showError('vehicle', "Please select a vehicle type.");
    }

    // 4. Validate Email
    let email = document.getElementById('email');
    clearError('email');
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        showError('email', "Please enter a valid email address.");
    }

    // 5. Validate Password (Min 6 characters)
    let password = document.getElementById('password');
    clearError('password');
    if (password.value.length < 6) {
        showError('password', "Password must be at least 6 characters long.");
    }

    // Final Action
    if (isValid) {
        alert("Form submitted successfully!");
        // form.submit(); // Uncomment this to actually send the data
    }
});

