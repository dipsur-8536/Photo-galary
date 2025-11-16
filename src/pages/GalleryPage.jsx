import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Toolbar from "../components/Toolbar.jsx";
import ImageCard from "../components/ImageCard.jsx";

export default function GalleryPage({ images, favorites, toggleFav, onAddPhoto }) {
  const navigate = useNavigate();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [showOnlyFavs, setShowOnlyFavs] = useState(false);

  // upload states
  const [title, setTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Nature");
  const [file, setFile] = useState(null);

  const filtered = useMemo(() => {
    let out = images;
    if (category !== "All") out = out.filter((i) => i.category === category);
    if (query.trim()) out = out.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()));
    if (showOnlyFavs) out = out.filter((i) => favorites.includes(i.id));
    return out;
  }, [images, favorites, category, query, showOnlyFavs]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) return alert("Please select an image!");
    const reader = new FileReader();
    reader.onload = (event) => {
      const newPhoto = {
        id: Date.now().toString(),
        title: title || "Untitled",
        category: uploadCategory,
        src: event.target.result, // base64 image
      };
      onAddPhoto(newPhoto);
      setTitle("");
      setUploadCategory("Nature");
      setFile(null);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="container">
      {/* Upload Section */}
      <div className="upload-box">
        <h2>Add New Photo</h2>
        <form onSubmit={handleUpload} className="upload-form">
          <input
            type="text"
            placeholder="Photo title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <select value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value)}>
            <option>Nature</option>
            <option>City</option>
            <option>People</option>
            <option>Animals</option>
            <option>Food</option>
          </select>
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
          <button type="submit">➕ Add Photo</button>
        </form>
      </div>

      {/* Filters */}
      <Toolbar
        category={category}
        setCategory={setCategory}
        query={query}
        setQuery={setQuery}
        showOnlyFavs={showOnlyFavs}
        setShowOnlyFavs={setShowOnlyFavs}
      />

      {/* Gallery */}
      <div className="grid">
        {filtered.map((img) => (
          <ImageCard
            key={img.id}
            img={img}
            isFav={favorites.includes(img.id)}
            onToggleFav={() => toggleFav(img.id)}
            onOpen={() => navigate(`/image/${img.id}`)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty">
          <h3>No images found</h3>
          <p>Try adjusting your filters or upload a new photo</p>
        </div>
      )}
    </div>
  );
}