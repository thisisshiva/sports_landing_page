"use client";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import galleryManifest from "@/data/gallery-manifest.json";

const manifest = galleryManifest as Record<string, string[]>;

// Map category names to folder names
const categoryToFolder: Record<string, string> = {
  "Match Highlights": "Match_highlights",
  "Trophy Celebrations": "Trophies",
  "Team Photos": "Team",
  "News Features": "News_feature",
  "All": "all"
};

const INITIAL_VISIBLE = 8;

export function GallerySection() {
  const categories = ["All", "Match Highlights", "Trophy Celebrations", "Team Photos", "News Features"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const folder = categoryToFolder[activeCategory] ?? "all";
  const categoryImages = manifest[folder] ?? [];
  const visibleImages = categoryImages.slice(0, visibleCount);
  const hasMore = visibleCount < categoryImages.length;

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <div id="gallery" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Moments That Define Us</h2>
          <p className="text-xl text-gray-600">Capturing the spirit of sports excellence</p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                activeCategory === category
                  ? "bg-[#a7fa25] text-[#545454]"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {categoryImages.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No images found in this category.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleImages.map((url, index) => (
                <div
                  key={`${activeCategory}-${url}`}
                  className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer aspect-square"
                >
                  <ImageWithFallback
                    src={url}
                    alt={`Gallery image ${index + 1} - ${activeCategory}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors"></div>
                </div>
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-10">
                <button
                  onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE)}
                  className="bg-[#545454] text-white px-8 py-3 rounded-lg hover:bg-[#3a3a3a] transition-colors"
                >
                  Show More ({categoryImages.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
