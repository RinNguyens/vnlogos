// Help Scout logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMxMCI+PHBhdGggZmlsbD0iIzEyOTJlZSIgZD0ibTE4LjQzMiAxODAuOTY5IDkwLjQ4NC05MC40ODVhNjMuNzIgNjMuNzIgMCAwIDAgMTguOTktNDUuNDI4QTY0LjI1IDY0LjI1IDAgMCAwIDEwOS40NzYgMEwxOC45OSA5MC40ODRBNjMuNzIgNjMuNzIgMCAwIDAgMCAxMzUuOTEzYzAgMTcuNjg3IDcuMDc1IDMzLjUxMiAxOC40MzIgNDUuMDU2bTIxOS4xMzYtNTIuODc2LTkwLjQ4NCA5MC40ODRhNjMuNzIgNjMuNzIgMCAwIDAtMTguOTkgNDUuNDI5IDY0LjI1IDY0LjI1IDAgMCAwIDE4LjQzMSA0NS4wNTZsOTAuNDg0LTkwLjQ4NUE2My43MiA2My43MiAwIDAgMCAyNTYgMTczLjE1YzAtMTcuNjg3LTcuMDc1LTMzLjUxMy0xOC40MzItNDUuMDU2bS0uNTU5LTM3LjQyMkE2My43MiA2My43MiAwIDAgMCAyNTYgNDUuMjQyIDY0LjI1IDY0LjI1IDAgMCAwIDIzNy41NjguMTg2TDE4Ljk5MSAyMTguNTc3QzcuMjYgMjMwLjMwNyAwIDI0Ni4zMiAwIDI2NC4xOTJhNjQuMjUgNjQuMjUgMCAwIDAgMTguNDMyIDQ1LjA1NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMy40OTcgMTQuMDQ0IDcuMDIyLTcuMDIxYTQuOTUgNC45NSAwIDAgMCAxLjQ3NC0zLjUyNkE1IDUgMCAwIDAgMTAuNTYzIDBMMy41NCA3LjAyNGE0Ljk1IDQuOTUgMCAwIDAtMS40NzMgMy41MjVjMCAxLjM3My41NSAyLjYgMS40MyAzLjQ5NnptMTcuMDA3LTQuMTAzLTcuMDIzIDcuMDIyYTQuOTUgNC45NSAwIDAgMC0xLjQ3MyAzLjUyNWMwIDEuMzYuNTUgMi42MDEgMS40MyAzLjQ5N2w3LjAyMi03LjAyMmE0Ljk0IDQuOTQgMCAwIDAgMS40NzQtMy41MjZjMC0xLjM3My0uNTUtMi42LTEuNDMtMy40OTZtLS4wNDQtMi45MDRhNC45NCA0Ljk0IDAgMCAwIDEuNDc0LTMuNTI1YzAtMS4zNi0uNTUtMi42LTEuNDMtMy40OTdMMy41NCAxNi45NjVBNC45ODYgNC45ODYgMCAwIDAgMy40OTcgMjRaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HelpscoutLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Help Scout, brand colour #1292EE. */
export function HelpscoutLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Help Scout", style, ...props }: HelpscoutLogoProps) {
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

export default HelpscoutLogo;
