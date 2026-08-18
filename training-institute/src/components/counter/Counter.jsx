import "./Counter.css";
import { useEffect, useState } from "react";
import {
  Users,
  BriefcaseBusiness,
  BadgeCheck,
} from "lucide-react";

const Counter = () => {
  const [students, setStudents] = useState(0);
  const [partners, setPartners] = useState(0);
  const [placement, setPlacement] = useState(0);

  useEffect(() => {
    const animateCounter = (target, setter, duration) => {
      let start = 0;

      const increment = target / (duration / 20);

      const timer = setInterval(() => {
        start += increment;

        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 20);

      return timer;
    };

    const studentTimer = animateCounter(3000, setStudents, 1800);
    const partnerTimer = animateCounter(150, setPartners, 1800);
    const placementTimer = animateCounter(100, setPlacement, 1800);

    return () => {
      clearInterval(studentTimer);
      clearInterval(partnerTimer);
      clearInterval(placementTimer);
    };
  }, []);

  return (
    <section className="counter-section">
      <div className="container">

        <div className="counter-grid">

          {/* Students */}
          <div className="counter-card">

            <div className="counter-icon-wrapper">
              <Users size={25} />
            </div>

            <div className="counter-content">
              <h2 className="counter-number">
                {students.toLocaleString()}+
              </h2>

              <p>Students Trained</p>
            </div>

          </div>

          {/* Hiring Partners */}
          <div className="counter-card">

            <div className="counter-icon-wrapper">
              <BriefcaseBusiness size={25} />
            </div>

            <div className="counter-content">
              <h2 className="counter-number">
                {partners}+
              </h2>

              <p>Hiring Partners</p>
            </div>

          </div>

          {/* Placement */}
          <div className="counter-card">

            <div className="counter-icon-wrapper">
              <BadgeCheck size={25} />
            </div>

            <div className="counter-content">
              <h2 className="counter-number">
                {placement}%
              </h2>

              <p>Placement Support</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Counter;