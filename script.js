// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('referralForm');
    const successMessage = document.getElementById('successMessage');
    const newReferralBtn = document.getElementById('newReferralBtn');
    const submitBtn = form.querySelector('.submit-btn');

    // Phone number formatting
    const phoneInput = document.getElementById('friendPhone');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });

    // Real-time validation
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.parentElement.classList.contains('error')) {
                validateField(this);
            }
        });
    });

    function validateField(field) {
        const formGroup = field.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');
        
        // Remove existing error message if any
        if (errorMessage) {
            errorMessage.remove();
        }
        formGroup.classList.remove('error');

        if (!field.value.trim()) {
            showError(formGroup, 'This field is required.');
            return false;
        }

        // Email validation
        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                showError(formGroup, 'Please enter a valid email address.');
                return false;
            }
        }

        // Phone validation
        if (field.type === 'tel') {
            const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
            if (!phoneRegex.test(field.value)) {
                showError(formGroup, 'Please enter a valid phone number.');
                return false;
            }
        }

        // Name validation
        if (field.id.includes('Name') && field.id !== 'friendFullName') {
            if (field.value.trim().length < 2) {
                showError(formGroup, 'Name must be at least 2 characters long.');
                return false;
            }
        }

        // Full name validation
        if (field.id === 'friendFullName') {
            const nameParts = field.value.trim().split(/\s+/);
            if (nameParts.length < 2) {
                showError(formGroup, 'Please enter both first and last name.');
                return false;
            }
        }

        return true;
    }

    function showError(formGroup, message) {
        formGroup.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
    }

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        const requiredFields = form.querySelectorAll('input[required], textarea[required]');
        
        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        // Check consent checkbox
        const consentCheckbox = document.getElementById('consent');
        if (!consentCheckbox.checked) {
            const consentGroup = consentCheckbox.parentElement;
            showError(consentGroup, 'You must consent to share contact information.');
            isValid = false;
        }

        if (!isValid) {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            Submitting...
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 0L8 6L2 8L8 10L10 16L12 10L18 8L12 6L10 0Z" fill="white"/>
            </svg>
        `;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Collect form data
            const formData = {
                employeeFirstName: document.getElementById('employeeFirstName').value,
                employeeLastName: document.getElementById('employeeLastName').value,
                friendFullName: document.getElementById('friendFullName').value,
                friendEmail: document.getElementById('friendEmail').value,
                friendPhone: document.getElementById('friendPhone').value,
                recommendation: document.getElementById('recommendation').value,
                consent: document.getElementById('consent').checked
            };

            console.log('Form submitted with data:', formData);

            // Show success message
            const formHeader = document.querySelector('.form-header');
            formHeader.style.display = 'none';
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Reset button state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            submitBtn.innerHTML = `
                Submit Referral
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 0L8 6L2 8L8 10L10 16L12 10L18 8L12 6L10 0Z" fill="white"/>
                </svg>
            `;

            // In a real application, you would send this data to your server
            // fetch('/api/referrals', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(formData)
            // })
            // .then(response => response.json())
            // .then(data => {
            //     // Handle success
            // })
            // .catch(error => {
            //     // Handle error
            //     console.error('Error:', error);
            //     // Show error message to user
            // });

        }, 1500); // Simulate network delay
    });

    // New referral button
    newReferralBtn.addEventListener('click', function() {
        form.reset();
        form.style.display = 'block';
        successMessage.style.display = 'none';
        
        // Clear any existing error states
        const errorGroups = form.querySelectorAll('.error');
        errorGroups.forEach(group => {
            group.classList.remove('error');
            const errorMessage = group.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to submit form
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            if (form.style.display !== 'none') {
                form.dispatchEvent(new Event('submit'));
            }
        }
    });

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
