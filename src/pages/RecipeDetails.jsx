import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => setRecipe(data.meals[0]));
  }, [id]);

  useEffect(() => {
    if (recipe?.strCategory) {
      fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${recipe.strCategory}`
      )
        .then((res) => res.json())
        .then((data) => setSimilar(data.meals.slice(0, 6)));
    }
  }, [recipe]);

  if (!recipe) return <p>Loading...</p>;

  const addToFavorites = () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.find((f) => f.idMeal === recipe.idMeal)) {
      favs.push(recipe);
      localStorage.setItem("favorites", JSON.stringify(favs));
      alert("Added to favorites ❤️");
    }
  };

  return (
    <div className="container">
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <div className="details-card">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />
        <h2>{recipe.strMeal}</h2>

        <p><b>Category:</b> {recipe.strCategory}</p>
        <p><b>Cuisine:</b> {recipe.strArea}</p>

        <button onClick={addToFavorites}>❤️ Add to Favorites</button>

        {recipe.strYoutube && (
          <p>
            <b>YouTube:</b>{" "}
            <a href={recipe.strYoutube} target="_blank" rel="noreferrer">
              Watch Video ▶️
            </a>
          </p>
        )}

        <h3>Instructions</h3>
        <p>{recipe.strInstructions}</p>

        <h3>Similar Recipes</h3>
        <div className="grid">
          {similar.map((s) => (
            <div
              key={s.idMeal}
              className="card"
              onClick={() => navigate(`/recipe/${s.idMeal}`)}
              style={{ cursor: "pointer" }}
            >
              <img src={s.strMealThumb} alt={s.strMeal} />
              <h4>{s.strMeal}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
