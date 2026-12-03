// Crystal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZD0iTTkzLjM2NSAwIDAgOTMuNzQxbDM0LjI1OCAxMjguMzc2TDE2My4wMTEgMjU2IDI1NiAxNjEuODgyIDIyMi4xMTcgMzUuMzg4ek02Ljc3NiA5NS4yNDdsMTI0Ljk4OC0zMi43NTQtMzQuMjU4IDEyNC42MTJ6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZD0iTTkzLjM2NSAwIDAgOTMuNzQxbDM0LjI1OCAxMjguMzc2TDE2My4wMTEgMjU2IDI1NiAxNjEuODgyIDIyMi4xMTcgMzUuMzg4ek02Ljc3NiA5NS4yNDdsMTI0Ljk4OC0zMi43NTQtMzQuMjU4IDEyNC42MTJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuOTY0IDE1LjI2Ni04LjY4NyA4LjY2OWMtLjAzNC4wMzUtLjA4Ni4wNTItLjEyMS4wMzVMMy4yOSAyMC43OWMtLjA1Mi0uMDE3LS4wODctLjA1Mi0uMDg3LS4wODZMLjAwNyA4Ljg1NmMtLjAxOC0uMDUzIDAtLjA4Ny4wMzUtLjEyMkw4LjcyOC4wNjVjLjAzNS0uMDM1LjA4Ny0uMDUyLjEyMS0uMDM1bDExLjg2NiAzLjE4Yy4wNTIuMDE3LjA4Ny4wNTIuMDg3LjA4NmwzLjE4IDExLjg0OGMuMDM0LjA1My4wMTYuMDg3LS4wMTguMTIybS0xMS42NC05LjQzM0wuNjY3IDguOTQzYy0uMDE3IDAtLjAzNS4wMzQtLjAxNy4wNTJsOC41MyA4LjUxMmMuMDE3LjAxNy4wNTIuMDE3LjA1Mi0uMDE3bDMuMTI3LTExLjY0Yy4wMTcgMC0uMDE4LS4wMzUtLjAzNS0uMDE3Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CrystalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Crystal, brand colour #000000. */
export function CrystalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Crystal", style, ...props }: CrystalLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default CrystalLogo;
