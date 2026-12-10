// OpenZeppelin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4NCI+PHRpdGxlPk9wZW5aZXBwZWxpbjwvdGl0bGU+PHBhdGggZmlsbD0iIzYzZDJmOSIgZD0iTTI1NiAyODMuNzQ3di03My44NmgtODAuNDM0Yy0yMS44NzQgMC00Mi4xMzYgMTEuNDgyLTUzLjMzOSAzMC4yMjhsLTI2LjA3NiA0My42MzJ6Ii8+PHBhdGggZmlsbD0iIzRlNWVlNCIgZD0iTTAgMHY3My44NmgyMTEuODU3TDI1NiAweiIvPjxwYXRoIGZpbGw9IiM2M2IwZjkiIGQ9Ik0xMDEuMzkyIDExNS40MzMuMjMzIDI4My43NDdoODYuMTg1TDIwNy4zODcgODIuMzgzaC00Ny41OTJjLTIzLjkzOCAwLTQ2LjExNiAxMi41NS01OC40MDMgMzMuMDUiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNzgzIDI0SDkuMzE3bDIuMTk2LTMuNjlhNS4yMyA1LjIzIDAgMCAxIDQuNDk0LTIuNTU4aDYuNzc1Wk0xLjIxNyAwaDIxLjU2NmwtMy43MTggNi4yNDdIMS4yMTdaTTkuNzYgOS43NjNhNS43MyA1LjczIDAgMCAxIDQuOTItMi43OTVoNC4wMUw4LjQ5OCAyNGgtNy4yNloiLz48L3N2Zz4K\") center / contain no-repeat";

export type OpenzeppelinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenZeppelin, brand colour #4E5EE4. */
export function OpenzeppelinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenZeppelin", style, ...props }: OpenzeppelinLogoProps) {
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

export default OpenzeppelinLogo;
