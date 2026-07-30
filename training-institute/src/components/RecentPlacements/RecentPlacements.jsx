import "./RecentPlacements.css";

import {
  GraduationCap,
  IndianRupee,
  MapPin,
  ArrowRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import infosys from "../../assets/logos/infosys.svg";
import tcs from "../../assets/logos/google.svg";
import accenture from "../../assets/logos/infosys.svg";
import wipro from "../../assets/logos/google.svg";
import google from "../../assets/logos/google.svg";
import microsoft from "../../assets/logos/microsoft.svg";

const placements = [
  {
    name: "Rahul Kumar",
    course: "Full Stack Development",
    company: "Infosys",
    logo: infosys,
    salary: "₹7.2 LPA",
    location: "Bangalore",
    image: "https://i.pravatar.cc/300?img=11",
  },
  {
    name: "Priya Sharma",
    course: "Data Analytics",
    company: "Accenture",
    logo: accenture,
    salary: "₹6.8 LPA",
    location: "Hyderabad",
    image: "https://i.pravatar.cc/300?img=32",
  },
  {
    name: "Arjun Patel",
    course: "AWS & DevOps",
    company: "TCS",
    logo: tcs,
    salary: "₹8.5 LPA",
    location: "Pune",
    image: "https://i.pravatar.cc/300?img=15",
  },
  {
    name: "Sneha Reddy",
    course: "UI / UX Design",
    company: "Wipro",
    logo: wipro,
    salary: "₹6.4 LPA",
    location: "Chennai",
    image: "https://i.pravatar.cc/300?img=47",
  },
  {
    name: "Amit Verma",
    course: "Cloud Computing",
    company: "Google",
    logo: google,
    salary: "₹18 LPA",
    location: "Bangalore",
    image: "https://i.pravatar.cc/300?img=18",
  },
  {
    name: "Neha Singh",
    course: "AI & ML",
    company: "Microsoft",
    logo: microsoft,
    salary: "₹15 LPA",
    location: "Hyderabad",
    image: "https://i.pravatar.cc/300?img=44",
  },
];

export default function RecentPlacements() {
  return (
    <section className="placements-section">

      <div className="container">

        <span className="section-tag">
          RECENT PLACEMENTS
        </span>

        <h2>
          Our Students Are Getting Hired
        </h2>

        <p className="section-description">
          Meet some of our successful students who landed
          their dream jobs.
        </p>

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="placementSwiper"
        >
          {placements.map((student, index) => (
            <SwiperSlide key={index}>
              <div className="placement-card">

                <img
                  src={student.image}
                  alt={student.name}
                  className="student-image"
                />

                <h3>{student.name}</h3>

                <div className="course-badge">
                  <GraduationCap size={15} />
                  {student.course}
                </div>

                <div className="company">

                  <img
                    src={student.logo}
                    alt={student.company}
                  />

                  <span>{student.company}</span>

                </div>

                <div className="salary">
                  <IndianRupee size={18} />
                  {student.salary}
                </div>

                <div className="location">
                  <MapPin size={16} />
                  {student.location}
                </div>

                <button>
                  View Profile
                  <ArrowRight size={16} />
                </button>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}