// FastAPI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkZhc3RBUEk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDk2ODgiIGQ9Ik0xMjggMEM1Ny4zMyAwIDAgNTcuMzMgMCAxMjhzNTcuMzMgMTI4IDEyOCAxMjggMTI4LTU3LjMzIDEyOC0xMjhTMTk4LjY3IDAgMTI4IDBtLTYuNjcgMjMwLjYwNXYtODAuMjg4SDc2LjY5OWw2NC4xMjgtMTI0LjkyMnY4MC4yODhoNDIuOTY2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgLjAzOWMtNi42MjcgMC0xMiA1LjM1NC0xMiAxMS45Ni0uMDAxIDYuNjA2IDUuMzcyIDExLjk2MyAxMiAxMS45NjJTMjQuMDAxIDE4LjYwNSAyNCAxMiAxOC42MjcuMDM5IDEyIC4wMzltLS44MjkgNS40MTVoNy41NWwtNy41OCA1LjMyOWg1LjE4Mkw1LjI4IDE4LjU0M2w1Ljg5MS0xMy4wODgiLz48L3N2Zz4K\") center / contain no-repeat";

export type FastapiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** FastAPI, brand colour #009688. */
export function FastapiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "FastAPI", style, ...props }: FastapiLogoProps) {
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

export default FastapiLogo;
