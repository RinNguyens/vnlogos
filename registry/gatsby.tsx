// Gatsby logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzc0NGM5ZSIgZD0iTTEyOCAwQzU3LjMwOCAwIDAgNTcuMzA3IDAgMTI4czU3LjMwOCAxMjggMTI4IDEyOCAxMjgtNTcuMzA3IDEyOC0xMjhTMTk4LjY5MyAwIDEyOCAwTTI3LjUwNCAxMjkuMzM0bDk5LjE2MSA5OS4xNjJjLTU0LjQ1LS43MS05OC40NTItNDQuNzEtOTkuMTYxLTk5LjE2Mm0xMjIuOTkyIDk2LjY1LTEyMC40OC0xMjAuNDhDNDAuMjM0IDYwLjgyNCA4MC4yMjMgMjcuNDg3IDEyOCAyNy40ODdjMzMuMzk3IDAgNjIuOTg1IDE2LjI5MyA4MS4yNjMgNDEuMzZsLTEzLjkxNyAxMi4yNzlDMTgwLjUyIDU5Ljg2NCAxNTUuODg2IDQ1Ljk0OSAxMjggNDUuOTQ5Yy0zNS41MDUgMC02NS43NCAyMi41NTItNzcuMTY5IDU0LjExM0wxNTUuOTQgMjA1LjE2OWMyNS41MjUtOS4yNDMgNDUuMTU2LTMwLjc5IDUxLjczLTU3LjQ3N2gtNDMuNTY2VjEyOGg2NC40MWMwIDQ3Ljc3OC0zMy4zMzYgODcuNzY3LTc4LjAxNyA5Ny45ODMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjQgMCAwIDUuNCAwIDEyczUuNCAxMiAxMiAxMiAxMi01LjQgMTItMTJTMTguNiAwIDEyIDBtMCAyLjU3MWMzLjE3MSAwIDUuOTE1IDEuNTQzIDcuNjI5IDMuODU4bC0xLjI4NiAxLjExNUMxNi44ODYgNS41NzIgMTQuNTcxIDQuMjg2IDEyIDQuMjg2Yy0zLjM0MyAwLTYuMTcxIDIuMTQzLTcuMjg2IDUuMTQzbDkuODU3IDkuODU3YzIuNDg2LS44NTcgNC4zNzMtMyA0Ljk3My01LjU3MmgtNC4xMTVWMTJoNmMwIDQuNDU3LTMuMTcyIDguMjI4LTcuMzcyIDkuMTdMMi44MyA5Ljk0NEMzLjc3MiA1Ljc0MyA3LjU0MyAyLjU3IDEyIDIuNTd6bS05LjQyOSA5LjYgOS4zNDQgOS4yNThjLTIuNC0uMDg2LTQuODAxLS45NDMtNi42MDEtMi43NDNzLTIuNzQzLTQuMjAxLTIuNzQzLTYuNTE1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GatsbyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gatsby, brand colour #663399. */
export function GatsbyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gatsby", style, ...props }: GatsbyLogoProps) {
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

export default GatsbyLogo;
