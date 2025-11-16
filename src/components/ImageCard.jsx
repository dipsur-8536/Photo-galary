import React from "react";
import { motion } from "framer-motion";

export default function ImageCard({ img, isFav, onToggleFav, onOpen }) {
  return (
    <motion.article 
      layout 
      className="card"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <img src={img.src} alt={img.title} loading="lazy" onClick={onOpen} />
      <div className="card-body">
        <div className="meta">
          <div>
            <div className="title">{img.title}</div>
            <div className="subtitle">{img.category}</div>
          </div>
          <button className="fav-btn" onClick={onToggleFav}>
            {isFav ? "★" : "☆"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}