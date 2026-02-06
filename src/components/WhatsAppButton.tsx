import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "918619931514";
  const message = encodeURIComponent(
    "Hello, I would like to know more about your coaching classes."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 text-white" fill="white" />
    </a>
  );
};

export default WhatsAppButton;
