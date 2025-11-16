import React from "react";
import ImageCard from "../components/ImageCard.jsx";

export default function FavouritesPage({ images, favorites, toggleFav }) {
  const favImages = images.filter((i) => favorites.includes(i.id));
  
  return (
    <div className="container">
      <h2>Your Favorites ({favImages.length})</h2>
      <div className="grid">
        {favImages.map((img) => (
          <ImageCard 
            key={img.id} 
            img={img} 
            isFav={true} 
            onToggleFav={() => toggleFav(img.id)} 
            onOpen={() => {}} 
          />
        ))}
      </div>
      {favImages.length === 0 && (
        <div className="empty">
          <h3>No favorites yet</h3>
          <p>Click the star icon on images to add them to your favorites</p>
        </div>
      )}
    </div>
  );
}