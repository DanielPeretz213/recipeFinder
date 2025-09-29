const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", async (event)=>{
    event.preventDefault();
    const mealToSerch = document.getElementById("searchInput").value;
    
    if(!mealToSerch){
        console.log("no name entered to search");
        alert("no name entered to search")
    }

    console.log("Start fetching...")
    document.getElementById("container").innerHTML = "<h3>loading..</h3>";
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${mealToSerch}`);
    if(!response.ok){
        throw new Error("problem in server")
    }

    console.log("fetch completed...")
    const data = await response.json();

    if(data.meals === null){
        console.log("No result found");
        alert("No result found");
        return null;
    }

    console.log(JSON.stringify(data))
    drowCards(data.meals);
});


const fetchInformaition = async (mealId) =>{
    try{
        console.log("start fetching..");
        document.getElementById("container").innerHTML = "<h3>loading..</h3>";
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
        console.log("fetch completed");

        if(!response.ok){
            throw new Error("problem in server");
        }

        const data = await response.json();

        if(!data.meals){
            console.log("No result found");
            alert("No result found");
            return null;
        }

        drowMealById(data.meals[0])
    } catch(err) {
        console.error("error fetching meal information", err)
        alert("error fetching meal information")
    }
}


const drowMealById = (meal) =>{
    const getGroceryList = groceryList(meal);
    let container = document.getElementById("container");
    container.innerHTML = "";
    let information =`
        <div class=cardInformation >
            <img src="${meal.strMealThumb}" class="imgCard" alt="img">
            <h1>${meal.strMeal}</h1>
            <h3>category: ${meal.strCategory}</h3>
            <p>instraction: ${meal.strInstructions}</p>
            <h4>Area: ${meal.strArea}</h4>
            <h3>Grocery list</h3>
            <p>${getGroceryList}</p>
            <button onClick="closeInformaition()">close</button>            
        </div>
    `;
    container.innerHTML = information;
}

const groceryList = (meal) =>{
    let list = "";
    for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if(ingredient){
        list += `<li>${ingredient} : ${measure}</li>`
    }
    }
    return list;
}    

const closeInformaition = () =>{
    document.getElementById("container").innerHTML = "";
}

const drowCards = (meals) =>{
    let container = document.getElementById("container");
    container.innerHTML = "";
    let fullString = "";
    meals.forEach(meal => {
        let card = `
            <div class="mealCard">
                <img src="${meal.strMealThumb}" class="imgCard" alt="img">
                <h3>${meal.strMeal}</h3>
                <button class=butInformaition onClick="fetchInformaition(${meal.idMeal})">more information</button>
            </div>
        `;
        fullString += card;
    });
    container.innerHTML = fullString;
}
