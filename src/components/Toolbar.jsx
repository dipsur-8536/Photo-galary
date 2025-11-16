import React from "react";
import Chip from "./Chip";

const CATEGORIES = ["All", "Nature", "City", "People", "Animals", "Food"];

export default function Toolbar({ category, setCategory, query, setQuery, showOnlyFavs, setShowOnlyFavs }) {
  return (
    <div className="toolbar">
      <div className="search">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title…" />
      </div>
      <div className="chips">
        {CATEGORIES.map((c) => (
          <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
            {c}
          </Chip>
        ))}
      </div>
      <label className="fav-toggle">
        <input type="checkbox" checked={showOnlyFavs} onChange={(e) => setShowOnlyFavs(e.target.checked)} />
        Only favorites
      </label>
    </div>
  );
}
