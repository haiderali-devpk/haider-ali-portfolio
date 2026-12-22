import { site } from "../data/site.js";
import "./WhatsAppFloat.css";

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Haider Ali on WhatsApp"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z" />
        <path
          d="M9.2 8.6c.2-.5.5-.5.8-.5h.6c.2 0 .4 0 .6.5l.7 1.7c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.5c.2-.1.4-.2.6-.1l1.7.7c.5.2.5.4.5.6v.6c0 .3 0 .6-.5.8-2.9.8-7.4-2.6-8.3-6.4-.2-.8 0-1.4.5-2.3Z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    </a>
  );
}
