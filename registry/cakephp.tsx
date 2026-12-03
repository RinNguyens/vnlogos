// CakePHP logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwMCI+PHRpdGxlPkNvbWJpbmVkIFNoYXBlPC90aXRsZT48cGF0aCBmaWxsPSIjZDMzYzQ0IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDExOS44ODNjMCAyMi4wNTYgNTcuMjk0IDM5Ljk1OCAxMjcuOTggMzkuOTU4djM5Ljk0MkM1Ny4yOTQgMTk5Ljc4MyAwIDE4MS44OTcgMCAxNTkuODQxWm0yNTYgMHYzOS45NWMwIDkuNDE3LTEwLjQ3IDE4LjA1Ni0yNy45MDIgMjQuODlsLTEwMC4xMjYtMjQuODl2LTM5Ljk1bDEwMC4xMjYgMjQuODgyYzE3LjQzMy02LjgyNiAyNy45MS0xNS40NjUgMjcuOTAyLTI0Ljg4Mk0xMjcuOTggMEMxOTguNjc0IDAgMjU2IDE3LjkxOCAyNTYgMzkuOTU4djM5Ljk4M2MwIDkuMzg0LTEwLjQ3IDE4LjA1Ni0yNy44OTQgMjQuODU3TDEyNy45OCA3OS45NDF2MzkuOTQyQzU3LjI5NCAxMTkuODgzIDAgMTAxLjk4OSAwIDc5Ljk0VjM5Ljk1OEMwIDE3LjkxOCA1Ny4yOTQgMCAxMjcuOTggMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxMy44NzV2My43NDVjMCAyLjA2NyA1LjM3IDMuNzQzIDEyIDMuNzQzVjE3LjYyYy02LjYzIDAtMTItMS42OC0xMi0zLjc0M3ptMjEuMzg0IDIuMzMzTDEyIDEzLjg3NXYzLjc0NWw5LjM4NCAyLjMzM0MyMy4wMiAxOS4zMTMgMjQgMTguNTAzIDI0IDE3LjYydi0zLjc0NWMwIC44ODItLjk4IDEuNjkyLTIuNjE2IDIuMzMzTTEyIDEwLjEzM3YzLjc0MmMtNi42MjcgMC0xMi0xLjY3Ny0xMi0zLjc0NFY2LjM4YzAtMi4wNjQgNS4zNy0zLjc0MyAxMi0zLjc0MyA2LjYyNSAwIDEyIDEuNjggMTIgMy43NDR2My43NWMwIC44ODMtLjk4IDEuNjktMi42MTYgMi4zMzRMMTIgMTAuMTN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CakephpLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** CakePHP, brand colour #D33C43. */
export function CakephpLogo({ size = 48, variant = "icon", color = "currentColor", alt = "CakePHP", style, ...props }: CakephpLogoProps) {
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

export default CakephpLogo;
