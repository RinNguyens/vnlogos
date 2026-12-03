// PagerDuty logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDM3MiI+PHRpdGxlPlBhZ2VyRHV0eTwvdGl0bGU+PHBhdGggZmlsbD0iIzA2YWMzOCIgZD0iTTU0LjU1NCAyNzIuNTU3djk4LjkxOUgwdi05OC45MTl6TTEwOS4wNDcuMDAxYzQ2Ljc0NS4wNTEgNjcuMDA1IDIuNzAzIDk1Ljc5NSAxOC4yNTRDMjM2LjQ3MSAzNS4yMzcgMjU2IDY4Ljk4OCAyNTYgMTExLjAxOGMwIDM5LjA1OC0xNS45MiA3Mi44MS00Ni40ODggOTIuOTc1LTI4LjAyIDE4LjY4LTU5Ljg2IDIxLjIyOC0xMDIuMzE1IDIxLjIyOEgwVjBabTguNzM5IDQ3Ljc1My0xLjY3My4wMDctNjEuNTYuNDI1djEyOS45MWg2NS4xNjhjNDUuNjM5IDAgODAuNDUxLTE4LjI1NSA4MC40NTEtNjYuNDQgMC00NC43OS0yOC4wMi02NC4zMi04NC4wNi02My44OTVaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuOTY1IDEuMThDMTUuMDg1LjE2NCAxMy43NjkgMCAxMC42ODMgMEgzLjczdjE0LjU1aDYuOTI2YzIuNzQzIDAgNC44LS4xNjQgNi42MS0xLjM3IDEuOTc1LTEuMzAzIDMuMDA0LTMuNDg0IDMuMDA0LTYuMDA3IDAtMi43MTYtMS4yNjItNC44OTYtMy4zMDUtNS45OTR6bS01LjUgMTAuMzI2aC00LjIxVjMuMTEzbDMuOTc3LS4wMjdjMy42Mi0uMDI4IDUuNDMgMS4yMzQgNS40MyA0LjEyOCAwIDMuMTEzLTIuMjQ4IDQuMjkyLTUuMTk3IDQuMjkyTTMuNzMgMTcuNjFoMy41MjVWMjRIMy43M1oiLz48L3N2Zz4K\") center / contain no-repeat";

export type PagerdutyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PagerDuty, brand colour #06AC38. */
export function PagerdutyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PagerDuty", style, ...props }: PagerdutyLogoProps) {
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

export default PagerdutyLogo;
