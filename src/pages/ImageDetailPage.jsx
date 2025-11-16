import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ImageDetailPage({ images, favorites, toggleFav }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const img = images.find((i) => i.id === id);
  
  if (!img) return (
    <div className="container">
      <div className="empty">
        <h3>Image not found</h3>
        <p>The image you're looking for doesn't exist or may have been removed</p>
      </div>
    </div>
  );
  
  const isFav = favorites.includes(img.id);

  return (
    <div className="container detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Gallery
      </button>
      <div className="detail-card">
        <img src={img.src} alt={img.title} />
        <div className="detail-body">
          <div>
            <h2>{img.title}</h2>
            <p className="subtitle">{img.category}</p>
          </div>
          <button className="fav-btn" onClick={() => toggleFav(img.id)}>
            {isFav ? "★ Remove from Favorites" : "☆ Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}