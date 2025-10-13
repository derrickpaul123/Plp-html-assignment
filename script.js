// ==========================================================
// Part 1 & 2: Interactive Features & Event Handling
// ==========================================================

// --- Feature 1: Light/Dark Mode Toggle ---
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Function to set the theme
function setTheme(isDark) {
    if (isDark) {
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
}

// Check local storage for saved theme preference on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    setTheme(true);
}

// Add a 'click' event listener to the toggle button
themeToggleBtn.addEventListener('click', () => {
    // Toggle the theme based on the current state
    const isDark = body.classList.contains('dark-mode');
    setTheme(!isDark);
});

// --- Feature 2: Collapsible FAQ Section ---
const faqToggle = document.querySelector('.faq-toggle');
const faqContent = document.querySelector('.faq-content');

// Add a 'click' event listener to the FAQ button
faqToggle.addEventListener('click', () => {
    // Check the current display style of the content
    const isHidden = faqContent.style.display === 'none' || faqContent.style.display === '';
    
    // Toggle the display property to show or hide the content
    faqContent.style.display = isHidden ? 'block' : 'none';
});

// --- Feature 3: Counter Button Game ---
let count = 0;
const counterDisplay = document.getElementById('counter-display');
const incrementBtn = document.getElementById('increment-btn');
const resetBtn = document.getElementById('reset-btn');

// 'click' event listener for increment button
incrementBtn.addEventListener('click', () => {
    count++;
    counterDisplay.textContent = count;
});

// 'click' event listener for reset button
resetBtn.addEventListener('click', () => {
    count = 0;
    counterDisplay.textContent = count;
});


// ==========================================================
// Part 3: Form Validation
// ==========================================================

const form = document.getElementById('registration-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const formSuccessMessage = document.getElementById('form-success');

// Helper function to show/hide error messages
function displayError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.visibility = message ? 'visible' : 'hidden';
}

// ---