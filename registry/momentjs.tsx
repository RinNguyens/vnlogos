// Moment.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjMzc2NjYwIiBkPSJNMTI4IDI1NmM3MC42OTIgMCAxMjgtNTcuMzA4IDEyOC0xMjhTMTk4LjY5MiAwIDEyOCAwIDAgNTcuMzA4IDAgMTI4czU3LjMwOCAxMjggMTI4IDEyOG0wLTE5LjJjLTYwLjA4OSAwLTEwOC44LTQ4LjcxMS0xMDguOC0xMDguOFM2Ny45MTEgMTkuMiAxMjggMTkuMiAyMzYuOCA2Ny45MTEgMjM2LjggMTI4IDE4OC4wODkgMjM2LjggMTI4IDIzNi44Ii8+PHBhdGggZmlsbD0iIzUyOTk5MCIgZD0iTTEyOCAyMzAuNGM1Ni41NTQgMCAxMDIuNC00NS44NDYgMTAyLjQtMTAyLjRTMTg0LjU1NCAyNS42IDEyOCAyNS42IDI1LjYgNzEuNDQ2IDI1LjYgMTI4IDcxLjQ0NiAyMzAuNCAxMjggMjMwLjRNMTI4IDMyYy0zLjUzNSAwLTYuNCAyLjg4LTYuNCA2LjQ0NFYxMjEuNkg3Ni43ODFBNi4zNzUgNi4zNzUgMCAwIDAgNzAuNCAxMjhjMCAzLjUzNSAyLjkxNiA2LjQgNi4zNyA2LjRoNTcuNjNWMzguNDA2QTYuMzg3IDYuMzg3IDAgMCAwIDEyOCAzMiIvPjwvZz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGcgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMjggMjU2YzcwLjY5MiAwIDEyOC01Ny4zMDggMTI4LTEyOFMxOTguNjkyIDAgMTI4IDAgMCA1Ny4zMDggMCAxMjhzNTcuMzA4IDEyOCAxMjggMTI4bTAtMTkuMmMtNjAuMDg5IDAtMTA4LjgtNDguNzExLTEwOC44LTEwOC44UzY3LjkxMSAxOS4yIDEyOCAxOS4yIDIzNi44IDY3LjkxMSAyMzYuOCAxMjggMTg4LjA4OSAyMzYuOCAxMjggMjM2LjgiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMjggMjMwLjRjNTYuNTU0IDAgMTAyLjQtNDUuODQ2IDEwMi40LTEwMi40UzE4NC41NTQgMjUuNiAxMjggMjUuNiAyNS42IDcxLjQ0NiAyNS42IDEyOCA3MS40NDYgMjMwLjQgMTI4IDIzMC40TTEyOCAzMmMtMy41MzUgMC02LjQgMi44OC02LjQgNi40NDRWMTIxLjZINzYuNzgxQTYuMzc1IDYuMzc1IDAgMCAwIDcwLjQgMTI4YzAgMy41MzUgMi45MTYgNi40IDYuMzcgNi40aDU3LjYzVjM4LjQwNkE2LjM4NyA2LjM4NyAwIDAgMCAxMjggMzIiLz48L2c+PC9zdmc+Cg==\") center / contain no-repeat";

export type MomentjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Moment.js, brand colour #376660. */
export function MomentjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Moment.js", style, ...props }: MomentjsLogoProps) {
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

export default MomentjsLogo;
