// public/js/account_icon_handler.js

document.addEventListener('DOMContentLoaded', () => {
    const accountIcon = document.getElementById('account');

    if (accountIcon) {
        accountIcon.addEventListener('click', async () => {
            try {
                // Fetch the login status from the server API
                const response = await fetch('/api/auth/status');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const authStatus = await response.json();

                // Redirect based on login status
                if (authStatus.isLoggedIn) {
                    // Logged in: Go to profile page (as requested)
                    window.location.href = '/profile.html'; // You will create this page later
                } else {
                    // Not logged in: Go to the admin login page
                    window.location.href = '/loginadmin.html';
                }

            } catch (error) {
                console.error('Error checking authentication status:', error);
                // Fallback: If there's an error checking status, maybe default to login page?
                alert('Could not determine login status. Redirecting to login page.');
                window.location.href = '/loginadmin.html';
            }
        });
    } else {
    }
});