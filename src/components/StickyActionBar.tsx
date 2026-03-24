import { Download, Phone, MessageCircle, Mail, Instagram } from "lucide-react";
import { lawyerData, downloadVCard } from "@/lib/lawyer-data";
import { motion } from "framer-motion";
import { toast } from "sonner";

const handleSave = () => {
  downloadVCard();
  toast.success("Contact Saved Successfully", { duration: 2500 });
};

const quickActions = [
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
    label: "Follow",
    onClick: () =>
      window.open(lawyerData.instagramUrl, "_blank"),
  },
];

const StickyActionBar = () => (
  <motion.div
    initial={{ y: 80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay: 0.9, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="fixed bottom-4 left-3 right-3 z-50 max-w-lg mx-auto"
  >
    <div className="bg-card/95 backdrop-blur-xl border border-border/80 rounded-[22px] shadow-elevated px-4 py-3 flex flex-col gap-2.5">
      {/* Save Contact CTA */}
      <motion.button
        onClick={handleSave}
        whileTap={{ scale: 0.97 }}
        className="flex items-center justify-center gap-2.5 w-full py-3 rounded-[14px] bg-olive-dark text-white font-sans font-semibold text-[13px] tracking-wide shadow-md active:shadow-sm transition-shadow"
      >
        <Download className="w-4.5 h-4.5" />
        Save Contact
      </motion.button>

      {/* Quick action pills — on-theme */}
      <div className="flex justify-between gap-2">
        {quickActions.map(({ icon: Icon, label, onClick }) => (
          <motion.button
            key={label}
            onClick={onClick}
            whileTap={{ scale: 0.88 }}
            className="flex-1 flex flex-col items-center gap-1 group"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/8 group-hover:bg-primary/15 group-active:bg-primary/20 flex items-center justify-center transition-colors duration-200">
              <Icon className="w-[18px] h-[18px] text-primary/70 group-hover:text-primary transition-colors duration-200" />
            </div>
            <span className="text-[9px] font-sans font-semibold text-muted-foreground">
              {label}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  </motion.div>
);

export default StickyActionBar;
