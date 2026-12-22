var meal = {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    category: "American",
    rating: 4.8,
    reviews: 445,
    preparation: {
        prepTime: 20,
        cookTime: 30,
        servings: 4
    },
    ingredients: [
        "1kg pork shoulder",
        "1 cup BBQ sauce",
        "1/2 cup apple cider vinegar",
        "2 tablespoons brown sugar",
        "1 tablespoon paprika",
        "1 tablespoon garlic powder",
        "Burger buns",
        "Coleslaw for serving"
    ],
    instructions: [
        "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
        "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
        "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
        "Remove pork and shred with two forks.Discard excess fat.",
        "Return shredded pork to slow cooker, mix with BBQ sauce."
    ],
    nutrition: {
        calories: 620,
        carbohydrates: 52,
        fiber: 3,
        protein: 48,
        fat: 22,
        sodium: 1180
    },
    tips: [
        "Use pork shoulder for best results.",
        "Let pork rest before shredding.",
        "Make your own BBQ sauce for better flavor",
        "Leftovers freeze well for up to 3 months"
    ]

}

var meals = [meal]

var meal2 = {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    category: "Italian",
    rating: 4.8,
    reviews: 234,
    preparation: {
        prepTime: 15,
        cookTime: 20,
        servings: 4
    },

    ingredients: [
        "400g spaghetti pasta",
        "200g pancetta or bacon",
        "100g Pecorino Romano cheese, grated",
        "50g Parmesan cheese, grated",
        "Freshly ground black pepper",
        "Salt for pasta water",
    ],

    instructions: [
        "Bring a large pot of salted water to a boil and cook spaghetti until al dente.",
        "Cook pancetta in a pan until crispy.",
        "In a bowl, whisk eggs, egg yolks, Parmesan cheese, and black pepper.",
        "Drain the pasta, reserving some pasta water.",
        "Add hot pasta to the pancetta pan and mix well.",
    ],

    nutrition: {
        calories: 520,
        carbohydrates: 62,
        fiber: 3,
        protein: 28,
        fat: 18,
        sodium: 680
    },

    tips: [
        "Use freshly grated Parmesan cheese for better flavor.",
        "Do not add the egg mixture while the pan is too hot.",
        "Save some pasta water to make the sauce creamy.",
        "Serve immediately for the best texture."
    ]
};

var meal3 = {
    name: "Classic Margherita Pizza",
    description: "Traditional Italian pizza topped with fresh mozzarella, tomato sauce, and basil",
    category: "Italian",
    rating: 4.9,
    reviews: 512,
    preparation: {
        prepTime: 25,
        cookTime: 15,
        servings: 4
    },

    ingredients: [
        "500g pizza dough",
        "1 cup tomato sauce",
        "200g fresh mozzarella cheese",
        "Fresh basil leaves",
        "2 tablespoons olive oil",
        "1 teaspoon dried oregano",
        "Salt to taste",
    ],

    instructions: [
        "Preheat the oven to 240°C.",
        "Roll out the pizza dough on a lightly floured surface.",
        "Spread tomato sauce evenly over the dough.",
        "Add sliced mozzarella cheese.",
        "Drizzle with olive oil and sprinkle with oregano.",
        "Bake for 12 to 15 minutes until the crust is golden.",
        "Remove from the oven and add fresh basil leaves.",
    ],

    nutrition: {
        calories: 285,
        carbohydrates: 36,
        fiber: 2,
        protein: 13,
        fat: 10,
        sodium: 620
    },

    tips: [
        "Use fresh mozzarella for the best flavor.",
        "Do not overload the pizza with toppings.",
        "Preheat the oven thoroughly before baking.",
        "Add fresh basil after baking to preserve its flavor."
    ]
};

