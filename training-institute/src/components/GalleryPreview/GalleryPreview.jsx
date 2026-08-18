import "./GalleryPreview.css";
import { ArrowRight, Images } from "lucide-react";
import { Link } from "react-router-dom";

import gallery1 from "../../assets/beestechgallery/1.jpeg";
import gallery2 from "../../assets/beestechgallery/2.jpeg";
import gallery3 from "../../assets/beestechgallery/3.jpeg";
import gallery4 from "../../assets/beestechgallery/4.jpeg";
import gallery5 from "../../assets/beestechgallery/5.jpeg";
import gallery6 from "../../assets/beestechgallery/6.jpeg";

const galleryImages = [
  {
    image: gallery1,
    title: "Student Learning",
    category: "Campus",
  },
  {
    image: gallery2,
    title: "Industry Workshop",
    category: "Workshops",
  },
  {
    image: gallery3,
    title: "Student Activities",
    category: "Students",
  },
  {
    image: gallery4,
    title: "Campus Events",
    category: "Events",
  },
  {
    image: gallery5,
    title: "Career Workshops",
    category: "Workshops",
  },
  {
    image: gallery6,
    title: "BEES Community",
    category: "Campus",
  },
];

export default function GalleryPreview() {
  return (
    <section className="gallery-preview">

      <div className="container">

        {/* Header */}

        <div className="gallery-preview-header">

          <div>
            <span className="section-tag">
              LIFE AT BEES
            </span>

            <h2>
              Moments That Inspire Learning.
            </h2>

            <p>
              From classrooms and workshops to events and
              student achievements, explore life at BEES.
            </p>
          </div>

          <Link
            to="/gallery"
            className="gallery-view-all"
          >
            View Gallery
            <ArrowRight size={18} />
          </Link>

        </div>


        {/* Gallery */}

        <div className="gallery-preview-grid">

          {galleryImages.map((item, index) => (

            <Link
              to="/gallery"
              className={`gallery-preview-item item-${index + 1}`}
              key={index}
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

                <div className="gallery-arrow">
                  <ArrowRight size={18} />
                </div>

              </div>

            </Link>

          ))}

        </div>


        {/* Mobile View Button */}

        <div className="gallery-mobile-button">

          <Link
            to="/gallery"
            className="gallery-view-all"
          >
            View Full Gallery
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}