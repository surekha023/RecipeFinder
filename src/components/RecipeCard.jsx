import React from "react";
import { useNavigate } from "react-router-dom";

function RecipeCard({ recipe }) {
  const navigate = useNavigate();

  const addToFavorites = (e) => {
    e.stopPropagation(); // 🔴 THIS IS THE FIX
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favs.find((f) => f.idMeal === recipe.idMeal)) {
      favs.push(recipe);
      localStorage.setItem("favorites", JSON.stringify(favs));
      alert("Added to favorites ❤️");
    }
  };

  return (
    <div
      className="card"
      onClick={() => navigate(`/recipe/${recipe.idMeal}`)}
      style={{ cursor: "pointer" }}
    >
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <h3>{recipe.strMeal}</h3>
      <button onClick={addToFavorites}>❤️ Add to Favorites</button>
    </div>
  );
}

export default RecipeCard;
