document.addEventListener('DOMContentLoaded', () => {
    // =========================================
    // PROJECT 1: Interactive Button Logic
    // =========================================
    const primaryButton = document.querySelector('.btn-primary');
    if (primaryButton) {
        primaryButton.addEventListener('click', function() {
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

    // =========================================
    // PROJECT 4: Frontend & Backend Integration
    // =========================================
    fetchAndDisplayUsers();
});

// The Asynchronous Fetch Logic
async function fetchAndDisplayUsers() {
    // 1. Target the DOM
    const mainContent = document.querySelector('.main-content');
    
    // Create a container for our incoming data
    const userSection = document.createElement('article');
    userSection.className = 'content-unit';
    userSection.innerHTML = '<h2>Vault Records</h2><p>Establishing connection to the nervous system...</p>';
    mainContent.appendChild(userSection);

    // 2. Defensive Programming: try/catch block
    try {
        // Await pauses the thread until the server responds
        const response = await fetch('http://localhost:3000/users');
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // response.json() translates raw text to a JS Object
        const jsonResponse = await response.json();
        const users = jsonResponse.data;
        
        // 3. Clear the loading text
        userSection.innerHTML = '<h2>Vault Records</h2>';
        
        if (users.length === 0) {
            userSection.innerHTML += '<p>The digital vault is currently empty.</p>';
            return;
        }

        // 4. DOM Manipulation: Build the UI dynamically
        const userList = document.createElement('ul');
        userList.style.listStyle = 'none';
        userList.style.padding = '0';

        users.forEach(user => {
            const listItem = document.createElement('li');
            listItem.style.background = 'var(--clr-moonlit-grey)';
            listItem.style.margin = '10px 0';
            listItem.style.padding = '15px';
            listItem.style.borderRadius = '4px';
            listItem.style.borderLeft = '4px solid var(--clr-ethereal-blue)';
            
            listItem.innerHTML = `
                <strong>${user.username}</strong> 
                <span style="color: var(--clr-mocha-mousse); font-size: 0.9em;">(Clearance: ${user.profile.role})</span>
            `;
            userList.appendChild(listItem);
        });

        userSection.appendChild(userList);

    } catch (error) {
        // Error Containment: Fail gracefully on the UI
        console.error('Fetch error:', error);
        userSection.innerHTML = `
            <h2>Vault Records</h2>
            <p style="color: red; font-weight: bold;">Connection Failed. Ensure the API Gateway (server.js) is running.</p>
        `;
    }
}