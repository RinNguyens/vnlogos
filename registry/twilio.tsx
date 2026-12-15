// Twilio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2YxMmU0NSIgZD0iTTEyOCAwYTEyOCAxMjggMCAxIDEgMCAyNTYgMTI4IDEyOCAwIDAgMSAwLTI1Nm0wIDMzLjhjLTUyLjIgMC05NC4yIDQyLTk0LjIgOTQuMnM0MiA5NC4yIDk0LjIgOTQuMiA5NC4yLTQyIDk0LjItOTQuMi00Mi05NC4yLTk0LjItOTQuMm0zMS43IDk5LjNhMjYuNiAyNi42IDAgMSAxIDAgNTMuMyAyNi42IDI2LjYgMCAwIDEgMC01My4zbS02My40IDBhMjYuNiAyNi42IDAgMSAxIDAgNTMuMyAyNi42IDI2LjYgMCAwIDEgMC01My4zbTYzLjQtNjMuNWEyNi42IDI2LjYgMCAxIDEgMCA1My4zIDI2LjYgMjYuNiAwIDAgMSAwLTUzLjNtLTYzLjQgMGEyNi42IDI2LjYgMCAxIDEgMCA1My4zIDI2LjYgMjYuNiAwIDAgMSAwLTUzLjMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4IDBhMTI4IDEyOCAwIDEgMSAwIDI1NiAxMjggMTI4IDAgMCAxIDAtMjU2bTAgMzMuOGMtNTIuMiAwLTk0LjIgNDItOTQuMiA5NC4yczQyIDk0LjIgOTQuMiA5NC4yIDk0LjItNDIgOTQuMi05NC4yLTQyLTk0LjItOTQuMi05NC4ybTMxLjcgOTkuM2EyNi42IDI2LjYgMCAxIDEgMCA1My4zIDI2LjYgMjYuNiAwIDAgMSAwLTUzLjNtLTYzLjQgMGEyNi42IDI2LjYgMCAxIDEgMCA1My4zIDI2LjYgMjYuNiAwIDAgMSAwLTUzLjNtNjMuNC02My41YTI2LjYgMjYuNiAwIDEgMSAwIDUzLjMgMjYuNiAyNi42IDAgMCAxIDAtNTMuM20tNjMuNCAwYTI2LjYgMjYuNiAwIDEgMSAwIDUzLjMgMjYuNiAyNi42IDAgMCAxIDAtNTMuMyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type TwilioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Twilio, brand colour #F12E45. */
export function TwilioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Twilio", style, ...props }: TwilioLogoProps) {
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

export default TwilioLogo;
