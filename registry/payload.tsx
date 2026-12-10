// Payload logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPlBheWxvYWQ8L3RpdGxlPjxwYXRoIGQ9Ik0xMTYuMjA0IDAgMjU2IDg0LjAzMXYxNTkuNWwtMTA1LjI2NSA2MC44OTZ2LTE1OS41TDEwLjc3MiA2MS4wMDh6TTEwNS40OSAxNzEuMTIxdjEyNC40NjNMMCAyMzIuMTN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNSI+PHRpdGxlPlBheWxvYWQ8L3RpdGxlPjxwYXRoIGQ9Ik0xMTYuMjA0IDAgMjU2IDg0LjAzMXYxNTkuNWwtMTA1LjI2NSA2MC44OTZ2LTE1OS41TDEwLjc3MiA2MS4wMDh6TTEwNS40OSAxNzEuMTIxdjEyNC40NjNMMCAyMzIuMTN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMzA1Ij48dGl0bGU+UGF5bG9hZDwvdGl0bGU+PHBhdGggZD0iTTExNi4yMDQgMCAyNTYgODQuMDMxdjE1OS41bC0xMDUuMjY1IDYwLjg5NnYtMTU5LjVMMTAuNzcyIDYxLjAwOHpNMTA1LjQ5IDE3MS4xMjF2MTI0LjQ2M0wwIDIzMi4xM3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type PayloadLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Payload. */
export function PayloadLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Payload", style, ...props }: PayloadLogoProps) {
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

export default PayloadLogo;
