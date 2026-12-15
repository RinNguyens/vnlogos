// Medusa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NyI+PHRpdGxlPk1lZHVzYTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJtZWR1c2EtYSIgeDE9Ii02Ni43JSIgeDI9IjEwOC42MyUiIHkxPSI4MS44NyUiIHkyPSIzNC40MiUiPjxzdG9wIG9mZnNldD0iMjYuNTYlIiBzdG9wLWNvbG9yPSIjNTkyZWUxIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjYjgzNmQ5Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNtZWR1c2EtYSkiIGQ9Ik0yMjMuNTIgNDQuODIgMTYxLjE3IDguODVhNjUuNiA2NS42IDAgMCAwLTY1Ljc5IDBMMzIuNzUgNDQuODJBNjYuNSA2Ni41IDAgMCAwIDAgMTAxLjgxdjcyLjIzYTY2LjEgNjYuMSAwIDAgMCAzMi43NSA1Ni45OEw5NS4xIDI2Ny4zYTY1LjYgNjUuNiAwIDAgMCA2NS43OSAwbDYyLjM0LTM2LjI3YTY1LjUgNjUuNSAwIDAgMCAzMi43NS01Ni45OHYtNzIuMjNjLjU4LTIzLjMyLTEyLjA2LTQ1LjE5LTMyLjQ2LTU2Ljk5bS05NS4zOSAxNTcuNDNjLTM1LjMzIDAtNjQuMDYtMjguNzgtNjQuMDYtNjQuMThTOTIuOCA3My45IDEyOC4xMyA3My45YzM1LjM0IDAgNjQuMzYgMjguNzggNjQuMzYgNjQuMThzLTI4LjczIDY0LjE4LTY0LjM2IDY0LjE4Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NyI+PHRpdGxlPk1lZHVzYTwvdGl0bGU+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJtZWR1c2EtYSIgeDE9Ii02Ni43JSIgeDI9IjEwOC42MyUiIHkxPSI4MS44NyUiIHkyPSIzNC40MiUiPjxzdG9wIG9mZnNldD0iMjYuNTYlIiBzdG9wLWNvbG9yPSIjNjQzYmUzIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjYjgzNmQ5Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNtZWR1c2EtYSkiIGQ9Ik0yMjMuNTIgNDQuODIgMTYxLjE3IDguODVhNjUuNiA2NS42IDAgMCAwLTY1Ljc5IDBMMzIuNzUgNDQuODJBNjYuNSA2Ni41IDAgMCAwIDAgMTAxLjgxdjcyLjIzYTY2LjEgNjYuMSAwIDAgMCAzMi43NSA1Ni45OEw5NS4xIDI2Ny4zYTY1LjYgNjUuNiAwIDAgMCA2NS43OSAwbDYyLjM0LTM2LjI3YTY1LjUgNjUuNSAwIDAgMCAzMi43NS01Ni45OHYtNzIuMjNjLjU4LTIzLjMyLTEyLjA2LTQ1LjE5LTMyLjQ2LTU2Ljk5bS05NS4zOSAxNTcuNDNjLTM1LjMzIDAtNjQuMDYtMjguNzgtNjQuMDYtNjQuMThTOTIuOCA3My45IDEyOC4xMyA3My45YzM1LjM0IDAgNjQuMzYgMjguNzggNjQuMzYgNjQuMThzLTI4LjczIDY0LjE4LTY0LjM2IDY0LjE4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuMzI1IDMuODk2IDE0Ljg5MS43NjlhNS43MyA1LjczIDAgMCAwLTUuNzM0IDBMMy42OTggMy44OTZBNS43OCA1Ljc4IDAgMCAwIC44NDQgOC44NDh2Ni4yNzlhNS43NSA1Ljc1IDAgMCAwIDIuODU0IDQuOTUybDUuNDM0IDMuMTUyYTUuNzMgNS43MyAwIDAgMCA1LjczNCAwbDUuNDM0LTMuMTUyYTUuNjkgNS42OSAwIDAgMCAyLjg1NS00Ljk1MlY4Ljg0OGMuMDUtMi4wMjYtMS4wNTItMy45MjctMi44My00Ljk1Mm0tOC4zMTMgMTMuNjgyQTUuNTg2IDUuNTg2IDAgMCAxIDYuNDI4IDEyYTUuNTg2IDUuNTg2IDAgMCAxIDUuNTg0LTUuNTc4YzMuMDggMCA1LjYwOSAyLjUwMSA1LjYwOSA1LjU3OHMtMi41MDQgNS41NzgtNS42MSA1LjU3OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MedusaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Medusa, brand colour #000000. */
export function MedusaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Medusa", style, ...props }: MedusaLogoProps) {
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

export default MedusaLogo;
