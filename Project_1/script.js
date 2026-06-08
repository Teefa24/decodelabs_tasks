// script.js
document.addEventListener('DOMContentLoaded', () => {
    const primaryButton = document.querySelector('.btn-primary');

    if (primaryButton) {
        primaryButton.addEventListener('click', function() {
            // Basic state management: toggling text to show interactivity
            const originalText = this.innerText;
            
            if (originalText === 'Build the Future') {
                this.innerText = 'Future Built ✓';
                this.style.backgroundColor = 'var(--clr-mocha-mousse)'; 
                this.style.color = '#fff';
            } else {
                this.innerText = 'Build the Future';
                this.style.backgroundColor = 'var(--clr-ethereal-blue)';
                this.style.color = '#333';
            }
        });
    }
});