/**
 * Cascade Workshop design reminder: the brand symbol is an architectural roofline
 * in Cedar Ink and Roof Copper—simple, crisp, and confidently non-generic.
 */
import { business } from "@/data/site";

type LogoMarkProps = {
  light?: boolean;
  compact?: boolean;
  concept?: boolean;
};

export default function LogoMark({ light = false, compact = false, concept = false }: LogoMarkProps) {
  return (
    <a href="#home" className="brand-lockup" aria-label={`${business.name} home`}>
      <span className="brand-symbol" aria-hidden="true">
        <img
          src="/images/rr-concept-logo.png"
          alt=""
        />
      </span>
      {!compact && (
          <span className={`brand-name ${light ? "brand-name-light" : ""}`}>
            <span>Reasonable</span>
          <small>{concept ? "ROOFING LLC · CONCEPT BRAND" : "ROOFING LLC"}</small>
          </span>
      )}
    </a>
  );
}
