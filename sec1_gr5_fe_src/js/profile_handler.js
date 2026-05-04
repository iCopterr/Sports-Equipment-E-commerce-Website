document.addEventListener('DOMContentLoaded', () => {

    // Get references to HTML elements
    const usernameDisplay = document.getElementById('usernameDisplay');
    const emailDisplay = document.getElementById('emailDisplay');
    const firstNameInput = document.getElementById('firstNameInput');
    const lastNameInput = document.getElementById('lastNameInput');
    const profileForm = document.getElementById('profile-form'); // Get the form itself
    const messageDiv = document.getElementById('profile-message');

    // Function to display messages 
    function displayProfileMessage(message, type = 'error') {
        if (messageDiv) {
            messageDiv.textContent = message;
            messageDiv.className = type; // 'success' or 'error'
            messageDiv.style.display = 'block';
            setTimeout(() => { messageDiv.style.display = 'none'; }, 5000);
        } else {
            // Fallback if message div isn't found 
            if (type === 'error') {
                alert('Error: ' + message);
            } else {
                alert(message);
            }
        }
    }

    // --- Fetch and display initial profile data ---
    async function fetchProfileData() {
        try {
            const response = await fetch('/api/admin/profile'); // Use the GET endpoint
            if (!response.ok) {
                 // Handle non-2xx responses 
                 const errorResult = await response.json().catch(() => ({ message: `HTTP error ${response.status}` }));
                 throw new Error(errorResult.message || `HTTP error ${response.status}`);
            }
            const result = await response.json();

            if (result.success && result.profile) {
                const profile = result.profile;
                // Display non-editable info
                if (usernameDisplay) usernameDisplay.textContent = profile.username || 'N/A';
                if (emailDisplay) emailDisplay.textContent = profile.email || 'N/A';

                // Populate editable fields
                if (firstNameInput) firstNameInput.value = profile.firstName || '';
                if (lastNameInput) lastNameInput.value = profile.lastName || '';
            } else {
                 throw new Error(result.message || 'Failed to load profile data.');
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
            displayProfileMessage('Could not load profile data: ' + error.message, 'error');
            // Clear placeholder text on error
            if (usernameDisplay) usernameDisplay.textContent = 'Error';
            if (emailDisplay) emailDisplay.textContent = 'Error';
        }
    }

    // --- Handle profile update form submission ---
    if (profileForm && firstNameInput && lastNameInput) {
        profileForm.addEventListener('submit', async (event) => {
            event.preventDefault(); // Prevent default HTML form submission

            const newFirstName = firstNameInput.value.trim();
            const newLastName = lastNameInput.value.trim();

            if (!newFirstName || !newLastName) {
                displayProfileMessage('First name and last name cannot be empty.', 'error');
                return;
            }

            try {
                const response = await fetch('/api/admin/profile', {
                    method: 'PUT', // Use the PUT endpoint
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        firstName: newFirstName,
                        lastName: newLastName
                    }),
                });

                 const result = await response.json(); // Read response body regardless of status

                 if (!response.ok) {
                      throw new Error(result.message || `HTTP error ${response.status}`);
                 }

                if (result.success) {
                    displayProfileMessage(result.message || 'Profile updated successfully!', 'success');
                } else {
                     // Use message from server's JSON response if available
                     throw new Error(result.message || 'Failed to update profile.');
                }
            } catch (error) {
                console.error('Error updating profile:', error);
                displayProfileMessage('Could not update profile: ' + error.message, 'error');
            }
        });
    } else {
        console.error("Profile form or input fields not found.");
    }

    // --- Initial data load when page is ready ---
    fetchProfileData();

});