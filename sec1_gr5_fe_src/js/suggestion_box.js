 // suggestion box
 document.addEventListener("DOMContentLoaded", function () {
    const availableKeywords = [
      'Men',
      'Women',
      'Kid',
      'Sport',
      'Nike',
      'Adidas',
      'Puma',
      'Shoes',
      'Shirt',
      'Shorts',
      'Accessories',
      'Football Jersey',
      'Football shoes',
      'Swimsuit',
      'Basketball Shirt',
      'Basketball Shoes',
      'Sports Accessories',
      'Liverpool',
      'Mancity',
      'Manu',
      'Chelsea'
    ];
  
    const inputBox = document.getElementById("input-box");
    const resultsBox = document.querySelector(".result-box");
    const suggestionBox = document.querySelector(".suggestion-box");
  
    inputBox.addEventListener("keyup", function () {
      let input = inputBox.value;
      let result = [];
  
      if (input.length > 0) {
        result = availableKeywords.filter((keyword) =>
          keyword.toLowerCase().includes(input.toLowerCase())
        );
  
        if (result.length > 0) {
          display(result);
          suggestionBox.style.display = "block";
        } else {
          resultsBox.innerHTML = '';
          suggestionBox.style.display = "none";
        }
      } else {
        resultsBox.innerHTML = '';
        suggestionBox.style.display = "none";
      }
    });
  
    function display(result) {
      const content = result.map((list) => {
        return `<li onclick="selectInput(this)">${list}</li>`;
      });
  
      resultsBox.innerHTML = `<ul>${content.join('')}</ul>`;
    }
  
    window.selectInput = function (list) {
      inputBox.value = list.innerHTML;
      resultsBox.innerHTML = '';
      suggestionBox.style.display = "none";
    };
  });