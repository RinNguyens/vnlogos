// Rocky Linux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJvY2t5IExpbnV4PC90aXRsZT48cGF0aCBmaWxsPSIjMTBiOTgxIiBkPSJNMjQ4Ljg3NyAxNzAuMjFDMjUzLjQ5MiAxNTYuOTk2IDI1NiAxNDIuNzkgMjU2IDEyOCAyNTYgNTcuMzA3IDE5OC42OTIgMCAxMjggMFMwIDU3LjMwNyAwIDEyOGMwIDM0Ljk3OSAxNC4wMyA2Ni42ODEgMzYuNzcgODkuNzg0bDEyOS44NC0xMjkuODRMMTk4LjY2OCAxMjB6bS0yMy4zODEgNDAuNzMtNTguODg1LTU4Ljg4NC05Mi4yMTQgOTIuMjEzQzkwLjcwMyAyNTEuOCAxMDguODYgMjU2IDEyOCAyNTZjMzkuMDUgMCA3NC4wMTktMTcuNDg4IDk3LjQ5Ni00NS4wNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJvY2t5IExpbnV4PC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yNDguODc3IDE3MC4yMUMyNTMuNDkyIDE1Ni45OTYgMjU2IDE0Mi43OSAyNTYgMTI4IDI1NiA1Ny4zMDcgMTk4LjY5MiAwIDEyOCAwUzAgNTcuMzA3IDAgMTI4YzAgMzQuOTc5IDE0LjAzIDY2LjY4MSAzNi43NyA4OS43ODRsMTI5Ljg0LTEyOS44NEwxOTguNjY4IDEyMHptLTIzLjM4MSA0MC43My01OC44ODUtNTguODg0LTkyLjIxNCA5Mi4yMTNDOTAuNzAzIDI1MS44IDEwOC44NiAyNTYgMTI4IDI1NmMzOS4wNSAwIDc0LjAxOS0xNy40ODggOTcuNDk2LTQ1LjA2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type RockyLinuxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Rocky Linux, brand colour #10B981. */
export function RockyLinuxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Rocky Linux", style, ...props }: RockyLinuxLogoProps) {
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

export default RockyLinuxLogo;
