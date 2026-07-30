import "./Counter.css";
import { useEffect, useState } from "react";
import { Users, Briefcase, CheckCircle } from "lucide-react";

const Counter = () => {
  const [students, setStudents] = useState(0);
  const [partners, setPartners] = useState(0);
  const [placement, setPlacement] = useState(0);

  useEffect(() => {
    animateCounter(3000, setStudents, 2000);
    animateCounter(150, setPartners, 2000);
    animateCounter(100, setPlacement, 2000);
  }, []);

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
  };

  return (
    <section className="counter-section">
      <div className="container">
        <div className="counter-grid">

          <div className="counter-card">
            <Users size={40} className="counter-icon" />
            <h2>{students.toLocaleString()}+</h2>
            <p>Students</p>
          </div>

          <div className="counter-card">
            <Briefcase size={40} className="counter-icon" />
            <h2>{partners}+</h2>
            <p>Hiring Partners</p>
          </div>

          <div className="counter-card">
            <CheckCircle size={40} className="counter-icon" />
            <h2>{placement}%</h2>
            <p>Placement Support</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Counter;