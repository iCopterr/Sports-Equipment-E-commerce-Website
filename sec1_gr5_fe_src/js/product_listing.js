const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('category');
const type = urlParams.get('type');
const productContainer = document.getElementById('product-listing-container');
const pageTitle = document.getElementById('page-title');
const prevPageButton = document.getElementById('prev-page');
const nextPageButton = document.getElementById('next-page');
const productsPerPage = 9;
let currentPage = 0;
let allProducts = [];

fetchAndDisplayProducts();

function fetchAndDisplayProducts() {
    let fetchUrl = '/products';
    if (category) {
        fetchUrl += `?category=${category}`;
        if (type) {
            fetchUrl += `&type=${type}`;
        }
    } else if (type) {
        fetchUrl += `?type=${type}`;
    }

    fetch(fetchUrl)
        .then(response => response.json())
        .then(products => {
            allProducts = products;
            displayProducts();
            updatePageTitle();
            updatePaginationButtons();
        })
        .catch(error => console.error('Error:', error));
}
function displayProducts() {
    productContainer.innerHTML = '';
    const start = currentPage * productsPerPage;
    const end = start + productsPerPage;
    const currentProducts = allProducts.slice(start, end);

    let currentRow;
    currentProducts.forEach((product, index) => {
        if (index % 3 === 0) {
            currentRow = document.createElement('div');
            currentRow.classList.add('product-row');
            productContainer.appendChild(currentRow);
        }

        const productDiv = document.createElement('div');
        productDiv.classList.add('product-grid-item');
        productDiv.innerHTML = `
            <a href="/shoedetail/${product.id}">
                <img src="${product.image1_url}" alt="${product.name}">
                <h2>${product.name}</h2>
                <p>Price: $${product.price}</p>
            </a>
        `;
        currentRow.appendChild(productDiv);
    });
}

function updatePageTitle() {
    let categoryDisplay = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';
    let typeDisplay = type ? type.charAt(0).toUpperCase() + type.slice(1) : '';

    if (categoryDisplay && typeDisplay) {
        pageTitle.textContent = `${categoryDisplay} - ${typeDisplay}`;
    } else if (categoryDisplay) {
        pageTitle.textContent = categoryDisplay;
    } else if (typeDisplay) {
        pageTitle.textContent = typeDisplay;
    } else {
        pageTitle.textContent = 'All Products'; // Default title
    }
}

function updatePaginationButtons() {
    prevPageButton.disabled = currentPage === 0;
    nextPageButton.disabled = (currentPage + 1) * productsPerPage >= allProducts.length;
}

prevPageButton.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        displayProducts();
        updatePaginationButtons();
    }
});

nextPageButton.addEventListener('click', () => {
    if ((currentPage + 1) * productsPerPage < allProducts.length) {
        currentPage++;
        displayProducts();
        updatePaginationButtons();
    }
});