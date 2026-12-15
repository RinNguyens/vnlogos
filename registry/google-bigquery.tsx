// Google BigQuery logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM2NjlkZjYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuNjc2IDEwLjU5NWgyLjA1MnY1LjI0NGE1LjkgNS45IDAgMCAxLTIuMDUyLTIuMDg4em0xOC4xNzkgMTAuODM2YS41MDQuNTA0IDAgMCAxIDAgLjcwOGwtMS43MTYgMS43MTZhLjUwNC41MDQgMCAwIDEtLjcwOCAwbC00LjI0OC00LjI0OC0uMDA3LS4wMDdjLS4wMi0uMDItLjAyOC0uMDQ1LS4wNDMtLjA2NmExMC43NCAxMC43NCAwIDAgMS02LjMzNCAyLjA2NUM0LjgzNSAyMS41OTkgMCAxNi43NjQgMCAxMC43OTlTNC44MzUgMCAxMC44IDBzMTAuNzk5IDQuODM1IDEwLjc5OSAxMC44YzAgMi4zNjktLjc3MiA0LjU1My0yLjA2NiA2LjMzMy4wMjUuMDE3LjA1Mi4wMjguMDc0LjA1em0tNS4wMjgtMTAuNjMyYTguMDE1IDguMDE1IDAgMSAwLTguMDI4IDguMDI4aC4wMjRhOC4wMTYgOC4wMTYgMCAwIDAgOC4wMDQtOC4wMjhtLTQuODYgNC45OGE2IDYgMCAwIDAgMi4wNC0yLjE4NHYtMS43NjRoLTIuMDR6bS00LjUuOTQ4cS42NjQuMDg1IDEuMzMyLjA3Mi42LjAzNyAxLjIgMFY3LjY5Mkg5LjQ2OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS42OCAxMC42aDIuMDV2NS4yNGE2IDYgMCAwIDEtMi4wNS0yLjA5em0xOC4xNyAxMC44M2EuNS41IDAgMCAxIDAgLjdsLTEuNzEgMS43M2EuNS41IDAgMCAxLS43IDBsLTQuMjYtNC4yNXYtLjAxbC0uMDUtLjA3YTEwLjcgMTAuNyAwIDAgMS02LjMzIDIuMDcgMTAuOCAxMC44IDAgMSAxIDguNzMtNC40N2wuMDguMDV6TTE4LjgzIDEwLjhhOC4wMiA4LjAyIDAgMSAwLTguMDMgOC4wM2guMDJhOCA4IDAgMCAwIDgtOC4wM20tNC44NSA0Ljk4QTYgNiAwIDAgMCAxNiAxMy42di0xLjc3aC0yLjA0em0tNC41Ljk1cS42Ni4wOCAxLjMzLjA3LjYuMDQgMS4yIDBWNy43SDkuNDd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
