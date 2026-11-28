function connect() {
    var searchTerm = document.getElementById("searchBox").value;

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
        .then(res => res.json())
        .then(data => display(data));
}

function display(data) {
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = " ";

    for (var i = 1; i <= data.meals.length; i++) {
        // Stop after showing 5 meals
        if (i > 5) {
            break;
        }

        var newDiv = document.createElement("div");
        newDiv.classList.add("innerStyle");
        newDiv.innerHTML = `Meal Title: <b> ${data.meals[i - 1].strMeal} </b> 
                            <br> <img src="${data.meals[i - 1].strMealThumb}"><br>`;
        oldContent.appendChild(newDiv);
    }
}