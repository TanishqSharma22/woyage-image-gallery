"use client";
import { useEffect, useState } from "react";
import { fetchImages } from "../utils/fetchImages";
import ImageModal from "./ImageModal";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    fetchImages()
      .then((data) => setImages(data))
      .catch(() => setError("Failed to load images"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center p-10">Loading images...</p>;
  if (error) return <p className="text-center text-red-500 p-10">{error}</p>;

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-4 max-w-6xl mx-auto">
        {images.map((img, index) => (
          <button
            key={img.id}
            onClick={() => setSelectedIndex(index)}
            className="overflow-hidden rounded-lg"
            aria-label={`Open image by ${img.author}`}
          >
            <img
              src={`${img.download_url}?w=600&h=400&fit=crop`}
              alt={img.author}
              className="w-full h-48 object-cover transform hover:scale-105 transition"
            />
          </button>
        ))}
      </div>
      {selectedIndex !== null && (
        <ImageModal
          images={images}
          currentIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </>
  );
}
