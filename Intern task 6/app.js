document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');

    // Error message elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    // Email validation regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Validation functions
    function validateName() {
        const name = nameInput.value.trim();
        
        if (name === '') {
            showError(nameInput, nameError, 'Name is required');
            return false;
        }
        
        if (name.length < 2) {
            showError(nameInput, nameError, 'Name must be at least 2 characters long');
            return false;
        }
        
        if (!/^[a-zA-Z\s]+$/.test(name)) {
            showError(nameInput, nameError, 'Name should only contain letters and spaces');
            return false;
        }
        
        showSuccess(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        
        if (email === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        }
        
        showSuccess(emailInput, emailError);
        return true;
    }

    function validateMessage() {
        const message = messageInput.value.trim();
        
        if (message === '') {
            showError(messageInput, messageError, 'Message is required');
            return false;
        }
        
        if (message.length < 10) {
            showError(messageInput, messageError, 'Message must be at least 10 characters long');
            return false;
        }
        
        if (message.length > 500) {
            showError(messageInput, messageError, 'Message must be less than 500 characters');
            return false;
        }
        
        showSuccess(messageInput, messageError);
        return true;
    }

    function showError(input, errorElement, message) {
        input.classList.add('input-error');
        input.classList.remove('input-success');
        errorElement.textContent = message;
    }

    function showSuccess(input, errorElement) {
        input.classList.remove('input-error');
        input.classList.add('input-success');
        errorElement.textContent = '';
    }

    function clearValidation() {
        [nameInput, emailInput, messageInput].forEach(input => {
            input.classList.remove('input-error', 'input-success');
        });
        [nameError, emailError, messageError].forEach(error => {
            error.textContent = '';
        });
    }

    // Real-time validation on input
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);

    // Real-time validation on typing (with debounce)
    let timeout;
    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('input', function() {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                if (input === nameInput) validateName();
                else if (input === emailInput) validateEmail();
                else if (input === messageInput) validateMessage();
            }, 500);
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Hide previous success message
        successMessage.style.display = 'none';
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        // Check if all validations pass
        if (isNameValid && isEmailValid && isMessageValid) {
            // Simulate form submission
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            
            setTimeout(() => {
                // Show success message
                successMessage.style.display = 'block';
                
                // Reset form
                form.reset();
                clearValidation();
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
                
                // Scroll to success message
                successMessage.scrollIntoView({ behavior: 'smooth' });
            }, 1500);
        } else {
            // Focus on first invalid field
            const firstInvalidField = document.querySelector('.input-error');
            if (firstInvalidField) {
                firstInvalidField.focus();
            }
        }
    });

    // Test cases for edge cases
    function runTests() {
        console.log('Running validation tests...');
        
        // Test empty inputs
        console.log('Empty name validation:', validateName() === false);
        
        // Test invalid email formats
        emailInput.value = 'invalid-email';
        console.log('Invalid email validation:', validateEmail() === false);
        
        emailInput.value = 'test@';
        console.log('Incomplete email validation:', validateEmail() === false);
        
        emailInput.value = 'test@domain';
        console.log('No TLD email validation:', validateEmail() === false);
        
        // Test special characters in name
        nameInput.value = 'John123';
        console.log('Numbers in name validation:', validateName() === false);
        
        nameInput.value = 'John@Doe';
        console.log('Special chars in name validation:', validateName() === false);
        
        // Reset for normal use
        form.reset();
        clearValidation();
    }

    // Uncomment to run tests in console
    // runTests();
});
