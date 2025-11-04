"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageModal({ images, currentIndex, onClose }) {
  const [index, setIndex] = useState(currentIndex);

  useEffect(() => setIndex(currentIndex), [currentIndex]);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [images.length, onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20"
          aria-label="Close modal"
        >
          <X />
        </button>

        <button
          onClick={prev}
          className="absolute left-6 p-2 rounded-full bg-white/10 hover:bg-white/20"
          aria-label="Previous image"
        >
          <ChevronLeft />
        </button>

        <motion.img
          key={images[index].id}
          src={`${images[index].download_url}?w=1200&h=800&fit=crop`}
          alt={images[index].author}
          className="max-h-[85vh] max-w-[85vw] rounded"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
        />

        <button
          onClick={next}
          className="absolute right-6 p-2 rounded-full bg-white/10 hover:bg-white/20"
          aria-label="Next image"
        >
          <ChevronRight />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
