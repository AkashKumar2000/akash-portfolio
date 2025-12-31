import { useState } from "react";

const images = [
  "/images/photo1.jpg",
  "/images/photo2.jpg",
  "/images/photo3.jpg",
];

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Gallery</h1>

      <div className="grid md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            className="cursor-pointer rounded"
            onClick={() => setActive(img)}
          />
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center"
          onClick={() => setActive(null)}
        >
          <img src={active} className="max-h-[90%]" />
        </div>
      )}
    </section>
  );
}
