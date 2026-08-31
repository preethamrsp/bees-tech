import { ArrowRight } from "lucide-react";
import "./AnnouncementBar.css";

const announcement = (
  <>
    <span className="announcement-main">
      🎓 Admissions Open for 2026
    </span>

    <span className="announcement-divider">•</span>

    <span>Live Online</span>

    <span className="announcement-divider">•</span>

    <span>Offline Classroom</span>

    <span className="announcement-divider">•</span>

    <span>Hybrid</span>

    <a href="/contact" className="announcement-link">
      Enroll Now
      <ArrowRight size={14} />
    </a>
  </>
);

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar">

      {/* Desktop */}
      <div className="announcement-desktop">
        {announcement}
      </div>

      {/* Mobile */}
      <div className="announcement-mobile">
        <div className="announcement-track">
          <div className="announcement-item">
            {announcement}
          </div>

          {/* Duplicate for seamless loop */}
          <div className="announcement-item">
            {announcement}
          </div>
        </div>
      </div>

    </div>
  );
}