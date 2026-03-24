import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Copy, Check, Globe, Landmark } from "lucide-react";
import { lawyerData } from "@/lib/lawyer-data";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className="ml-auto p-1.5 rounded-lg hover:bg-primary/10 transition-all shrink-0 active:scale-90"
      aria-label="Copy"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-600" />
      ) : (
        <Copy className="w-3.5 h-3.5 text-muted-foreground/60" />
      )}
    </button>
  );
}

const contactItems = [
  {
    icon: Phone,
    href: `tel:${lawyerData.phone}`,
    text: lawyerData.phone,
    copyable: true,
  },
  {
    icon: Mail,
    href: `mailto:${lawyerData.email}`,
    text: lawyerData.email,
    copyable: true,
  },
  {
    icon: Globe,
    href: lawyerData.website,
    text: "lawgicstratum.com",
    copyable: false,
  },
  {
    icon: MapPin,
    href: undefined,
    text: lawyerData.address,
    copyable: false,
  },
];

const ContactInfo = () => (
  <motion.section
    initial={{ y: 30, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
    className="px-6 py-10"
  >
    <h2 className="text-lg font-serif font-semibold text-foreground mb-1 tracking-tight">
      Get in Touch
    </h2>
    <div className="w-8 h-0.5 bg-primary/40 rounded-full mb-5" />

    <div className="space-y-2.5">
      {contactItems.map(({ icon: Icon, href, text, copyable }) => {
        const inner = (
          <>
            <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
              <Icon className="w-[18px] h-[18px] text-primary" />
            </div>
            <span className="text-[13px] text-foreground font-sans leading-snug truncate">
              {text}
            </span>
            {copyable && <CopyButton text={text} />}
          </>
        );

        return href ? (
          <a
            key={text}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/60 hover:border-primary/20 transition-colors"
          >
            {inner}
          </a>
        ) : (
          <div
            key={text}
            className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/60"
          >
            {inner}
          </div>
        );
      })}
    </div>

    {/* Courts practiced */}
    <div className="mt-7">
      <div className="flex items-center gap-2 mb-3">
        <Landmark className="w-3.5 h-3.5 text-primary/60" />
        <span className="text-[10px] font-sans font-semibold tracking-[0.2em] uppercase text-muted-foreground">
          Courts of Practice
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {lawyerData.courts.map((court) => (
          <span
            key={court}
            className="text-[10px] font-sans font-medium px-3 py-1.5 rounded-full bg-olive-dark/5 text-foreground/70 border border-border/50"
          >
            {court}
          </span>
        ))}
      </div>
    </div>
  </motion.section>
);

export default ContactInfo;