var meal4 = {
    name: "Chicken Teriyaki Bowl",
    description: "Tender grilled chicken glazed with sweet teriyaki sauce served over steamed rice",
    category: "Japanese",
    rating: 4.8,
    reviews: 367,
    preparation: {
        prepTime: 20,
        cookTime: 25,
        servings: 2
    },

    ingredients: [
        "500g boneless chicken breast",
        "3 cups cooked white rice",
        "1/2 cup soy sauce",
        "3 tablespoons honey",
        "2 tablespoons brown sugar",
        "2 cloves garlic, minced",

    ],

    instructions: [
        "Cut chicken breasts into bite-sized pieces.",
        "In a bowl, mix soy sauce, honey, brown sugar, garlic, and ginger.",
        "Heat sesame oil in a large pan over medium heat.",
        "Add chicken pieces and cook until golden and fully cooked.",
        "Pour the teriyaki sauce over the chicken.",
        "Simmer for 5 minutes until the sauce thickens.",
    ],

    nutrition: {
        calories: 490,
        carbohydrates: 58,
        fiber: 2,
        protein: 38,
        fat: 12,
        sodium: 920
    },

    tips: [
        "Use fresh ginger and garlic for better flavor.",
        "Do not overcook the chicken to keep it tender.",
        "Adjust the honey to make the sauce sweeter.",
        "Serve with steamed broccoli or vegetables."
    ]
};

var meal5 = {
    name: "Beef Tacos",
    description: "Mexican-style soft tacos filled with seasoned ground beef and fresh vegetables",
    category: "Mexican",
    rating: 4.7,
    reviews: 278,
    preparation: {
        prepTime: 15,
        cookTime: 20,
        servings: 3
    },

    ingredients: [
        "500g ground beef",
        "8 small flour tortillas",
        "1 tablespoon olive oil",
        "1 small onion, diced",
        "2 cloves garlic, minced",
        "2 tablespoons taco seasoning",
        "1 cup shredded lettuce",
    ],

    instructions: [
        "Heat olive oil in a large skillet over medium heat.",
        "Add diced onion and cook until softened.",
        "Add minced garlic and cook for another minute.",
        "Add ground beef and break it apart while cooking.",
        "Sprinkle taco seasoning over the beef and mix well.",
        "Cook until the beef is fully browned.",
        "Warm the tortillas in a separate pan.",
    ],

    nutrition: {
        calories: 540,
        carbohydrates: 42,
        fiber: 4,
        protein: 32,
        fat: 27,
        sodium: 850
    },

    tips: [
        "Drain excess fat from the beef after cooking.",
        "Warm tortillas before serving to make them softer.",
        "Use fresh lime juice for extra flavor.",
        "Add jalapeños if you prefer spicy tacos."
    ]
};

var meal6 = {
    name: "Greek Chicken Salad",
    description: "A refreshing Mediterranean salad with grilled chicken, fresh vegetables, olives, and feta cheese",
    category: "Greek",
    rating: 4.8,
    reviews: 389,
    preparation: {
        prepTime: 20,
        cookTime: 15,
        servings: 2
    },

    ingredients: [
        "500g boneless chicken breast",
        "1 large cucumber, diced",
        "2 cups cherry tomatoes, halved",
        "1 red onion, thinly sliced",
        "1 green bell pepper, chopped",
        "1/2 cup Kalamata olives",
        "150g feta cheese, crumbled",
    ],

    instructions: [
        "Season chicken breasts with olive oil, oregano, salt, and black pepper.",
        "Heat a grill pan over medium heat.",
        "Cook chicken for 6 to 7 minutes on each side until fully cooked.",
        "Allow chicken to rest before slicing.",
        "In a large bowl, combine cucumber, tomatoes, onion, and bell pepper.",
        "Add Kalamata olives and crumbled feta cheese.",
    ],

    nutrition: {
        calories: 390,
        carbohydrates: 14,
        fiber: 4,
        protein: 42,
        fat: 19,
        sodium: 780
    },

    tips: [
        "Use fresh vegetables for the best texture.",
        "Let the chicken rest before slicing to keep it juicy.",
        "Use authentic Kalamata olives for traditional flavor.",
        "Add the dressing just before serving."
    ]
};

