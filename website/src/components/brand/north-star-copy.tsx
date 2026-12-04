import { familyLineText, showFamilyLine } from "@/content/pending";
import { northStar } from "@/lib/site-data";

export function NorthStarCopy({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Heading = headingAs;

  return (
    <div className="max-w-3xl">
      <Heading className="text-3xl font-semibold leading-tight text-white md:text-5xl">{northStar.heading}</Heading>
      <p className="mt-6 text-lg leading-8 text-slate-200">{northStar.statement}</p>
      <p className="mt-6 text-base leading-8 text-slate-300">
        {northStar.why}
        {showFamilyLine && familyLineText ? ` ${familyLineText}` : ""}
      </p>
      <p className="mt-6 text-base leading-8 text-slate-300">{northStar.how}</p>
    </div>
  );
}
