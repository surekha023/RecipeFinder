import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";

function Home() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const categories = [
    "Chicken",
    "Vegetarian",
    "Seafood",
    "Dessert",
    "Pasta",
  ];

  // Load popular recipes on page load
  useEffect(() => {
    fetchPopularRecipes();
  }, []);

  const fetchPopularRecipes = async () => {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
    );
    const data = await res.json();
    setRecipes(data.meals || []);
    setHasSearched(false); // initial load
  };

  const fetchBySearch = async () => {
    if (!search.trim()) return;

    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );
    const data = await res.json();
    setRecipes(data.meals || []);
    setHasSearched(true);
  };

  const fetchByCategory = async (category) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    const data = await res.json();
    setRecipes(data.meals || []);
    setHasSearched(true);
  };

  return (
    <div className="container">
      {/* 🔍 SEARCH BAR */}
      <div className="search-box">
        <input
          placeholder="Search recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={fetchBySearch}>Search</button>
      </div>

      {/* 🍽 CATEGORY BUTTONS */}
      <div className="category-section">
        {categories.map((cat) => (
          <button
            key={cat}
            className="category-btn"
            onClick={() => fetchByCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ❌ NO RECIPES FOUND MESSAGE */}
      {hasSearched && recipes.length === 0 && (
        <p style={{ textAlign: "center", color: "red", marginTop: "20px" }}>
          No recipes found 😔
        </p>
      )}

      {/* 🍲 RECIPES GRID */}
      <div className="grid">
        {recipes.map((r) => (
          <RecipeCard key={r.idMeal} recipe={r} />
        ))}
      </div>
    </div>
  );
}

export default Home;
