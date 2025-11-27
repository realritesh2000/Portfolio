   // Get the mobile menu button and the menu itself.
        const menuButton = document.getElementById('menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        
        // Add a click listener to the button.
        menuButton.addEventListener('click', () => {
            // Check if the menu is visible.
            if (mobileMenu.style.display === 'block') {
                mobileMenu.style.display = 'none'; // Hide the menu.
            } else {
                mobileMenu.style.display = 'block'; // Show the menu.
            }
        });