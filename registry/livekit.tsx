// LiveKit logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpdmVLaXQ8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDJjZjIiIGQ9Ik0yMDQuODEyIDE1My42MDR2NTEuMTg4SDI1NlYyNTZoLTUxLjIwOHYtNTEuMTg4aC01MS4xODh2LTUxLjIwOHpNMjU2IDB2NTEuMjA4aC01MS4xODh2NTEuMjA4aC01MS4yMDh2NTEuMTg5aC01MS4yMDh2LTUxLjIwOWg1MS4yMDhWNTEuMjA4aDUxLjE4OFYweiIvPjxwYXRoIGQ9Ik01MS4yMDggMjA0Ljc5MlYwSDB2MjU2aDE1My42MDR2LTUxLjIwOGgtNTEuMjA4eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPkxpdmVLaXQ8L3RpdGxlPjxwYXRoIGZpbGw9IiMyMTQ5ZmYiIGQ9Ik0yMDQuODEyIDE1My42MDR2NTEuMTg4SDI1NlYyNTZoLTUxLjIwOHYtNTEuMTg4aC01MS4xODh2LTUxLjIwOHpNMjU2IDB2NTEuMjA4aC01MS4xODh2NTEuMjA4aC01MS4yMDh2NTEuMTg5aC01MS4yMDh2LTUxLjIwOWg1MS4yMDhWNTEuMjA4aDUxLjE4OFYweiIvPjxwYXRoIGQ9Ik01MS4yMDggMjA0Ljc5MlYwSDB2MjU2aDE1My42MDR2LTUxLjIwOGgtNTEuMjA4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwdjI0aDE0LjR2LTQuNzk5aDQuOFYyNEgyNHYtNC44aC00Ljc5OXYtNC44aC00Ljh2NC44SDQuOFYwem0xNC40IDE0LjRWOS42MDJoNC44MDFWNC44SDI0VjBoLTQuOHY0LjhoLTQuOHY0LjhIOS42djQuOHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type LivekitLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LiveKit, brand colour #FFFFFF. */
export function LivekitLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LiveKit", style, ...props }: LivekitLogoProps) {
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

export default LivekitLogo;
