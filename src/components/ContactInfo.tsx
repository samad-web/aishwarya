import { Phone, Mail, MapPin } from "lucide-react";
import Section from "./Section";
import { lawyerData } from "@/lib/lawyer-data";

const ContactInfo = () => (
  <Section title="Contact">
    <div className="space-y-3">
      <a
        href={`tel:${lawyerData.phone}`}
        className="flex items-center gap-3 text-sm text-foreground font-sans hover:text-primary transition-colors"
      >
        <Phone className="w-4 h-4 text-primary" />
        {lawyerData.phone}
      </a>
      <a
        href={`mailto:${lawyerData.email}`}
        className="flex items-center gap-3 text-sm text-foreground font-sans hover:text-primary transition-colors"
      >
        <Mail className="w-4 h-4 text-primary" />
        {lawyerData.email}
      </a>
      <div className="flex items-start gap-3 text-sm text-foreground font-sans">
        <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
        {lawyerData.address}
      </div>
    </div>
  </Section>
);

export default ContactInfo;
