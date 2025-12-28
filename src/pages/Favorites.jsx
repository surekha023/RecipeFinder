import React, { useEffect, useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  const removeFav = (id) => {
    const updated = favorites.filter((f) => f.idMeal !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="container">
      <h2>❤️ My Favorites</h2>

      {favorites.length === 0 && <p>No favorites yet.</p>}

      <div className="grid">
        {favorites.map((f) => (
          <div className="card favorites-card" key={f.idMeal}>
            <img src={f.strMealThumb} alt={f.strMeal} />
            <h3>{f.strMeal}</h3>
            <button onClick={() => removeFav(f.idMeal)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
