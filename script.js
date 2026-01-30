// Smart User Registration Portal - script.js
// Author: Your Name
// Description: Handles dynamic dropdowns, validation, password strength, and UI feedback

// --- Country, State, City Data (Sample, can be expanded) ---
const countryStateCity = {
    "United States": {
        code: "+1",
        states: {
            "California": ["Los Angeles", "San Francisco", "San Diego"],
            "Texas": ["Houston", "Dallas", "Austin"],
            "New York": ["New York City", "Buffalo", "Rochester"]
        }
    },
    "India": {
        code: "+91",
        states: {
            "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
            "Karnataka": ["Bangalore", "Mysore", "Mangalore"],
            "Delhi": ["New Delhi", "Dwarka", "Rohini"]
        }
    },
    "United Kingdom": {
        code: "+44",
        states: {
            "England": ["London", "Manchester", "Liverpool"],
            "Scotland": ["Edinburgh", "Glasgow", "Aberdeen"],
            "Wales": ["Cardiff", "Swansea", "Newport"]
        }
    }
};

const disposableDomains = [
    "tempmail.com", "10minutemail.com", "mailinator.com", "guerrillamail.com", "yopmail.com"
];

// --- DOM Elements ---
const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const errorSummary = document.getElementById('errorSummary');
const successPopup = document.getElementById('successPopup');
const closePopup = document.getElementById('closePopup');

// --- Populate Country Dropdown and Country Code ---
const countrySelect = document.getElementById('country');
const stateSelect = document.getElementById('state');
const citySelect = document.getElementById('city');
const countryCodeSelect = document.getElementById('countryCode');

function populateCountries() {
    countrySelect.innerHTML = '<option value="">Select Country</option>';
    countryCodeSelect.innerHTML = '';
    Object.keys(countryStateCity).forEach(country => {
        countrySelect.innerHTML += `<option value="${country}">${country}</option>`;
        countryCodeSelect.innerHTML += `<option value="${countryStateCity[country].code}">${countryStateCity[country].code}</option>`;
    });
}

function populateStates() {
    const country = countrySelect.value;
    stateSelect.innerHTML = '<option value="">Select State</option>';
    citySelect.innerHTML = '<option value="">Select City</option>';
    if (country && countryStateCity[country]) {
        Object.keys(countryStateCity[country].states).forEach(state => {
            stateSelect.innerHTML += `<option value="${state}">${state}</option>`;
        });
        // Set country code
        countryCodeSelect.value = countryStateCity[country].code;
    }
}

function populateCities() {
    const country = countrySelect.value;
    const state = stateSelect.value;
    citySelect.innerHTML = '<option value="">Select City</option>';
    if (country && state && countryStateCity[country] && countryStateCity[country].states[state]) {
        countryStateCity[country].states[state].forEach(city => {
            citySelect.innerHTML += `<option value="${city}">${city}</option>`;
        });
    }
}

countrySelect.addEventListener('change', populateStates);
stateSelect.addEventListener('change', populateCities);

// --- Gender Checkbox Logic (Only one can be checked) ---
const genderCheckboxes = document.querySelectorAll('input[name="gender"]');
genderCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            genderCheckboxes.forEach(cb => { if (cb !== this) cb.checked = false; });
        }
        validateField(checkbox.closest('.form-group'));
        checkFormValidity();
    });
});

// --- Validation Functions ---
function showError(input, message) {
    input.classList.add('invalid');
    const errorSpan = input.parentElement.querySelector('.error-message');
    if (errorSpan) errorSpan.textContent = message;
}

function clearError(input) {
    input.classList.remove('invalid');
    const errorSpan = input.parentElement.querySelector('.error-message');
    if (errorSpan) errorSpan.textContent = '';
}

function validateField(group) {
    const input = group.querySelector('input, select');
    let valid = true;
    let message = '';
    if (!input) return true;
    if (input.type === 'checkbox' && input.name === 'gender') {
        // Gender: at least one checked
        const checked = Array.from(genderCheckboxes).some(cb => cb.checked);
        if (!checked) {
            valid = false;
            message = 'Please select your gender.';
        }
    } else if (input.type === 'checkbox' && input.name === 'terms') {
        if (!input.checked) {
            valid = false;
            message = 'You must agree to the terms.';
        }
    } else if (input.type === 'email') {
        if (!input.value.trim()) {
            valid = false;
            message = 'Email is required.';
        } else if (!/^\S+@\S+\.\S+$/.test(input.value)) {
            valid = false;
            message = 'Enter a valid email.';
        } else if (disposableDomains.some(domain => input.value.endsWith('@' + domain))) {
            valid = false;
            message = 'Disposable email addresses are not allowed.';
        }
    } else if (input.type === 'tel') {
        const country = countrySelect.value;
        const code = countryCodeSelect.value;
        if (!input.value.trim()) {
            valid = false;
            message = 'Phone number is required.';
        } else if (!/^\d{7,15}$/.test(input.value.replace(/\D/g, ''))) {
            valid = false;
            message = 'Enter a valid phone number.';
        }
    } else if (input.type === 'password') {
        if (!input.value.trim()) {
            valid = false;
            message = 'Password is required.';
        } else if (input.id === 'confirmPassword') {
            const password = document.getElementById('password').value;
            if (input.value !== password) {
                valid = false;
                message = 'Passwords do not match.';
            }
        }
    } else if (input.type === 'number') {
        if (!input.value.trim()) {
            valid = false;
            message = 'Age is required.';
        } else if (parseInt(input.value) < 1 || parseInt(input.value) > 120) {
            valid = false;
            message = 'Enter a valid age.';
        }
    } else if (input.tagName === 'SELECT') {
        if (!input.value) {
            valid = false;
            message = 'This field is required.';
        }
    } else {
        if (!input.value.trim()) {
            valid = false;
            message = 'This field is required.';
        }
    }
    if (!valid) {
        showError(input, message);
    } else {
        clearError(input);
    }
    return valid;
}

