// Ory logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDUxMSI+PHRpdGxlPk9yeTwvdGl0bGU+PHBhdGggZmlsbD0iIzRmNDZlNSIgZD0iTTEyOCAxMjcuNjk4Yy03MC43MDQgMC0xMjggNTcuMTYxLTEyOCAxMjcuNjk4czU3LjI5NiAxMjcuNjk4IDEyOCAxMjcuNjk4YzcwLjcwNiAwIDEyOC01Ny4xNiAxMjgtMTI3LjY5OHMtNTcuMjk0LTEyNy42OTgtMTI4LTEyNy42OThNMCAxMTEuNzM2VjYzLjg0OUwxMjggMGwxMjggNjMuODV2NDcuODg2bC0xMjgtNjMuODV6bTI1NiAyODcuMzJ2NDcuODg3bC0xMjggNjMuODUtMTI4LTYzLjg1di00Ny44ODZsMTI4IDYzLjg0OXoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgNmE2IDYgMCAxIDAgMCAxMiA2IDYgMCAwIDAgMC0xMm0tNi0uNzVWM2w2LTMgNiAzdjIuMjVsLTYtM3ptMTIgMTMuNVYyMWwtNiAzLTYtM3YtMi4yNWw2IDN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Ory, brand colour #4F46E5. */
export function OryLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Ory", style, ...props }: OryLogoProps) {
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

export default OryLogo;
