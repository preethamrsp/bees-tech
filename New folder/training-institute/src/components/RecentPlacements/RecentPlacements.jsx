import "./RecentPlacements.css";

import {
  GraduationCap,
  MapPin,
  TrendingUp,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Navigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


/* Company Logos */

import birla from "../../assets/logos/opus.webp";
import honeywell from "../../assets/logos/honeywell.png";
import concentrix from "../../assets/logos/concentrix.webp";
import cognizant from "../../assets/logos/cognizant.jpg";
import Psg from "../../assets/logos/psg.jpg";


import gallery1 from "../../assets/students/Harshitha.jpeg";
import gallery2 from "../../assets/students/Viswanath.jpeg";
import gallery3 from "../../assets/students/salma_simil.jpeg";
import gallery4 from "../../assets/students/Kartick.jpeg";
import gallery5 from "../../assets/students/Merlins_Ruskin.jpeg";
import { PiSpinnerGap } from "react-icons/pi";


const placements = [
  {
    name: "Harshitha",
    course: "Full Stack Development",
    company: " Concentrix",
    logo: concentrix,
    salary: "₹6.5 LPA",
    location: "Bangalore",
    image: gallery1,
  },
  {
    name: "Viswanath",
    course: "Data Analytics",
    company: "cognizant",
    logo: cognizant,
    salary: "₹6.5 LPA",
    location: "Bangalore",
    image: gallery2,
  },
  {
    name: "Salma Simil",
    course: "AWS & DevOps",
    company: "PSG Group",
    logo: Psg, 
    salary: "₹6.5 LPA",
    location: "Bangalore",
    image: gallery3,
  },
  {
    name: "Karthick",
    course: "Software Engineering",
    company: "Honeywell",
    logo: honeywell, // Replace with Wipro logo
    salary: "₹7 LPA",
    location: "Bangalore",
    image: gallery4,
  },
  {
    name: "Merlins Ruskin",
    course: "Cloud Computing",
    company: "Birla opus",
    logo: birla,
    salary: "₹8 LPA",
    location: "Bangalore",
    image: gallery5,
  },
];


export default function RecentPlacements() {
  return (
    <section className="recent-placements-section">

      <div className="container">

        {/* Header */}

        <div className="recent-placements-header">

          <span className="recent-placements-tag">
            Recent Placements
          </span>

          <h2>
            Our Students Are Getting Hired
          </h2>

          <p>
            Meet some of our learners who transformed their
            skills and started successful careers with leading
            companies.
          </p>

        </div>


        {/* Slider */}

        <Swiper
          modules={[
            Autoplay,
            Navigation,
            Pagination,
          ]}

          spaceBetween={18}

          slidesPerView={3}

          loop={true}

          speed={700}

          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}

          navigation={true}

          pagination={{
            clickable: true,
          }}

          breakpoints={{

            320: {
              slidesPerView: 1,
              spaceBetween: 14,
            },

            650: {
              slidesPerView: 2,
              spaceBetween: 16,
            },

            1024: {
              slidesPerView: 3,
              spaceBetween: 18,
            },

          }}

          className="recent-placement-swiper"
        >

          {placements.map((student) => (

            <SwiperSlide key={student.name}>

              <article className="student-placement-card">


                {/* Student */}

                <div className="student-profile">

                  <img
                    src={student.image}
                    alt={student.name}
                    className="student-photo"
                  />

                  <div className="student-info">

                    <h3>
                      {student.name}
                    </h3>

                    <div className="student-location">

                      <MapPin size={13} />

                      {student.location}

                    </div>

                  </div>

                </div>


                {/* Course */}

                <div className="student-course">

                  <GraduationCap size={15} />

                  <span>
                    {student.course}
                  </span>

                </div>


                {/* Divider */}

                <div className="placement-divider"></div>


                {/* Company */}

                <div className="student-company">

                  <span className="placement-label">
                    Placed At
                  </span>

                  <div className="company-details">

                    <img
                      src={student.logo}
                      alt={`${student.company} logo`}
                    />

                    <strong>
                      {student.company}
                    </strong>

                  </div>

                </div>


                {/* Package */}

                <div className="student-package">

                  <div className="package-icon">

                    <TrendingUp size={17} />

                  </div>

                  <div>

                    <span>
                      Package
                    </span>

                    <strong>
                      {student.salary}
                    </strong>

                  </div>

                </div>


              </article>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}