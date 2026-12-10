// Passport logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMyMCI+PHBhdGggZmlsbD0iI2Q2ZmYwMCIgZD0iTTEyOCAwQzU3LjI4IDAgMCA1Ny4yOCAwIDEyOGg2NGMwLTM1LjMyOCAyOC42NzItNjQgNjQtNjR6Ii8+PHBhdGggZmlsbD0iIzM0ZTI3YSIgZD0iTTI1NiAxMjhDMjU2IDU3LjI4IDE5OC43MiAwIDEyOCAwdjY0YzM1LjMyOCAwIDY0IDI4LjY3MiA2NCA2NHoiLz48cGF0aCBmaWxsPSIjMDBiOWYxIiBkPSJNMTI4IDI1NmM3MC43MiAwIDEyOC01Ny4yOCAxMjgtMTI4aC02NGMwIDM1LjMyOC0yOC42NzIgNjQtNjQgNjR6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTY0IDI1NlYxMjhIMHYxOTJoMTI4di02NHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuODc1IDBBOS42IDkuNiAwIDAgMCAyLjQgOS40NzVoNC44QTQuODEgNC44MSAwIDAgMSAxMS44NzUgNC44em0uMjUgMHY0LjhBNC44MSA0LjgxIDAgMCAxIDE2LjggOS40NzVoNC44QTkuNiA5LjYgMCAwIDAgMTIuMTI1IDBNMi40IDkuNzI1VjI0SDEydi00LjhINy4yVjkuNzI0em05LjYgOS40NzRhOS42IDkuNiAwIDAgMCA5LjYtOS40NzRoLTQuOEE0LjgwNyA0LjgwNyAwIDAgMSAxMiAxNC40eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PassportLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Passport, brand colour #34E27A. */
export function PassportLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Passport", style, ...props }: PassportLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default PassportLogo;
