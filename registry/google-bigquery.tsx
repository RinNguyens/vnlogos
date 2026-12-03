// Google BigQuery logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NjlkZjYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuNjc2IDEwLjU5NWgyLjA1MnY1LjI0NGE1LjkgNS45IDAgMCAxLTIuMDUyLTIuMDg4em0xOC4xNzkgMTAuODM2YS41MDQuNTA0IDAgMCAxIDAgLjcwOGwtMS43MTYgMS43MTZhLjUwNC41MDQgMCAwIDEtLjcwOCAwbC00LjI0OC00LjI0OC0uMDA3LS4wMDdjLS4wMi0uMDItLjAyOC0uMDQ1LS4wNDMtLjA2NmExMC43NCAxMC43NCAwIDAgMS02LjMzNCAyLjA2NUM0LjgzNSAyMS41OTkgMCAxNi43NjQgMCAxMC43OTlTNC44MzUgMCAxMC44IDBzMTAuNzk5IDQuODM1IDEwLjc5OSAxMC44YzAgMi4zNjktLjc3MiA0LjU1My0yLjA2NiA2LjMzMy4wMjUuMDE3LjA1Mi4wMjguMDc0LjA1em0tNS4wMjgtMTAuNjMyYTguMDE1IDguMDE1IDAgMSAwLTguMDI4IDguMDI4aC4wMjRhOC4wMTYgOC4wMTYgMCAwIDAgOC4wMDQtOC4wMjhtLTQuODYgNC45OGE2IDYgMCAwIDAgMi4wNC0yLjE4NHYtMS43NjRoLTIuMDR6bS00LjUuOTQ4cS42NjQuMDg1IDEuMzMyLjA3Mi42LjAzNyAxLjIgMFY3LjY5Mkg5LjQ2OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS42NzYgMTAuNTk1aDIuMDUydjUuMjQ0YTUuOSA1LjkgMCAwIDEtMi4wNTItMi4wODh6bTE4LjE3OSAxMC44MzZhLjUwNC41MDQgMCAwIDEgMCAuNzA4bC0xLjcxNiAxLjcxNmEuNTA0LjUwNCAwIDAgMS0uNzA4IDBsLTQuMjQ4LTQuMjQ4LS4wMDctLjAwN2MtLjAyLS4wMi0uMDI4LS4wNDUtLjA0My0uMDY2YTEwLjc0IDEwLjc0IDAgMCAxLTYuMzM0IDIuMDY1QzQuODM1IDIxLjU5OSAwIDE2Ljc2NCAwIDEwLjc5OVM0LjgzNSAwIDEwLjggMHMxMC43OTkgNC44MzUgMTAuNzk5IDEwLjhjMCAyLjM2OS0uNzcyIDQuNTUzLTIuMDY2IDYuMzMzLjAyNS4wMTcuMDUyLjAyOC4wNzQuMDV6bS01LjAyOC0xMC42MzJhOC4wMTUgOC4wMTUgMCAxIDAtOC4wMjggOC4wMjhoLjAyNGE4LjAxNiA4LjAxNiAwIDAgMCA4LjAwNC04LjAyOG0tNC44NiA0Ljk4YTYgNiAwIDAgMCAyLjA0LTIuMTg0di0xLjc2NGgtMi4wNHptLTQuNS45NDhxLjY2NC4wODUgMS4zMzIuMDcyLjYuMDM3IDEuMiAwVjcuNjkySDkuNDY4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GoogleBigqueryLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google BigQuery, brand colour #669DF6. */
export function GoogleBigqueryLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google BigQuery", style, ...props }: GoogleBigqueryLogoProps) {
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

export default GoogleBigqueryLogo;
