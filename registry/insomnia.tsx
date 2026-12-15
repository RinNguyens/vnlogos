// Insomnia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJpbnNvbW5pYS1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNzQwMGUxIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNDAwMGJmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAyNDkuNWExMjEuNSAxMjEuNSAwIDEgMCAwLTI0MyAxMjEuNSAxMjEuNSAwIDAgMCAwIDI0MyIvPjxwYXRoIGZpbGw9IiM0MDAwYmYiIGQ9Ik0xMjggMGExMjggMTI4IDAgMSAwIDAgMjU2IDEyOCAxMjggMCAwIDAgMC0yNTZtMCAxM2ExMTUgMTE1IDAgMSAxIDAgMjMwIDExNSAxMTUgMCAwIDEgMC0yMzAiLz48cGF0aCBmaWxsPSJ1cmwoI2luc29tbmlhLWEpIiBkPSJNMTI5LjQgMzYuOWE5MS4xIDkxLjEgMCAxIDEtODQuMiA1Ni40IDM1LjQgMzUuNCAwIDEgMCA0OS41LTQ5LjYgOTEgOTEgMCAwIDEgMzQuNy02LjgiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJpbnNvbW5pYS1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMTAwJSIgeTI9IjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjODQwMWZmIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNjgxY2ZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyOCAyNDkuNWExMjEuNSAxMjEuNSAwIDEgMCAwLTI0MyAxMjEuNSAxMjEuNSAwIDAgMCAwIDI0MyIvPjxwYXRoIGZpbGw9IiM2ODFjZmYiIGQ9Ik0xMjggMGExMjggMTI4IDAgMSAwIDAgMjU2IDEyOCAxMjggMCAwIDAgMC0yNTZtMCAxM2ExMTUgMTE1IDAgMSAxIDAgMjMwIDExNSAxMTUgMCAwIDEgMC0yMzAiLz48cGF0aCBmaWxsPSJ1cmwoI2luc29tbmlhLWEpIiBkPSJNMTI5LjQgMzYuOWE5MS4xIDkxLjEgMCAxIDEtODQuMiA1Ni40IDM1LjQgMzUuNCAwIDEgMCA0OS41LTQ5LjYgOTEgOTEgMCAwIDEgMzQuNy02LjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTQgMy40NmE4LjU0IDguNTQgMCAxIDEtNy45IDUuMjhBMy4zMiAzLjMyIDAgMSAwIDguODggNC4xYTkgOSAwIDAgMSAzLjI2LS42NE0xMiAwYTEyIDEyIDAgMSAwIDAgMjQgMTIgMTIgMCAwIDAgMC0yNG0wIDEuMjJhMTAuNzggMTAuNzggMCAxIDEgMCAyMS41NiAxMC43OCAxMC43OCAwIDAgMSAwLTIxLjU2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type InsomniaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Insomnia, brand colour #4000BF. */
export function InsomniaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Insomnia", style, ...props }: InsomniaLogoProps) {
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

export default InsomniaLogo;
