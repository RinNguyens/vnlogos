// DatoCMS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU5Ij48dGl0bGU+U2hhcGU8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZGF0b2Ntcy1hIiB4MT0iMCUiIHgyPSIxMDAlIiB5MT0iNDkuOTk5JSIgeTI9IjQ5Ljk5OSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZjU5M2QiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZjc3NTEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2RhdG9jbXMtYSkiIGQ9Ik0xMjguMDAyLjY1M0gwdjI1Ny42NDZoMTI4LjAwMmM2NC4wMTcgMCAxMjcuOTk4LTU3LjY4IDEyNy45OTgtMTI4LjgwNUMyNTYgNTguMzY4IDE5Mi4wMTkuNjUzIDEyOC4wMDIuNjUzbTAgMTg3LjM2Yy0zMi4zMy0uMDEzLTU4LjUyOC0yNi4yMzEtNTguNTE2LTU4LjU2czI2LjIzLTU4LjUyOSA1OC41NTktNTguNTE3YzMyLjMzLjAxMSA1OC41MjkgMjYuMjI4IDU4LjUxOCA1OC41NThhNTguNTIgNTguNTIgMCAwIDEtNTguNTYxIDU4LjUxOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEguMDc2djI0SDEyYzUuOTY0IDAgMTEuOTI0LTUuMzczIDExLjkyNC0xMS45OThDMjMuOTI0IDUuMzc2IDE3Ljk2MyAwIDEyIDBtMCAxNy40NTNhNS40NTMgNS40NTMgMCAxIDEgNS40NTUtNS40NTFBNS40NSA1LjQ1IDAgMCAxIDEyIDE3LjQ1MnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type DatocmsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** DatoCMS, brand colour #FF7751. */
export function DatocmsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "DatoCMS", style, ...props }: DatocmsLogoProps) {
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

export default DatocmsLogo;
