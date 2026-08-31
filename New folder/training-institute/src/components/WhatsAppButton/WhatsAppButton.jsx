import "./WhatsAppButton.css";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "919886667060";

  const message =
    "Hello BEES Technologies, I would like to know more about your courses and career programs.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Contact BEES Technologies on WhatsApp"
    >
      <FaWhatsapp />

      <span className="whatsapp-tooltip">
        Chat with us
      </span>
    </a>
  );
}