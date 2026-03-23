export const lawyerData = {
  name: "Rajesh K. Sharma",
  title: "Advocate & Legal Consultant",
  tagline: "Delivering Justice with Precision & Integrity",
  phone: "+91 98765 43210",
  email: "rajesh.sharma@sharmalegal.in",
  whatsapp: "919876543210",
  website: "https://sharmalegal.in",
  organization: "Sharma & Associates",
  address: "312, Legal Chambers, MG Road, Mumbai 400001",
  linkedin: "https://linkedin.com/in/rajeshsharma",
  instagram: "rajeshsharma.law",
  origin:
    "With over 18 years of distinguished practice across High Courts and District Courts, Rajesh K. Sharma has built a reputation for unwavering commitment to his clients and meticulous legal strategy.",
  about:
    "A trusted name in corporate law and civil litigation, Mr. Sharma combines deep legal expertise with a client-first philosophy. His practice is built on the pillars of integrity, precision, and results — ensuring every client receives counsel of the highest caliber.",
  practiceAreas: [
    "Corporate & Startup Legal Services",
    "Civil and Commercial Litigations",
    "Legal Advisory and Consultations",
    "Contract and Legal Documentation",
    "Dispute Resolution and Litigations",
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