meals.push(meal2, meal3, meal4, meal5, meal6);

var ratingMeal = document.getElementById("rating")
var reviewMeal = document.getElementById("review")
var prepTimeMeal = document.getElementById("prep-time")
var cookTimeMeal = document.getElementById("cook-time")
var servingsMeal = document.getElementById("servings")
var nameMeal = document.getElementById("name")
var descriptionMeal = document.getElementById("description")
var categoryMeal = document.getElementById("category")

function displayMeal(meal) {
    document.getElementById("rating").innerHTML = meal.rating;
    document.getElementById("review").innerHTML = meal.reviews + " (reviews)";
    document.getElementById("prep-time").innerHTML = meal.preparation.prepTime + " min";
    document.getElementById("cook-time").innerHTML = meal.preparation.cookTime + " min";
    document.getElementById("servings").innerHTML = meal.preparation.servings + " People";
    document.getElementById("name").innerHTML = meal.name;
    document.getElementById("description").innerHTML = meal.description;
    document.getElementById("category").innerHTML = meal.category;

    getIngredients(meal);
    getInstructions(meal);
    getNutrition(meal);
    getTipps(meal)

}
function randomMeal() {
    var index = Math.floor(Math.random() * meals.length);
    return meals[index];
}
displayMeal(randomMeal());
function getIngredients(meal) {
    var ingredientsMeal = "";
    for (var i = 0; i < meal.ingredients.length; i++) {
        ingredientsMeal +=
            `
                <div class=" d-flex gap-2 align-items-center mb-3 ">
                                        <div class="w-30 h-30 gradients-color d-flex justify-content-center 
                                            align-items-center rounded-circle fw-bold text-white ">
                                            ${i + 1}</div>
                                        <span>${meal.ingredients[i]}</span>
                                    </div>
        `
    }
    document.getElementById("ingredients").innerHTML = ingredientsMeal;
}
function getInstructions(meal) {
    var instructionMeal = "";
    for (var i = 0; i < meal.instructions.length; i++) {
        instructionMeal +=
            `
        <div class="d-flex justify-content-start align-items-center gap-2 ">
                                        <div
                                            class="w-60 h-60 mb-2 gradients-color rounded-4 d-flex justify-content-center align-items-center">
                                            <span class="text-white fs-5 fw-bold">${i + 1}</span>
                                        </div>
                                        <p class="mt-2 text-secondary">${meal.instructions[i]}</p>
                                    </div>
        `
        document.getElementById("instructions").innerHTML = instructionMeal;
    }

}
function getNutrition(meal) {
    document.getElementById("calories").innerHTML = meal.nutrition.calories + " kcal";
    document.getElementById("carbohydrates").innerHTML = meal.nutrition.carbohydrates + "g";
    document.getElementById("fiber").innerHTML = meal.nutrition.fiber + "g";
    document.getElementById("protein").innerHTML = meal.nutrition.protein + "g";
    document.getElementById("fat").innerHTML = meal.nutrition.fat + "g";
    document.getElementById("sodium").innerHTML = meal.nutrition.sodium + " mg";
}
function getTipps(meal){
    var tippsMeal = "";
    for(var i = 0 ; i < meal.tips.length; i++){
        tippsMeal += 
        `
        <div class="bg-pink d-flex align-items-center gap-2 p-2 rounded-3 border-start border-4 border-warning mb-3">
                                        <div class="bg-primarys w-30 h-30 rounded-circle d-flex justify-content-center align-items-center">
                                            <i class="fa-solid fa-check text-white fs-7"></i>
                                        </div>
                                        <p class="mt-2">${meal.tips[i]}</p>
                                    </div>
        `
        document.getElementById("tipps").innerHTML = tippsMeal;
    }
}