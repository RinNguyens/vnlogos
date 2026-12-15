// MobX logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2VhNjYxOCIgZD0iTTI1NiAyMzYuNFYxOS42YzAtOC45LTYtMTYuNC0xNC0xOC44bC05LjMgNS41LTEwMi4yIDEwOS0zLjIgMTAtMS45IDkuNyAzMS45IDExOS4yIDUgMS44aDc0YzExIDAgMTkuNy04LjggMTkuNy0xOS42Ii8+PHBhdGggZmlsbD0iI2Q2NTgxMyIgZD0iTTAgMTkuNnYyMTYuOGMwIDYuNyAzLjQgMTIuNiA4LjUgMTYuMWw2LjMtM0wxMjMgMTMzLjZsNC4zLTguMi4xLThMOTggNS40IDkzLjUgMEgxOS42QTE5LjYgMTkuNiAwIDAgMCAwIDE5LjYiLz48cGF0aCBmaWxsPSIjZTA1ZTExIiBkPSJNMTI3LjMgMTI1LjQgMjQyIC44YTIwIDIwIDAgMCAwLTUuNi0uOEg5My41eiIvPjxwYXRoIGZpbGw9IiNkZTVjMTYiIGQ9Ik0xOS42IDI1NmgxNDIuNmwtMzUtMTMwLjZMOC42IDI1Mi41YTIwIDIwIDAgMCAwIDExLjEgMy41Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTk1IDk3aDE0YTQyMSA0MjEgMCAwIDAgMTkuNCA1Ny4xYzguMS0xOSAxNC0zNy44IDE5LjEtNTdIMTYxYTQ0NiA0NDYgMCAwIDEtMjcuMSA3Mi45aC0xMmE1MDYgNTA2IDAgMCAxLTI3LTczTTQ4IDYwaDMxLjZ2MTM1LjZINDh2LTEwLjRoMTkuNHYtMTE1SDQ4em0xNjAuMiAxMC4yaC0xOS40djExNWgxOS41djEwLjRoLTMxLjhWNjBoMzEuN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS40IDBDLjYzIDAgMCAuNjMgMCAxLjR2MjEuMmMwIC43Ny42MyAxLjQgMS40IDEuNGgyMS4yYy43OCAwIDEuNC0uNjIgMS40LTEuNFYxLjRjMC0uNzctLjYyLTEuNC0xLjQtMS40em0yLjg4IDUuNDdoMy4wNHYxMy4wNkg0LjI4di0uOThoMS44N1Y2LjQ1SDQuMjh6bTEyLjQgMGgzLjA0di45OGgtMS44N3YxMS4xaDEuODd2Ljk4aC0zLjA0ek04LjgyIDkuMDJoMS4zNXEuMTYuNjYuMzggMS40MWwuNDcgMS40OS41MiAxLjQxcS4yNS43LjQ4IDEuMjMuMjMtLjU0LjQ5LTEuMjNsLjUtMS40MXEuMjUtLjc0LjQ3LTEuNDkuMjMtLjc1LjQtMS40MWgxLjI5YTM0IDM0IDAgMCAxLTEuMjUgMy43OCA1NiA1NiAwIDAgMS0xLjM2IDMuMjRoLTEuMTNhNjMgNjMgMCAwIDEtMS4zOC0zLjI0IDM2IDM2IDAgMCAxLTEuMjMtMy43OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MobxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** MobX, brand colour #FF9955. */
export function MobxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "MobX", style, ...props }: MobxLogoProps) {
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

export default MobxLogo;
