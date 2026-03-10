// Function to update cart display
function updateUI() {
    const count = localStorage.getItem('cartCount') || 0;
    const display = document.getElementById('cart-count');
    if (display) display.innerText = count;
}

// Event Delegation for "Add to Cart" buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('buy-btn')) {
        const name = e.target.getAttribute('data-name');
        
        // Logic to increment count
        let currentCount = parseInt(localStorage.getItem('cartCount')) || 0;
        currentCount++;
        
        // Save to browser memory
        localStorage.setItem('cartCount', currentCount);
        
        // Update the page
        updateUI();
        alert(`${name} added to cart!`);
    }
});

// Run on page load
updateUI();