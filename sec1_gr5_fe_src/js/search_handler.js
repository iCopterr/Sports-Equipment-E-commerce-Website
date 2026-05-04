// search_handler.js

document.addEventListener('DOMContentLoaded', function() {


    const searchInput = document.getElementById('input-box');
    const searchButton = document.querySelector('.searchbutton'); 

    // Function to perform the search redirection
    function performSearch() {
        // Check if the search input element was found
        if (!searchInput) {
            console.error("Search input element with id 'input-box' not found on this page.");
            return; 
        }

        const searchTerm = searchInput.value.trim(); // Get the trimmed value

        window.location.href = `/search_result.html?searchTerm=${encodeURIComponent(searchTerm)}`;
    }

    // Attach event listener to the search button, if found
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    } else {
        // Log a warning if the button isn't found on the page, as it might be intentional on some pages
        console.warn("Search button with class 'searchbutton' not found on this page.");
    }

    // Attach event listener for pressing Enter in the search input, if found
    if (searchInput) {
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter' || event.keyCode === 13) {
                event.preventDefault(); // Prevent default form submission if it's inside a form
                performSearch();        // Perform the search
            }
        });
    } else {
        // Log an error if the input box isn't found, as it's essential for this script
        console.error("Search input element with id 'input-box' not found on this page. Search functionality disabled.");
    }

}); 
