/* ==========================================================================
   North Star Bakery - JavaScript Functionality (script.js)
   Designed for Touchstone 4: Interactivity and Client-Side Data
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Determine which page is currently loaded
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);

    // Initialize shared features
    initGlobalPreferences();

    // Route interactive features based on page ID
    if (page === 'products.html' || page === 'products' || page === '') {
        initProductFavorites();
    }
    
    if (page === 'contact.html' || page === 'contact') {
        initContactValidation();
    }
});

/* ==========================================================================
   1. Shared / Browser Storage Feature (Global User Profile Prefill)
   ========================================================================== */
function initGlobalPreferences() {
    // Prefill name and email globally if saved in localStorage
    const savedName = localStorage.getItem('user_name');
    const savedEmail = localStorage.getItem('user_email');
    
    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email-address');

    if (nameInput && savedName) {
        nameInput.value = savedName;
    }
    if (emailInput && savedEmail) {
        emailInput.value = savedEmail;
    }
}

/* ==========================================================================
   2. Interactive Feature: Product Wishlist/Favorites Tracker (products.html)
   ========================================================================== */
// Data structure: Array of objects representing bakery products
const BAKERY_PRODUCTS = [
    { id: 'sourdough', name: 'Signature Sourdough Loaf', price: 7.00 },
    { id: 'baguette', name: 'Classic French Baguette', price: 4.50 },
    { id: 'croissant', name: 'Classic Butter Croissant', price: 3.75 },
    { id: 'danish', name: 'Seasonal Fruit Danish', price: 4.75 }
];

function initProductFavorites() {
    // Fetch or initialize wishlist from localStorage
    let favorites = JSON.parse(localStorage.getItem('bakery_favorites')) || [];

    // Render interactive favorite buttons next to menu items
    BAKERY_PRODUCTS.forEach(product => {
        const itemContainer = document.getElementById(`product-${product.id}`);
        if (itemContainer) {
            // Create "Favorite" Button
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'fav-btn';
            btn.style.marginLeft = '15px';
            btn.style.padding = '5px 10px';
            btn.style.cursor = 'pointer';
            btn.style.borderRadius = '4px';
            
            // Set initial state
            updateButtonState(btn, favorites.includes(product.id));

            // Handle button interaction
            btn.addEventListener('click', () => {
                toggleFavorite(product.id);
            });

            itemContainer.appendChild(btn);
        }
    });

    renderFavoritesList();
}

function toggleFavorite(productId) {
    let favorites = JSON.parse(localStorage.getItem('bakery_favorites')) || [];
    
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId); // Remove
    } else {
        favorites.push(productId); // Add
    }

    localStorage.setItem('bakery_favorites', JSON.stringify(favorites));
    
    // Update all button states
    BAKERY_PRODUCTS.forEach(product => {
        const itemContainer = document.getElementById(`product-${product.id}`);
        if (itemContainer) {
            const btn = itemContainer.querySelector('.fav-btn');
            if (btn) {
                updateButtonState(btn, favorites.includes(product.id));
            }
        }
    });

    renderFavoritesList();
}

function updateButtonState(button, isFav) {
    if (isFav) {
        button.textContent = '❤️ Favorited';
        button.style.backgroundColor = '#D88C5A'; // Active color matching theme (Peach)
        button.style.color = '#ffffff';
        button.style.border = '1px solid #D88C5A';
    } else {
        button.textContent = '♡ Add to Favorites';
        button.style.backgroundColor = '#FFF8F0'; // Cream background
        button.style.color = '#6B3E26'; // Brown text
        button.style.border = '1px solid #6B3E26';
    }
}

function renderFavoritesList() {
    const listContainer = document.getElementById('favorites-summary');
    if (!listContainer) return;

    let favorites = JSON.parse(localStorage.getItem('bakery_favorites')) || [];
    listContainer.innerHTML = ''; // Reset container

    if (favorites.length === 0) {
        listContainer.innerHTML = '<p style="font-style: italic;">No favorites added yet. Click the hearts on our menu to build your wishlist!</p>';
        return;
    }

    const ul = document.createElement('ul');
    favorites.forEach(favId => {
        const product = BAKERY_PRODUCTS.find(p => p.id === favId);
        if (product) {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${product.name}</strong> - $${product.price.toFixed(2)}`;
            ul.appendChild(li);
        }
    });
    listContainer.appendChild(ul);
}

/* ==========================================================================
   3. Form Validation with Live Inline Feedback (contact.html)
   ========================================================================== */
function initContactValidation() {
    const form = document.querySelector('form');
    if (!form) return;

    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email-address');

    // Remove built-in HTML5 browser bubble overrides to handle custom visual errors
    form.setAttribute('novalidate', true);

    form.addEventListener('submit', (e) => {
        let isValid = true;

        // Clear existing custom errors
        clearErrors();

        // Check 1: Name Required & Minimum Length Check
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Name is required to process your pre-order request.');
            isValid = false;
        } else if (nameInput.value.trim().length < 3) {
            showError(nameInput, 'Please provide your full name (minimum 3 characters).');
            isValid = false;
        }

        // Check 2: Email Format Validation
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailValue) {
            showError(emailInput, 'Email address is required.');
            isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailInput, 'Please provide a valid email format (e.g. name@example.com).');
            isValid = false;
        }

        // Action on Successful Validation
        if (isValid) {
            // Save user profile details to localStorage for convenience on next visit
            localStorage.setItem('user_name', nameInput.value.trim());
            localStorage.setItem('user_email', emailValue);
            alert('Your pre-order inquiry was validated successfully! Thank you for ordering from North Star Bakery.');
        } else {
            e.preventDefault(); // Stop submission on invalid inputs
        }
    });
}

function showError(inputElement, errorMessage) {
    inputElement.style.borderColor = '#D88C5A'; // Highlight field in theme highlight color (Peach)
    inputElement.style.backgroundColor = '#FFF0EE'; // Soft light red highlight
    
    // Create custom error message element
    const errorSpan = document.createElement('span');
    errorSpan.className = 'custom-error-msg';
    errorSpan.style.color = '#B22222'; // Firebrick Red for clear accessibility
    errorSpan.style.fontSize = '0.9rem';
    errorSpan.style.fontWeight = 'bold';
    errorSpan.style.display = 'block';
    errorSpan.style.marginTop = '4px';
    errorSpan.textContent = errorMessage;

    inputElement.parentNode.appendChild(errorSpan);
}

function clearErrors() {
    const errors = document.querySelectorAll('.custom-error-msg');
    errors.forEach(err => err.remove());

    const fields = document.querySelectorAll('input, select, textarea');
    fields.forEach(field => {
        field.style.borderColor = '#ccc';
        field.style.backgroundColor = '';
    });
}
