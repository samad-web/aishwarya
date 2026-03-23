import { Download, Phone, MessageCircle, Mail, Instagram } from "lucide-react";
import { lawyerData, downloadVCard } from "@/lib/lawyer-data";
import { motion } from "framer-motion";

const actions = [
  {
    icon: Download,
    label: "Save",
    onClick: () => downloadVCard(),
  },
  {
    icon: Phone,
    label: "Call",
    onClick: () => window.open(`tel:${lawyerData.phone}`),
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    onClick: () =>
      window.open(`https://wa.me/${lawyerData.whatsapp}`, "_blank"),
  },
  {
    icon: Mail,
    label: "Email",
    onClick: () => window.open(`mailto:${lawyerData.email}`),
  },
  {
    icon: Instagram,
    label: "Instagram",
    onClick: () => window.open(`https://instagram.com/${lawyerData.instagram}`, "_blank"),
  },
];

const StickyActionBar = () => (
  <motion.div
    initial={{ y: 60, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.8, duration: 0.4 }}
    className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-t border-border shadow-elevated"
  >
    <div className="max-w-lg mx-auto flex justify-around py-3 px-4">
      {actions.map(({ icon: Icon, label, onClick }) => (
        <button
          key={label}
          onClick={onClick}
          className="flex flex-col items-center gap-1 text-foreground hover:text-primary transition-colors active:scale-95"
        >
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <span className="text-[10px] font-sans font-medium">{label}</span>
        </button>
      ))}
    </div>
  </motion.div>
);

export default StickyActionBar;
