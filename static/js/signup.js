// DOM Elements
const signupForm = document.getElementById('signupForm');
const roleTabs = document.querySelectorAll('.role-tab');
const passwordToggle = document.querySelectorAll('.password-toggle');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const studentIdGroup = document.getElementById('studentIdGroup');
const departmentGroup = document.getElementById('departmentGroup');

// Current selected role
let currentRole = 'student';

// Role Selection
roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        roleTabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        tab.classList.add('active');
        
        // Update current role
        currentRole = tab.dataset.role;
        
        // Update form fields based on role
        updateFormFields();
    });
});

// Update form fields based on selected role
function updateFormFields() {
    const formHeader = document.querySelector('.form-header h2');
    const roleText = currentRole.charAt(0).toUpperCase() + currentRole.slice(1);
    
    formHeader.textContent = `Sign Up as ${roleText}`;
    
    // Show/hide role-specific fields
    if (currentRole === 'student') {
        studentIdGroup.style.display = 'block';
        departmentGroup.style.display = 'none';
        document.getElementById('studentId').setAttribute('required', 'true');
        document.getElementById('department').removeAttribute('required');
    } else if (currentRole === 'faculty') {
        studentIdGroup.style.display = 'none';
        departmentGroup.style.display = 'block';
        document.getElementById('studentId').removeAttribute('required');
        document.getElementById('department').setAttribute('required', 'true');
    } else {
        // Admin
        studentIdGroup.style.display = 'none';
        departmentGroup.style.display = 'none';
        document.getElementById('studentId').removeAttribute('required');
        document.getElementById('department').removeAttribute('required');
    }
}

// Password visibility toggle
passwordToggle.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        const input = e.target.closest('.input-group').querySelector('input[type="password"], input[type="text"]');
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        
        // Update icon
        toggle.innerHTML = type === 'password' ? 
            '<i class="fas fa-eye"></i>' : 
            '<i class="fas fa-eye-slash"></i>';
    });
});

// Password strength indicator
passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    let strength = 0;
    let text = 'Password strength';
    
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    strengthBar.className = 'strength-bar';
    
    if (password.length > 0) {
        if (strength <= 1) {
            strengthBar.classList.add('weak');
            text = 'Weak password';
        } else if (strength <= 3) {
            strengthBar.classList.add('medium');
            text = 'Medium password';
        } else {
            strengthBar.classList.add('strong');
            text = 'Strong password';
        }
    }
    
    strengthText.textContent = text;
});

// Confirm password validation
confirmPasswordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (confirmPassword && password !== confirmPassword) {
        confirmPasswordInput.style.borderColor = '#dc3545';
    } else {
        confirmPasswordInput.style.borderColor = '';
    }
});

// Form submission
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        institution: document.getElementById('institution').value,
        role: currentRole,
        studentId: document.getElementById('studentId').value,
        department: document.getElementById('department').value,
        password: passwordInput.value,
        agreeTerms: document.getElementById('agreeTerms').checked,
        newsletter: document.getElementById('newsletter').checked
    };
    
    // Validation
    if (!validateForm(formData)) {
        return;
    }
    
    // Show loading state
    const submitBtn = signupForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Simulate successful registration
        showMessage(`Account created successfully! Welcome to GradPortal as a ${currentRole}.`, 'success');
        
        // Redirect to login page after success
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 3000);
    }, 2000);
});

// Form validation
function validateForm(data) {
    // Check required fields
    if (!data.firstName || !data.lastName || !data.email || !data.institution || !data.password) {
        showMessage('Please fill in all required fields', 'error');
        return false;
    }
    
    // Email validation
    if (!isValidEmail(data.email)) {
        showMessage('Please enter a valid email address', 'error');
        return false;
    }
    
    // Password validation
    if (data.password.length < 8) {
        showMessage('Password must be at least 8 characters long', 'error');
        return false;
    }
    
    // Confirm password
    if (data.password !== confirmPasswordInput.value) {
        showMessage('Passwords do not match', 'error');
        return false;
    }
    
    // Terms agreement
    if (!data.agreeTerms) {
        showMessage('You must agree to the Terms of Service', 'error');
        return false;
    }
    
    // Role-specific validation
    if (data.role === 'student' && !data.studentId) {
        showMessage('Student ID is required for student accounts', 'error');
        return false;
    }
    
    if (data.role === 'faculty' && !data.department) {
        showMessage('Department is required for faculty accounts', 'error');
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show message function
function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--accent-green)' : '#dc3545'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: var(--shadow);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(messageEl);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageEl.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => messageEl.remove(), 300);
    }, 5000);
}

// Social signup handlers
document.querySelector('.btn-google').addEventListener('click', () => {
    showMessage('Google authentication would open here', 'info');
});

document.querySelector('.btn-microsoft').addEventListener('click', () => {
    showMessage('Microsoft authentication would open here', 'info');
});

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize form fields
updateFormFields();