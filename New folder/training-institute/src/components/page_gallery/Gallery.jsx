import { useState } from "react";
import "./Gallery.css";

import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import gallery1 from "../../assets/beestechgallery/1.jpeg";
import gallery2 from "../../assets/beestechgallery/2.jpeg";
import gallery3 from "../../assets/beestechgallery/3.jpeg";
import gallery4 from "../../assets/beestechgallery/4.jpeg";
import gallery5 from "../../assets/beestechgallery/5.jpeg";
import gallery6 from "../../assets/beestechgallery/6.jpeg";
import gallery7 from "../../assets/beestechgallery/7.jpeg";
import gallery8 from "../../assets/beestechgallery/8.jpeg";
import gallery9 from "../../assets/beestechgallery/9.jpeg";
import gallery10 from "../../assets/beestechgallery/10.jpeg";
import gallery11 from "../../assets/beestechgallery/11.jpeg";
import gallery12 from "../../assets/beestechgallery/12.jpeg";
import gallery13 from "../../assets/beestechgallery/13.jpeg";
import gallery14 from "../../assets/beestechgallery/14.jpeg";
import gallery15 from "../../assets/beestechgallery/15.jpeg";
import gallery16 from "../../assets/teamouting/teamlunch.jpeg";
import gallery17 from "../../assets/teamouting/teamlunch1.jpeg";
import gallery18 from "../../assets/teamouting/teamlunch2.jpeg";
import gallery19 from "../../assets/class/class3.jpeg";
import gallery20 from "../../assets/class/class4.jpeg";
import gallery21 from "../../assets/class/class5.jpeg";
import gallery22 from "../../assets/class/class.jpeg";
import gallery23 from "../../assets/class/class1.jpeg";
import gallery24 from "../../assets/class/class2.jpeg";
import gallery25 from "../../assets/class/class6.jpeg";


const galleryImages = [
  {
    image: gallery1,
    title: "Student Learning",
    category: "Campus",
  },
  {
    image: gallery19,
    title: "Bees Workshop",
    category: "Workshops",
  },
  {
    image: gallery20,
    title: "Bees Workshop",
    category: "Workshops",
  },
  {
    image: gallery21,
    title: "Bees Workshop",
    category: "Workshops",
  },
  {
    image: gallery4,
    title: "Campus Events",
    category: "Events",
  },
   {
    image: gallery8,
    title: "Campus Events",
    category: "Events",
  },
   {
    image: gallery12,
    title: "Campus Events",
    category: "Events",
  },
  {
    image: gallery5,
    title: "Career Workshop",
    category: "Campus",
  },
  {
    image: gallery6,
    title: "BEES Community",
    category: "Campus",
  },
  {
    image: gallery7,
    title: "Training Session",
    category: "Training",
  },
  {
    image: gallery9,
    title: "Campus Life",
    category: "Campus",
  },
  {
    image: gallery10,
    title: "Training Session",
    category: "Training",
  },
  {
    image: gallery11,
    title: "Workshop",
    category: "Campus",
  },
   {
    image: gallery22,
    title: "Training Session",
    category: "Training",
  },
   {
    image: gallery23,
    title: "Student Activities",
    category: "Students",
  },
   {
    image: gallery24,
    title: "Student Activities",
    category: "Students",
  },
   {
    image: gallery25,
    title: "Student Activities",
    category: "Students",
  },
  {
    image: gallery13,
    title: "Campus Event",
    category: "Events",
  },
  {
    image: gallery14,
    title: "Career Development",
    category: "Career",
  },
  {
    image: gallery15,
    title: "BEES Technologies",
    category: "Campus",
  },
  {
    image: gallery16,
    title: "BEES Technologies",
    category: "Bees Community",
  },
  {
    image: gallery17,
    title: "BEES Technologies",
    category: "Bees Community",
  },
  {
    image: gallery18,
    title: "BEES Technologies",
    category: "Bees Community",
  },
];

const categories = [
  "All",
  "Campus",
  "Students",
  "Workshops",
  "Events",
  "Training",
  "Career",
  "Bees Community",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  const openImage = (index) => {
    setSelectedImage(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    setSelectedImage(
      (selectedImage + 1) % filteredImages.length
    );
  };

  const previousImage = () => {
    setSelectedImage(
      selectedImage === 0
        ? filteredImages.length - 1
        : selectedImage - 1
    );
  };

  return (
    <section className="gallery-page">

      {/* ==========================================
          HERO
      ========================================== */}

      <section className="gallery-hero">

        <div className="container">

          <span className="section-tag">
            BEES GALLERY
          </span>

          <h1>
            Moments that
            <br />
            inspire learning.
          </h1>

          <p>
            Explore campus life, student experiences,
            workshops, events, and memorable moments
            from the BEES Technologies community.
          </p>

        </div>

      </section>


      {/* ==========================================
          FILTER
      ========================================== */}

      <section className="gallery-filter">

        <div className="container">

          <div className="category-list">

            {categories.map((category) => (

              <button
                key={category}
                className={
                  activeCategory === category
                    ? "active"
                    : ""
                }
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedImage(null);
                }}
              >
                {category}
              </button>

            ))}

          </div>

        </div>

      </section>


      {/* ==========================================
          GALLERY GRID
      ========================================== */}

      <section className="gallery-content">

        <div className="container">

          <div className="gallery-count">
            {filteredImages.length} Moments
          </div>

          <div className="gallery-grid">

            {filteredImages.map((item, index) => (

              <div
                className="gallery-card"
                key={item.image}
                onClick={() => openImage(index)}
              >

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="gallery-overlay">

                  <div>
                    <span>
                      {item.category}
                    </span>

                    <h3>
                      {item.title}
                    </h3>
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ==========================================
          LIGHTBOX
      ========================================== */}

      {selectedImage !== null && (

        <div
          className="gallery-lightbox"
          onClick={closeImage}
        >

          <button
            className="lightbox-close"
            onClick={closeImage}
          >
            <X size={24} />
          </button>


          <button
            className="lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              previousImage();
            }}
          >
            <ChevronLeft size={28} />
          </button>


          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={filteredImages[selectedImage].image}
              alt={filteredImages[selectedImage].title}
            />

            <div className="lightbox-info">

              <span>
                {filteredImages[selectedImage].category}
              </span>

              <h3>
                {filteredImages[selectedImage].title}
              </h3>

            </div>

          </div>


          <button
            className="lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
          >
            <ChevronRight size={28} />
          </button>

        </div>

      )}

    </section>
  );
}