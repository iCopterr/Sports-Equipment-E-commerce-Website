
            document.addEventListener('DOMContentLoaded', () => {
                const loginButton = document.getElementById('loginbutton');
                const usernameInput = document.getElementById('username_admin');
                const passwordInput = document.getElementById('password_admin');
        
                if (loginButton && usernameInput && passwordInput) {
                    loginButton.addEventListener('click', async () => {
                        const username = usernameInput.value;
                        const password = passwordInput.value;
        
                        if (!username || !password) {
                            alert('Please enter both username and password.');
                            return;
                        }
        
                        try {
                            const response = await fetch('/admin/login', {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json',
                                },
                                body: JSON.stringify({ username, password }),
                            });
        
                            const result = await response.json();
        
                            if (result.success) {
                                alert('Login successful! Redirecting...');
                                window.location.href = '/index.html';
                            } else {
                                alert(`Login failed: ${result.message || 'Invalid credentials.'}`);
                            }
                        } catch (error) {
                            console.error('Login error:', error);
                            alert('An error occurred during login. Please try again.');
                        }
                    });
        
                    passwordInput.addEventListener('keypress', (event) => {
                        if (event.key === 'Enter' || event.keyCode === 13) {
                            event.preventDefault();
                            loginButton.click();
                        }
                    });
        
                } else {
                     console.error("Login button or input fields not found in loginadmin.html");
                }
            });