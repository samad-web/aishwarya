import Section from "./Section";
import { lawyerData } from "@/lib/lawyer-data";

const PracticeAreas = () => (
  <Section title="Practice Areas">
    <div className="flex flex-wrap gap-2">
      {lawyerData.practiceAreas.map((area) => (
        <span
          key={area}
          className="inline-block px-4 py-2 text-xs font-sans font-medium rounded-xl bg-secondary text-secondary-foreground border border-border"
        >
          {area}
        </span>
      ))}
    </div>
  </Section>
);

export default PracticeAreas;
