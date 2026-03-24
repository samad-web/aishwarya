export const lawyerData = {
  name: "Aishwarya Sriramadesikan",
  title: "Advocate & Legal Consultant",
  tagline: "Where the law speaks, I ensure it speaks for you.",
  phone: "+91 98416 32775",
  email: "aishumathy@gmail.com",
  whatsapp: "919841632775",
  website: "https://lawgicstratum.com",
  organization: "Lawgicstratum",
  address: "Chennai, Tamil Nadu, India",
  linkedin: "https://linkedin.com/in/aishwaryasriramadesikan",
  instagram: "aishwarya_sriram",
  instagramUrl:
    "https://www.instagram.com/aishwarya_sriram?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",

  stats: [
    { label: "Years in Practice", value: 18, suffix: "+" },
    { label: "Cases Handled", value: 1200, suffix: "+" },
    { label: "Success Rate", value: 94, suffix: "%" },
  ],

  origin:
    "Driven by a deep-rooted passion for justice, Aishwarya Sriramadesikan chose the law not as a career but as a calling. With a sharp legal mind honed through years of rigorous practice, she has built a reputation for unwavering dedication to her clients and meticulous courtroom strategy across courts in Tamil Nadu and beyond.",

  about:
    "Today, Lawgicstratum stands as a trusted name in legal counsel — where strategy meets integrity. Aishwarya leads a focused practice built on one belief: every client deserves counsel that is not just competent, but courageous. Whether navigating complex corporate structures or representing families in critical disputes, the approach remains the same — meticulous preparation, fearless advocacy, and absolute transparency.",

  milestones: [
    { year: "2006", event: "Enrolled at Bar Council of Tamil Nadu" },
    { year: "2010", event: "Founded Lawgicstratum" },
    { year: "2015", event: "First landmark victory at Madras High Court" },
    { year: "2019", event: "Recognized among Top Corporate Lawyers in Chennai" },
    { year: "2023", event: "Expanded practice to NCLT & Arbitration tribunals" },
  ],

  practiceAreas: [
    {
      title: "Corporate & Startup Law",
      desc: "Entity formation, funding rounds, SEBI compliance & shareholder agreements",
    },
    {
      title: "Civil & Commercial Litigation",
      desc: "Property disputes, recovery suits, injunctions & appeals across courts",
    },
    {
      title: "Legal Advisory",
      desc: "Strategic counsel for businesses navigating regulatory landscapes",
    },
    {
      title: "Contract Drafting",
      desc: "NDAs, MOUs, service agreements & international trade contracts",
    },
    {
      title: "Dispute Resolution",
      desc: "Mediation, arbitration & tribunal representation for swift outcomes",
    },
    {
      title: "NCLT & Insolvency",
      desc: "IBC proceedings, corporate restructuring & creditor negotiations",
    },
  ],

  testimonials: [
    {
      quote:
        "Aishwarya didn't just win our case — she gave us back our peace of mind. Her calm confidence in the courtroom is something you have to witness.",
      author: "Anita Mehta",
      role: "CEO, Nexgen Infra",
    },
    {
      quote:
        "We were on the brink of losing everything. Lawgicstratum turned a hopeless situation into a landmark settlement in our favour.",
      author: "Dr. Vikram Rao",
      role: "Founder, MedTech Labs",
    },
    {
      quote:
        "Her understanding of corporate law is razor-sharp. She structured our Series B in a way that even our US counsel was impressed by.",
      author: "Priya Nair",
      role: "CTO, FinLeap India",
    },
    {
      quote:
        "Aishwarya treats every client like their case is the most important one. That kind of dedication is rare and invaluable.",
      author: "Sanjay Kulkarni",
      role: "Director, KBR Group",
    },
  ],

  courts: [
    "Supreme Court of India",
    "Madras High Court",
    "NCLT Chennai Bench",
    "District & Sessions Courts",
  ],
};

export function generateVCard(): string {
  const d = lawyerData;
  const nameParts = d.name.split(" ");
  const lastName = nameParts.pop() || "";
  const firstName = nameParts.join(" ");

  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${lastName};${firstName};;;`,
    `FN:${d.name}`,
    `ORG:${d.organization}`,
    `TITLE:${d.title}`,
    `TEL;TYPE=CELL:${d.phone}`,
    `EMAIL:${d.email}`,
    `ADR;TYPE=WORK:;;${d.address};;;;`,
    `URL:${d.website}`,
    "END:VCARD",
  ].join("\n");
}

export function downloadVCard() {
  const vcf = generateVCard();
  const blob = new Blob([vcf], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${lawyerData.name.replace(/\s+/g, "_")}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}
