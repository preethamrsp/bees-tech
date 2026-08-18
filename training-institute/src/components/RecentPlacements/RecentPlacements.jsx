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

import infosys from "../../assets/logos/infosys.svg";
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
    logo: infosys, // Replace with Accenture logo
    salary: "₹6.8 LPA",
    location: "Hyderabad",
    image: "https://i.pravatar.cc/300?img=32",
  },
  {
    name: "Arjun Patel",
    course: "AWS & DevOps",
    company: "TCS",
    logo: google, // Replace with TCS logo
    salary: "₹8.5 LPA",
    location: "Pune",
    image: "https://i.pravatar.cc/300?img=15",
  },
  {
    name: "Sneha Reddy",
    course: "UI / UX Design",
    company: "Wipro",
    logo: google, // Replace with Wipro logo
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