// Cachet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ZWQzMjEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTExLjc0Ni4yNTRDNS4yNjUuMjU0IDAgNS41MTkgMCAxMnM1LjI2NSAxMS43NDYgMTEuNzQ2IDExLjc0NlMyMy40OTIgMTguNDgxIDIzLjQ5MiAxMmMwLTEuNDQtLjI2LTIuODItLjczNC00LjA5N2wtLjI2NC0uNzA5LTEuMTE4IDEuMTE4LjEuMjg4Yy4zNzMgMS4wNjQuNTc1IDIuMjA3LjU3NSAzLjRhMTAuMjk3IDEwLjI5NyAwIDAgMS0xMC4zMDUgMTAuMzA1QTEwLjI5NyAxMC4yOTcgMCAwIDEgMS40NDEgMTIgMTAuMjk3IDEwLjI5NyAwIDAgMSAxMS43NDYgMS42OTVjMS44MTcgMCAzLjUyLjQ3IDUuMDAyIDEuMjkzbC4zMi4xNzggMS4wNTQtMS4wNTMtLjU1My0uMzE2QTExLjcgMTEuNyAwIDAgMCAxMS43NDYuMjU0TTIyLjk3Ljg0MSA5LjA1IDE0Ljc2MSA1LjMyOCAxMS4wNGwtMS4wMzEgMS4wMyA0Ljc1MiA0Ljc1M0wyNCAxLjg3MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNzQ2LjI1NEM1LjI2NS4yNTQgMCA1LjUxOSAwIDEyczUuMjY1IDExLjc0NiAxMS43NDYgMTEuNzQ2UzIzLjQ5MiAxOC40ODEgMjMuNDkyIDEyYzAtMS40NC0uMjYtMi44Mi0uNzM0LTQuMDk3bC0uMjY0LS43MDktMS4xMTggMS4xMTguMS4yODhjLjM3MyAxLjA2NC41NzUgMi4yMDcuNTc1IDMuNGExMC4yOTcgMTAuMjk3IDAgMCAxLTEwLjMwNSAxMC4zMDVBMTAuMjk3IDEwLjI5NyAwIDAgMSAxLjQ0MSAxMiAxMC4yOTcgMTAuMjk3IDAgMCAxIDExLjc0NiAxLjY5NWMxLjgxNyAwIDMuNTIuNDcgNS4wMDIgMS4yOTNsLjMyLjE3OCAxLjA1NC0xLjA1My0uNTUzLS4zMTZBMTEuNyAxMS43IDAgMCAwIDExLjc0Ni4yNTRNMjIuOTcuODQxIDkuMDUgMTQuNzYxIDUuMzI4IDExLjA0bC0xLjAzMSAxLjAzIDQuNzUyIDQuNzUzTDI0IDEuODcyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type CachetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Cachet, brand colour #7ED321. */
export function CachetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Cachet", style, ...props }: CachetLogoProps) {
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

export default CachetLogo;