// --- Validate All Fields ---
function validateAllFields() {
    let valid = true;
    errorSummary.style.display = 'none';
    errorSummary.textContent = '';
    const groups = form.querySelectorAll('.form-group');
    let summary = [];
    groups.forEach(group => {
        if (!validateField(group)) {
            valid = false;
            const label = group.querySelector('label');
            const error = group.querySelector('.error-message').textContent;
            if (error) summary.push(`${label ? label.textContent : ''}: ${error}`);
        }
    });
    if (!valid) {
        errorSummary.style.display = 'block';
        errorSummary.innerHTML = '<strong>Please fix the following errors:</strong><ul>' + summary.map(e => `<li>${e}</li>`).join('') + '</ul>';
    }
    return valid;
}

// --- Enable/Disable Submit Button ---
function checkFormValidity() {
    const groups = form.querySelectorAll('.form-group');
    let allValid = true;
    groups.forEach(group => {
        if (!validateField(group)) allValid = false;
    });
    submitBtn.disabled = !allValid;
}

form.addEventListener('input', function(e) {
    const group = e.target.closest('.form-group');
    if (group) {
        validateField(group);
        checkFormValidity();
    }
    if (e.target.id === 'password') {
        updatePasswordStrength(e.target.value);
    }
});

form.addEventListener('change', function(e) {
    const group = e.target.closest('.form-group');
    if (group) {
        validateField(group);
        checkFormValidity();
    }
});

// --- Password Strength Meter ---
const passwordStrength = document.getElementById('passwordStrength');
const strengthBar = passwordStrength.querySelector('.strength-bar');
const strengthText = passwordStrength.querySelector('.strength-text');

function updatePasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    let strength = 'Weak';
    let color = '#ff4d4f';
    let width = '33%';
    if (score === 2) {
        strength = 'Medium';
        color = '#fbbf24';
        width = '66%';
    } else if (score >= 3) {
        strength = 'Strong';
        color = '#22c55e';
        width = '100%';
    }
    strengthBar.style.background = color;
    strengthBar.style.width = width;
    strengthText.textContent = strength;
    strengthText.style.color = color;
}

// --- Form Submission ---

form.addEventListener('submit', async function(e) {
    e.preventDefault();
    if (!validateAllFields()) return;
    submitBtn.disabled = true;
    // Gather form data
    const data = {
        firstName: form.firstName.value,
        lastName: form.lastName.value,
        email: form.email.value,
        phone: form.phone.value,
        countryCode: form.countryCode.value,
        age: form.age.value,
        gender: Array.from(genderCheckboxes).find(cb => cb.checked)?.value || '',
        address: form.address.value,
        country: form.country.value,
        state: form.state.value,
        city: form.city.value,
        password: form.password.value
    };
    try {
        const res = await fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        if (result.success) {
            successPopup.style.display = 'flex';
            form.reset();
            updatePasswordStrength('');
            setTimeout(() => {
                successPopup.classList.add('show');
            }, 100);
        } else {
            errorSummary.style.display = 'block';
            errorSummary.textContent = result.message || 'Registration failed. Please try again.';
        }
    } catch (err) {
        errorSummary.style.display = 'block';
        errorSummary.textContent = 'Network error. Please try again.';
    }
    submitBtn.disabled = false;
});

closePopup.addEventListener('click', function() {
    successPopup.style.display = 'none';
    errorSummary.style.display = 'none';
});

// --- Initialize ---
populateCountries();
countrySelect.addEventListener('change', checkFormValidity);
stateSelect.addEventListener('change', checkFormValidity);
citySelect.addEventListener('change', checkFormValidity);
updatePasswordStrength('');

// --- Responsive, modern, glassmorphism/minimal UI ---
// ... All logic above is beginner-friendly and well-commented.
