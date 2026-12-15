// Messenger logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk1lc3NlbmdlcjwvdGl0bGU+PGRlZnM+PHJhZGlhbEdyYWRpZW50IGlkPSJtZXNzZW5nZXItYSIgY3g9IjE5LjIlIiBjeT0iOTkuNSUiIHI9IjEwOSUiIGZ4PSIxOS4yJSIgZnk9Ijk5LjUlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMDlmIi8+PHN0b3Agb2Zmc2V0PSI2MSUiIHN0b3AtY29sb3I9IiNhMDMzZmYiLz48c3RvcCBvZmZzZXQ9IjkzLjUlIiBzdG9wLWNvbG9yPSIjZmY1MjgwIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmY3MDYxIi8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNtZXNzZW5nZXItYSkiIGQ9Ik0xMjggMEM1NS45IDAgMCA1Mi44IDAgMTI0LjJjMCAzNy4zIDE1LjMgNjkuNSA0MC4yIDkxLjggMiAxLjkgMy40IDQuNSAzLjQgNy4zbC43IDIyLjhjLjMgNy4yIDcuOCAxMiAxNC40IDlMODQuMSAyNDRhMTAgMTAgMCAwIDEgNi44LS41cTE3LjYgNC45IDM3LjEgNWM3Mi4xIDAgMTI4LTUyLjkgMTI4LTEyNC4yUzIwMC4xIDAgMTI4IDAiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtNTEuMSAxNjAuNSAzNy42LTU5LjdjNi05LjUgMTguOC0xMS44IDI3LjgtNS4xbDI5LjkgMjIuNGE4IDggMCAwIDAgOS4zIDBMMTk2IDg3LjRjNS40LTQgMTIuNSAyLjQgOC45IDguMWwtMzcuNiA1OS43YTE5IDE5IDAgMCAxLTI3LjggNS4xTDEwOS42IDEzOGE4IDggMCAwIDAtOS4zIDBMNjAgMTY4LjZjLTUuNCA0LTEyLjUtMi40LTguOS04LjEiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjI0IDAgMCA0Ljk1IDAgMTEuNjRjMCAzLjUgMS40MyA2LjUyIDMuNzcgOC42MWExIDEgMCAwIDEgLjMyLjY4bC4wNyAyLjE0YS45Ni45NiAwIDAgMCAxLjM0Ljg1bDIuMzktMS4wNmExIDEgMCAwIDEgLjY0LS4wNCAxMyAxMyAwIDAgMCAzLjQ3LjQ2YzYuNzYgMCAxMi00Ljk1IDEyLTExLjY0UzE4Ljc2IDAgMTIgMG02LjggNy40NGMuNTMtLjAzLjk4LjU3LjY0IDEuMWwtNC4xOCA2LjQ1YS43LjcgMCAwIDEtLjk4LjJsLTMuODctMi41YS40LjQgMCAwIDAtLjQ5LjAxbC00LjM2IDMuMDFjLS42NC40NC0xLjQyLS4zMi0xLS45Nmw0LjE4LTYuNDZhLjcuNyAwIDAgMSAuOTgtLjIxbDMuODcgMi41cS4yNC4xNS40OSAwbDQuMzYtMy4wMWExIDEgMCAwIDEgLjM3LS4xMyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MessengerLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Messenger, brand colour #0866FF. */
export function MessengerLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Messenger", style, ...props }: MessengerLogoProps) {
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

export default MessengerLogo;
