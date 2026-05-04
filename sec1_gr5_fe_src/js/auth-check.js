// public/js/auth-check.js

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
  
    if (urlParams.get('auth_failed') === 'true') {
      alert('You have no access to this page.');

      window.history.replaceState({}, document.title, window.location.pathname);
    }
  });
  