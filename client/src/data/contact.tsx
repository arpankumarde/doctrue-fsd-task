import { Mail, MapPin, Phone } from "lucide-react";

const contactData = {
  mapURI:
    "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d60008.42406397083!2d-122.43662988667005!3d37.77118685685074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1754989598243!5m2!1sen!2sin",
  items: [
    {
      label: "Phone",
      icon: <Phone size={20} className="mb-2" />,
      description:
        "Call us directly during business hours for immediate assistance.",
    },
    {
      label: "Email",
      icon: <Mail size={20} className="mb-2" />,
      description: "Send us an email, and we'll respond within 24 hours.",
    },
    {
      label: "Address",
      icon: <MapPin size={20} className="mb-2" />,
      description: "Visit our office located in the heart of the city.",
    },
  ],
};

export default contactData;
