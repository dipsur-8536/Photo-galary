import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import FavouritesPage from "./pages/FavouritesPage.jsx";
import ImageDetailPage from "./pages/ImageDetailPage.jsx";
import { IMAGES } from "./data/images.js";
import useLocalStorage from "./hooks/useLocalStorage.js";

export default function App() {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const [userImages, setUserImages] = useLocalStorage("userImages", []);

  const toggleFav = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const allImages = [...userImages, ...IMAGES]; // Combine uploads + default images

  const handleAddPhoto = (newPhoto) => {
    setUserImages((prev) => [newPhoto, ...prev]);
  };

  return (
    <div className="app-shell">
      <Nav />
      <main className="main">
        <Routes>
          <Route
            path="/"
            element={<GalleryPage
              images={allImages}
              favorites={favorites}
              toggleFav={toggleFav}
              onAddPhoto={handleAddPhoto}
            />}
          />
          <Route
            path="/favorites"
            element={<FavouritesPage images={allImages} favorites={favorites} toggleFav={toggleFav} />}
          />
          <Route
            path="/image/:id"
            element={<ImageDetailPage images={allImages} favorites={favorites} toggleFav={toggleFav} />}
          />
          <Route path="*" element={<div className="container">Not found.</div>} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>© {new Date().getFullYear()}  Gallery</div>
          <div className="links">
          
          </div>
        </div>
      </footer>
    </div>
  );
}