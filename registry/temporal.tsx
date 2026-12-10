// Temporal logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjIwNiA3Ljc5NEMxNS42NCAzLjU0NiAxNC4yMDQgMCAxMiAwUzguMzYxIDMuNTQ2IDcuNzk0IDcuNzk0QzMuNTQ2IDguMzYgMCA5Ljc5NiAwIDEyczMuNTQ2IDMuNjM5IDcuNzk0IDQuMjA2QzguMzYgMjAuNDUzIDkuNzk2IDI0IDEyIDI0czMuNjM5LTMuNTQ2IDQuMjA2LTcuNzk0QzIwLjQ1NCAxNS42NCAyNCAxNC4yMDQgMjQgMTJzLTMuNTQ3LTMuNjQtNy43OTQtNC4yMDZtLTguNTUgNy4xNzRjLTQuMDY5LS41ODctNi40NC0xLjkzMi02LjQ0LTIuOTY5czIuMzcyLTIuMzgxIDYuNDQtMi45NjljLS4wOS45OC0uMTM3IDEuOTgtLjEzNyAyLjk3cy4wNDcgMS45OS4xMzcgMi45NjhNMTIgMS4yMTVjMS4wMzYgMCAyLjM4MSAyLjM3MiAyLjk2OSA2LjQ0YTMyLjcgMzIuNyAwIDAgMC01LjkzOCAwYy41ODctNC4wNjggMS45MzItNi40NCAyLjk2OS02LjQ0bTQuMzQ0IDEzLjc1M2MtLjIuMDMtMS4wMjIuMTI2LTEuMjMuMTQ2YTU3IDU3IDAgMCAxLS4xNDUgMS4yM2MtLjU4OCA0LjA2OC0xLjkzMyA2LjQ0LTIuOTcgNi40NC0xLjAzNiAwLTIuMzgtMi4zNzItMi45NjgtNi40NC0uMDMtLjItLjEyNi0xLjAyMi0uMTQ3LTEuMjNhMzIgMzIgMCAwIDEgMC02LjIzIDMxLjggMzEuOCAwIDAgMSA3LjQ2LjE0NmM0LjA2OC41ODcgNi40NDIgMS45MzMgNi40NDIgMi45NjktLjAwMSAxLjAzNi0yLjM3NCAyLjM4Mi02LjQ0MiAyLjk3eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE2LjIwNiA3Ljc5NEMxNS42NCAzLjU0NiAxNC4yMDQgMCAxMiAwUzguMzYxIDMuNTQ2IDcuNzk0IDcuNzk0QzMuNTQ2IDguMzYgMCA5Ljc5NiAwIDEyczMuNTQ2IDMuNjM5IDcuNzk0IDQuMjA2QzguMzYgMjAuNDUzIDkuNzk2IDI0IDEyIDI0czMuNjM5LTMuNTQ2IDQuMjA2LTcuNzk0QzIwLjQ1NCAxNS42NCAyNCAxNC4yMDQgMjQgMTJzLTMuNTQ3LTMuNjQtNy43OTQtNC4yMDZtLTguNTUgNy4xNzRjLTQuMDY5LS41ODctNi40NC0xLjkzMi02LjQ0LTIuOTY5czIuMzcyLTIuMzgxIDYuNDQtMi45NjljLS4wOS45OC0uMTM3IDEuOTgtLjEzNyAyLjk3cy4wNDcgMS45OS4xMzcgMi45NjhNMTIgMS4yMTVjMS4wMzYgMCAyLjM4MSAyLjM3MiAyLjk2OSA2LjQ0YTMyLjcgMzIuNyAwIDAgMC01LjkzOCAwYy41ODctNC4wNjggMS45MzItNi40NCAyLjk2OS02LjQ0bTQuMzQ0IDEzLjc1M2MtLjIuMDMtMS4wMjIuMTI2LTEuMjMuMTQ2YTU3IDU3IDAgMCAxLS4xNDUgMS4yM2MtLjU4OCA0LjA2OC0xLjkzMyA2LjQ0LTIuOTcgNi40NC0xLjAzNiAwLTIuMzgtMi4zNzItMi45NjgtNi40NC0uMDMtLjItLjEyNi0xLjAyMi0uMTQ3LTEuMjNhMzIgMzIgMCAwIDEgMC02LjIzIDMxLjggMzEuOCAwIDAgMSA3LjQ2LjE0NmM0LjA2OC41ODcgNi40NDIgMS45MzMgNi40NDIgMi45NjktLjAwMSAxLjAzNi0yLjM3NCAyLjM4Mi02LjQ0MiAyLjk3eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTYuMjA2IDcuNzk0QzE1LjY0IDMuNTQ2IDE0LjIwNCAwIDEyIDBTOC4zNjEgMy41NDYgNy43OTQgNy43OTRDMy41NDYgOC4zNiAwIDkuNzk2IDAgMTJzMy41NDYgMy42MzkgNy43OTQgNC4yMDZDOC4zNiAyMC40NTMgOS43OTYgMjQgMTIgMjRzMy42MzktMy41NDYgNC4yMDYtNy43OTRDMjAuNDU0IDE1LjY0IDI0IDE0LjIwNCAyNCAxMnMtMy41NDctMy42NC03Ljc5NC00LjIwNm0tOC41NSA3LjE3NGMtNC4wNjktLjU4Ny02LjQ0LTEuOTMyLTYuNDQtMi45NjlzMi4zNzItMi4zODEgNi40NC0yLjk2OWMtLjA5Ljk4LS4xMzcgMS45OC0uMTM3IDIuOTdzLjA0NyAxLjk5LjEzNyAyLjk2OE0xMiAxLjIxNWMxLjAzNiAwIDIuMzgxIDIuMzcyIDIuOTY5IDYuNDRhMzIuNyAzMi43IDAgMCAwLTUuOTM4IDBjLjU4Ny00LjA2OCAxLjkzMi02LjQ0IDIuOTY5LTYuNDRtNC4zNDQgMTMuNzUzYy0uMi4wMy0xLjAyMi4xMjYtMS4yMy4xNDZhNTcgNTcgMCAwIDEtLjE0NSAxLjIzYy0uNTg4IDQuMDY4LTEuOTMzIDYuNDQtMi45NyA2LjQ0LTEuMDM2IDAtMi4zOC0yLjM3Mi0yLjk2OC02LjQ0LS4wMy0uMi0uMTI2LTEuMDIyLS4xNDctMS4yM2EzMiAzMiAwIDAgMSAwLTYuMjMgMzEuOCAzMS44IDAgMCAxIDcuNDYuMTQ2YzQuMDY4LjU4NyA2LjQ0MiAxLjkzMyA2LjQ0MiAyLjk2OS0uMDAxIDEuMDM2LTIuMzc0IDIuMzgyLTYuNDQyIDIuOTd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TemporalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Temporal, brand colour #000000. */
export function TemporalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Temporal", style, ...props }: TemporalLogoProps) {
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

export default TemporalLogo;
