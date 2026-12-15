// Protractor logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2UyMzIzNyIgZD0iTTI1NiAxMjhjMCA3MC43LTU3LjMgMTI4LTEyOCAxMjhTMCAxOTguNyAwIDEyOCA1Ny4zIDAgMTI4IDBzMTI4IDU3LjMgMTI4IDEyOCIvPjxwYXRoIGZpbGw9IiNiNTJlMzEiIGQ9Im0yNTYgMTI4LS4wMy0xLjI0Yy0yNS41OC0yNC42Ni01MS40NS00OS42My01Mi4xNy01MC41YTk4IDk4IDAgMCAwLTc1LjEyLTM0Ljg4Yy01NC4yOCAwLTk4LjMgNDQuMDEtOTguMyA5OC4zIDAgNy41Ljg4IDE0LjgxIDIuNDcgMjEuODQgMzUuNjMgMzcuNTMgNjguNzcgNzEuNjcgOTMuNTcgOTQuNDRsMS41OC4wNGM3MC43IDAgMTI4LTU3LjMgMTI4LTEyOCIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xOTEuODcgMTM4LjI2SDY2LjAxbC0uMDItLjUxYTYyLjk0IDYyLjk0IDAgMSAxIDEyNS45IDB6bTE0LjktMi44NGgyMC4xYTk4IDk4IDAgMCAwLTI4LjM5LTY0LjkzTDE4NC42IDg0LjM2bC0zLjM2LTMuMzUgMTMuODItMTMuODJhOTggOTggMCAwIDAtNjQuMzgtMjUuNzZ2MTcuOWgtNC43NVY0MS40NGE5OCA5OCAwIDAgMC02NC4yNiAyNi4zNGwxMi42NSAxMi42NC0zLjM2IDMuMzZMNTguMjggNzEuMWE5OCA5OCAwIDAgMC0yNy43OSA2NC4zSDQ4Ljl2NC43NEgzMC40YTk5IDk5IDAgMCAwIDIuNDUgMjEuMzdoMTkxLjY3YTk5IDk5IDAgMCAwIDIuNDUtMjEuMzdoLTIwLjJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExMiAxMiAwIDEgMCAwIDI0IDEyIDEyIDAgMCAwIDAtMjRtLS4yNyAzLjc5djEuN2guNTRWMy44YTkgOSAwIDAgMSA1Ljk2IDIuNDdsLTEuMjcgMS4yOC4zOC4zOCAxLjI4LTEuMjhhOSA5IDAgMCAxIDIuNDcgNS45NmgtMS43MXYuNTVoMS43MnYySDIuOXYtMmgxLjcydi0uNTVIMi45MWE5IDkgMCAwIDEgMi40Ny01Ljk2bDEuMjggMS4yOC4zOC0uMzktMS4yNy0xLjI3YTkgOSAwIDAgMSA1Ljk2LTIuNDd6TTEyIDYuOTdhNS45IDUuOSAwIDAgMC01LjkxIDUuOUgxNy45QTUuOSA1LjkgMCAwIDAgMTIgNi45OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type ProtractorLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Protractor, brand colour #ED163A. */
export function ProtractorLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Protractor", style, ...props }: ProtractorLogoProps) {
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

export default ProtractorLogo;
