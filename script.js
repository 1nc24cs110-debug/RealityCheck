// DOM Elements
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const mobileToSignUp = document.getElementById('mobileToSignUp');
const mobileToSignIn = document.getElementById('mobileToSignIn');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const toast = document.getElementById('toast');

// Switch to Sign Up View
function showSignUp() {
    container.classList.add("active");
    window.location.hash = 'signup';
}

// Switch to Sign In View
function showSignIn() {
    container.classList.remove("active");
    window.location.hash = 'signin';
}

// Desktop Slide Toggle Listeners
if (registerBtn) {
    registerBtn.addEventListener('click', showSignUp);
}

if (loginBtn) {
    loginBtn.addEventListener('click', showSignIn);
}

// Mobile Switcher Links
if (mobileToSignUp) {
    mobileToSignUp.addEventListener('click', showSignUp);
}

if (mobileToSignIn) {
    mobileToSignIn.addEventListener('click', showSignIn);
}

// Password Visibility Toggle (Show / Hide Password)
const passwordToggles = document.querySelectorAll('.toggle-password');
passwordToggles.forEach(icon => {
    icon.addEventListener('click', function () {
        const targetId = this.getAttribute('data-target');
        const passwordInput = document.getElementById(targetId);
        if (!passwordInput) return;

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.classList.remove('bx-hide');
            this.classList.add('bx-show');
        } else {
            passwordInput.type = 'password';
            this.classList.remove('bx-show');
            this.classList.add('bx-hide');
        }
    });
});

// Toast Notification Helper
let toastTimeout;
function showToast(message, type = 'success') {
    if (!toast) return;

    clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    toastTimeout = setTimeout(() => {
        toast.className = 'toast';
    }, 3500);
}

// Sign In Form Submission
if (signInForm) {
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('signInEmail').value.trim();
        const password = document.getElementById('signInPassword').value;

        if (!email || !password) {
            showToast('Please fill in all fields.', 'error');
            return;
        }

        // Demo feedback simulation
        showToast(`Welcome back! Signed in as ${email}`, 'success');
        console.log('Signed In successfully with:', { email });
    });
}

// Sign Up Form Submission
if (signUpForm) {
    signUpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signUpName').value.trim();
        const email = document.getElementById('signUpEmail').value.trim();
        const password = document.getElementById('signUpPassword').value;

        if (!name || !email || !password) {
            showToast('Please fill in all fields.', 'error');
            return;
        }

        if (password.length < 6) {
            showToast('Password must be at least 6 characters long.', 'error');
            return;
        }

        // Demo feedback simulation
        showToast(`Account created successfully for ${name}!`, 'success');
        console.log('Account created for:', { name, email });
        
        // Optionally switch back to sign-in view after brief delay
        setTimeout(() => {
            showSignIn();
        }, 1200);
    });
}

// Forgot Password Prompt
if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('signInEmail').value.trim();
        if (emailInput) {
            showToast(`Password reset link sent to ${emailInput}`, 'success');
        } else {
            showToast('Please enter your email above to receive a reset link.', 'error');
        }
    });
}

// Check URL Hash on initial page load (e.g. #signup or #signin)
window.addEventListener('DOMContentLoaded', () => {
    if (window.location.hash === '#signup' || window.location.hash === '#register') {
        container.classList.add("active");
    } else {
        container.classList.remove("active");
    }
});

